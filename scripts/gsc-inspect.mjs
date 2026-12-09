#!/usr/bin/env node
/**
 * Bulk URL Inspection — answers "which of our URLs does Google actually have
 * in the index", one row per URL, which the coverage report cannot do.
 *
 * The coverage report gives totals ("41 discovered, not indexed") with no API.
 * This script gives the names behind the number, which is the only form you can
 * act on: an unindexed product page needs internal links, an unindexed landing
 * page needs a different fix.
 *
 * Quota: 2000 inspections per property per day, 600 per minute. The whole
 * sitemap today is 133 URLs, so one run consumes 7 % of the daily budget.
 *
 * Run:
 *   node scripts/gsc-inspect.mjs --verify          # check the key works
 *   node scripts/gsc-inspect.mjs                   # inspect the whole sitemap
 *   node scripts/gsc-inspect.mjs --limit 50        # first 50 only
 *   node scripts/gsc-inspect.mjs --resume          # skip URLs already checked
 */

import { createSign } from "node:crypto";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

/* Two credential shapes work, and the order matters: a service-account JSON
   signs its own RS256 JWT, while the gcloud user credential carries a refresh
   token. The second path exists because Search Console will not accept a
   service account as a user — it answers "cannot find email address" — so the
   account owner's own delegated token is the only reliable route. */
const CREDENTIAL_CANDIDATES = [
  process.env.GSC_KEY_FILE,
  join(homedir(), ".config", "mulang", "gsc-service-account.json"),
  join(homedir(), ".config", "gcloud", "application_default_credentials.json"),
].filter(Boolean);

const HOST = "mulangapparel.com";
const SITEMAP = "https://www.mulangapparel.com/sitemap.xml";

const OUT_ROOT = join(homedir(), "Documents/我的工作总库/项目资产/外贸业务/seo-gsc-data");

const SCOPE = "https://www.googleapis.com/auth/webmasters.readonly";

/* Search Console rejects Application Default Credentials that arrive without a
   quota project, with a 403 that reads like a permissions problem but is not.
   The header is only valid for delegated user tokens, never for service
   accounts. */
let quotaProject = null;
const authHeaders = (token) => ({
  Authorization: `Bearer ${token}`,
  ...(quotaProject ? { "x-goog-user-project": quotaProject } : {}),
});
const TOKEN_URL = "https://oauth2.googleapis.com/token";
const INSPECT_URL = "https://searchconsole.googleapis.com/v1/urlInspection/index:inspect";

const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const argOf = (name, fallback) => {
  const i = args.indexOf(name);
  return i === -1 ? fallback : (args[i + 1] ?? fallback);
};

const LIMIT = Number(argOf("--limit", "0")) || Infinity;
const CONCURRENCY = Number(argOf("--concurrency", "5"));
const RESUME = flag("--resume");
const VERIFY_ONLY = flag("--verify");

const isoDay = (date = new Date()) => date.toISOString().slice(0, 10);
const b64url = (input) =>
  Buffer.from(input).toString("base64").replace(/=+$/, "").replace(/\+/g, "-").replace(/\//g, "_");

async function loadCredential() {
  const found = [];
  for (const path of CREDENTIAL_CANDIDATES) {
    if (existsSync(path)) {
      found.push({ path, key: JSON.parse(await readFile(path, "utf8")) });
    }
  }
  /* The delegated user token wins over the service account: Search Console
     refuses to list a service account as a user, so that key can authenticate
     but never sees a property. Keeping it in the list is harmless because this
     ordering always skips it while an authorized_user credential exists. */
  return found.find((entry) => entry.key.type === "authorized_user") ?? found[0] ?? null;
}

function accessToken(key) {
  if (key.type === "authorized_user") {
    return fetch(TOKEN_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        grant_type: "refresh_token",
        client_id: key.client_id,
        client_secret: key.client_secret,
        refresh_token: key.refresh_token,
      }),
    }).then(async (response) => {
      const body = await response.json();
      if (!response.ok) {
        throw new Error(
          `刷新 token 失败：${body.error_description ?? JSON.stringify(body)}（授权可能已被撤销，重新跑 gcloud auth application-default login）`,
        );
      }
      return body.access_token;
    });
  }

  const now = Math.floor(Date.now() / 1000);
  const header = b64url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claim = b64url(
    JSON.stringify({ iss: key.client_email, scope: SCOPE, aud: TOKEN_URL, iat: now, exp: now + 3600 }),
  );
  const signature = createSign("RSA-SHA256")
    .update(`${header}.${claim}`)
    .sign(key.private_key)
    .toString("base64")
    .replace(/=+$/, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");

  return fetch(TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: `${header}.${claim}.${signature}`,
    }),
  }).then(async (response) => {
    const body = await response.json();
    if (!response.ok) {
      throw new Error(`换取 token 失败：${body.error_description ?? JSON.stringify(body)}`);
    }
    return body.access_token;
  });
}

/** The property string depends on how it was created, so read it, do not assume. */
async function resolveSite(token) {
  const response = await fetch("https://searchconsole.googleapis.com/webmasters/v3/sites", {
    headers: authHeaders(token),
  });
  if (!response.ok) {
    const detail = await response.text();
    throw new Error(`读取资源列表失败：HTTP ${response.status}\n${detail.slice(0, 600)}`);
  }
  const body = await response.json();
  const sites = (body.siteEntry ?? []).map((entry) => entry.siteUrl);
  const match = [`sc-domain:${HOST}`, `https://www.${HOST}/`, `https://${HOST}/`].find((candidate) =>
    sites.includes(candidate),
  );
  if (!match) {
    throw new Error(
      [
        `授权身份在 Search Console 里看不到 ${HOST}。`,
        `它能看到的资源：${sites.length ? sites.join("、") : "无"}`,
        "若 GSC 是用另一个 Google 账号管理的，需要用那个账号重新授权。",
      ].join("\n"),
    );
  }
  return { site: match, sites };
}

async function sitemapUrls() {
  const response = await fetch(SITEMAP);
  if (!response.ok) throw new Error(`读取 sitemap 失败：HTTP ${response.status}`);
  const xml = await response.text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1].trim());
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function inspect(token, site, url, attempt = 0, keepRaw = false) {
  const response = await fetch(INSPECT_URL, {
    method: "POST",
    headers: { ...authHeaders(token), "Content-Type": "application/json" },
    body: JSON.stringify({ inspectionUrl: url, siteUrl: site, languageCode: "en" }),
  });

  if (response.status === 429 || response.status === 503) {
    if (attempt >= 3) return { url, state: "配额或服务限制", indexed: null };
    await sleep(2000 * (attempt + 1));
    return inspect(token, site, url, attempt + 1, keepRaw);
  }

  if (!response.ok) {
    const text = await response.text();
    return { url, state: `请求失败 HTTP ${response.status}`, detail: text.slice(0, 200), indexed: null };
  }

  const body = await response.json();
  const result = body.inspectionResult?.indexStatusResult ?? {};
  return {
    url,
    state: result.coverageState ?? "未知",
    verdict: result.verdict ?? "未知",
    indexed: result.verdict === "PASS",
    lastCrawl: result.lastCrawlTime?.slice(0, 10) ?? null,
    canonical: result.googleCanonical ?? null,
    robots: result.robotsTxtState ?? null,
    ...(keepRaw ? { raw: body.inspectionResult ?? null } : {}),
  };
}

/** Runs a bounded pool so we stay under 600 requests/minute. */
async function pool(items, size, worker) {
  const results = new Array(items.length);
  let cursor = 0;
  const runners = Array.from({ length: Math.min(size, items.length) }, async () => {
    while (cursor < items.length) {
      const index = cursor++;
      results[index] = await worker(items[index], index);
      await sleep(120);
    }
  });
  await Promise.all(runners);
  return results;
}

function groupOf(url) {
  const path = url.replace(`https://www.${HOST}`, "") || "/";
  if (path.startsWith("/de")) return "德语";
  if (path.startsWith("/ar")) return "阿语";
  if (path.startsWith("/products/")) return "产品页(英)";
  if (path.startsWith("/products")) return "产品列表(英)";
  return "英文站";
}

async function main() {
  const credential = await loadCredential();
  if (!credential) {
    console.error(
      [
        "找不到任何 Google 凭证，试过以下几处：",
        ...CREDENTIAL_CANDIDATES.map((path) => `  ${path}`),
        "",
        "配置方法：gcloud auth application-default login \\",
        "  --scopes=https://www.googleapis.com/auth/cloud-platform,https://www.googleapis.com/auth/webmasters.readonly",
      ].join("\n"),
    );
    process.exit(2);
  }

  const { key } = credential;
  const identity =
    key.account?.trim() ||
    key.client_email ||
    (key.type === "authorized_user" ? "gcloud 用户账号" : key.type);
  quotaProject = key.type === "authorized_user" ? (key.quota_project_id ?? null) : null;
  const token = await accessToken(key);

  let resolved;
  try {
    resolved = await resolveSite(token);
  } catch (error) {
    console.error(`当前授权身份：${identity}`);
    console.error(`凭证文件：${credential.path}`);
    throw error;
  }
  const { site, sites } = resolved;

  if (VERIFY_ONLY) {
    const row = await inspect(token, site, `https://www.${HOST}/`);
    console.log("凭证可用。");
    console.log(`凭证来源：${credential.path}`);
    console.log(`身份：${key.client_email ?? key.account ?? key.type}`);
    console.log(`资源：${site}`);
    console.log(`可见资源共 ${sites.length} 个：${sites.join("、")}`);
    console.log(`首页状态：${row.state}${row.lastCrawl ? `（最近抓取 ${row.lastCrawl}）` : ""}`);
    return;
  }

  /* Single-URL diagnosis: the coverage state says what Google thinks, the raw
     payload says why — pageFetchState, indexingState, crawledAs and the
     referring URLs Google actually found for this page. */
  const single = argOf("--url", null);
  if (single) {
    const targets = single
      .split(",")
      .map((value) => value.trim())
      .filter(Boolean)
      .map((value) => (value.startsWith("http") ? value : `https://www.${HOST}${value}`));
    for (const target of targets) {
      const row = await inspect(token, site, target, 0, true);
      const raw = row.raw ?? {};
      const index = raw.indexStatusResult ?? {};
      console.log(`\n=== ${target.replace(`https://www.${HOST}`, "")} ===`);
      console.log(`覆盖状态    ${row.state}`);
      console.log(`索引判定    ${row.verdict}`);
      console.log(`抓取状态    ${index.pageFetchState ?? "—"}`);
      console.log(`索引状态    ${index.indexingState ?? "—"}`);
      console.log(`以何种身份抓 ${index.crawledAs ?? "—"}`);
      console.log(`用户canonical ${index.userCanonical ?? "—"}`);
      console.log(`Googlecanonical ${row.canonical ?? "—"}`);
      console.log(`最近抓取    ${row.lastCrawl ?? "从未"}`);
      const refs = index.referringUrls ?? [];
      console.log(`Google 认为的引用来源 (${refs.length})`);
      for (const ref of refs.slice(0, 8)) console.log(`  ${ref}`);
      const sitemap = raw.indexStatusResult?.sitemaps ?? [];
      if (sitemap.length) console.log(`出现在 sitemap：${sitemap.join("、")}`);
      await sleep(150);
    }
    return;
  }

  /* What Google itself reports about the sitemap: last download, URL count,
     errors. This separates "never read it" from "read it and ignored the URLs". */
  if (flag("--sitemaps")) {
    const response = await fetch(
      `https://searchconsole.googleapis.com/webmasters/v3/sites/${encodeURIComponent(site)}/sitemaps`,
      { headers: authHeaders(token) },
    );
    if (!response.ok) throw new Error(`读取 sitemap 状态失败：HTTP ${response.status}`);
    console.log(JSON.stringify(await response.json(), null, 2));
    return;
  }

  const stamp = isoDay();
  const outDir = join(OUT_ROOT, stamp, "inspect");
  const jsonPath = join(outDir, `inspect-${stamp}.json`);

  let previous = [];
  if (RESUME && existsSync(jsonPath)) {
    previous = JSON.parse(await readFile(jsonPath, "utf8")).rows ?? [];
  }
  const done = new Set(previous.map((row) => row.url));

  const all = await sitemapUrls();
  const todo = all.filter((url) => !done.has(url)).slice(0, LIMIT === Infinity ? undefined : LIMIT);

  console.log(`sitemap 共 ${all.length} 条，待查 ${todo.length} 条，并发 ${CONCURRENCY}。`);
  const fresh = await pool(todo, CONCURRENCY, async (url, index) => {
    const row = await inspect(token, site, url);
    if ((index + 1) % 25 === 0) console.log(`  已查 ${index + 1}/${todo.length}`);
    return row;
  });

  const rows = [...previous, ...fresh];
  await mkdir(outDir, { recursive: true });
  await writeFile(jsonPath, JSON.stringify({ generatedAt: new Date().toISOString(), site, rows }, null, 1), "utf8");

  const counts = new Map();
  for (const row of rows) counts.set(row.state, (counts.get(row.state) ?? 0) + 1);

  const indexed = rows.filter((row) => row.indexed === true).length;
  const notIndexed = rows.filter((row) => row.indexed === false);
  const unknown = rows.filter((row) => row.indexed === null);

  const lines = [
    `# 收录自查 — ${stamp}`,
    "",
    `${site} ｜ 共查 ${rows.length} 条 ｜ 已收录 ${indexed} 条 ｜ 未收录 ${notIndexed.length} 条 ｜ 查不到 ${unknown.length} 条`,
    "",
    "## 状态分布",
    "",
    "| 状态 | 条数 |",
    "|---|---|",
    ...[...counts.entries()].sort((a, b) => b[1] - a[1]).map(([state, count]) => `| ${state} | ${count} |`),
  ];

  if (notIndexed.length) {
    lines.push("", "## 未收录清单", "", "| 分组 | 状态 | 最近抓取 | URL |", "|---|---|---|---|");
    for (const row of notIndexed.sort((a, b) => groupOf(a.url).localeCompare(groupOf(b.url)))) {
      lines.push(
        `| ${groupOf(row.url)} | ${row.state} | ${row.lastCrawl ?? "从未"} | ${row.url.replace(`https://www.${HOST}`, "")} |`,
      );
    }
  }

  const mdPath = join(outDir, "report.md");
  await writeFile(mdPath, `${lines.join("\n")}\n`, "utf8");

  console.log(lines.join("\n"));
  console.log(`\nJSON: ${jsonPath}\nMarkdown: ${mdPath}`);
}

main().catch((error) => {
  console.error(`中断：${error.message ?? error}`);
  process.exit(1);
});
