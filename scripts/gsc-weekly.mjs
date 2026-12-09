#!/usr/bin/env node
/**
 * Weekly Search Console pull, no npm dependencies.
 *
 * Why a service account and not a browser: the GSC interface has to be clicked
 * by a person, and the coverage report (Discovered / Crawled — currently not
 * indexed) has no API at all. What the API does give is every number that moves
 * week to week — clicks, impressions, queries, pages — plus the index state of
 * individual URLs. So the split is:
 *
 *   API   → performance numbers and a sampled index state, every week, automatic
 *   UI    → the coverage totals, by hand, when we need to confirm the trend
 *
 * Set up once:
 *   1. console.cloud.google.com → new project
 *   2. Enable "Google Search Console API"
 *   3. Create service account → Keys → add key → JSON → save it as
 *      ~/.config/mulang/gsc-service-account.json
 *   4. In Search Console → Settings → Users and permissions → add the service
 *      account email (client_email) as a Full user
 *   5. Node 18+ is enough; there is nothing to install.
 *
 * Run: node scripts/gsc-weekly.mjs [--site sc-domain:mulangapparel.com] [--days 7]
 */

import { createSign } from "node:crypto";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import { homedir } from "node:os";
import { join, dirname } from "node:path";

/* Two credential shapes work: a service-account JSON sign its own RS256 JWT,
   and the gcloud user credential carries a refresh token. The user token is
   preferred because Search Console refuses to accept a service account as a
   property user — it answers "cannot find email address". */
const CREDENTIAL_CANDIDATES = [
  process.env.GSC_KEY_FILE,
  join(homedir(), ".config", "mulang", "gsc-service-account.json"),
  join(homedir(), ".config", "gcloud", "application_default_credentials.json"),
].filter(Boolean);

/* Both properties: ours, and the reference site — the account has read access to
   it, and comparing the two is the whole point of the exercise. The site string
   is resolved from the live property list rather than assumed, because whether
   a property is "sc-domain:host" or "https://host/" depends on how it was
   created, and a wrong string returns 403 instead of an empty result. */
const TARGETS = [
  { name: "mulangapparel", host: "mulangapparel.com" },
  { name: "potatoapparel", host: "potatoapparel.com" },
];

const OUT_ROOT = join(
  homedir(),
  "Documents/我的工作总库/项目资产/外贸业务/seo-gsc-data",
);

const SCOPE = "https://www.googleapis.com/auth/webmasters";
const TOKEN_URL = "https://oauth2.googleapis.com/token";

const args = process.argv.slice(2);
const argOf = (flag, fallback) => {
  const i = args.indexOf(flag);
  return i === -1 ? fallback : args[i + 1] ?? fallback;
};
const DAYS = Number(argOf("--days", "7"));

const isoDay = (date) => date.toISOString().slice(0, 10);
const daysAgo = (n) => {
  const d = new Date();
  d.setUTCDate(d.getUTCDate() - n);
  return d;
};

const b64url = (input) =>
  Buffer.from(input).toString("base64").replace(/=+$/, "").replace(/\+/g, "-").replace(/\//g, "_");

/* Search Console rejects Application Default Credentials that arrive without a
   quota project. The header is only valid for delegated user tokens. */
let quotaProject = null;
const authHeaders = (token) => ({
  Authorization: `Bearer ${token}`,
  ...(quotaProject ? { "x-goog-user-project": quotaProject } : {}),
});

async function loadCredential() {
  const found = [];
  for (const path of CREDENTIAL_CANDIDATES) {
    if (existsSync(path)) {
      found.push({ path, key: JSON.parse(await readFile(path, "utf8")) });
    }
  }
  return found.find((entry) => entry.key.type === "authorized_user") ?? found[0] ?? null;
}

async function accessToken(key) {
  if (key.type === "authorized_user") {
    const response = await fetch(TOKEN_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        grant_type: "refresh_token",
        client_id: key.client_id,
        client_secret: key.client_secret,
        refresh_token: key.refresh_token,
      }),
    });
    const body = await response.json();
    if (!response.ok) {
      throw new Error(`token refresh failed: ${body.error_description ?? JSON.stringify(body)}`);
    }
    return body.access_token;
  }

  const now = Math.floor(Date.now() / 1000);
  const header = b64url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claim = b64url(
    JSON.stringify({
      iss: key.client_email,
      scope: SCOPE,
      aud: TOKEN_URL,
      iat: now,
      exp: now + 3600,
    }),
  );
  const signature = createSign("RSA-SHA256")
    .update(`${header}.${claim}`)
    .sign(key.private_key)
    .toString("base64")
    .replace(/=+$/, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");

  const response = await fetch(TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: `${header}.${claim}.${signature}`,
    }),
  });
  const body = await response.json();
  if (!response.ok) {
    throw new Error(`token exchange failed: ${body.error_description ?? JSON.stringify(body)}`);
  }
  return body.access_token;
}

/** Picks the property that matches a host, in whichever form it was created. */
async function resolveSite(token, host) {
  const response = await fetch("https://searchconsole.googleapis.com/webmasters/v3/sites", {
    headers: authHeaders(token),
  });
  if (!response.ok) throw new Error(`sites list ${response.status}`);
  const body = await response.json();
  const sites = (body.siteEntry ?? []).map((entry) => entry.siteUrl);
  const candidates = [
    `sc-domain:${host}`,
    `https://www.${host}/`,
    `https://${host}/`,
  ];
  const match = candidates.find((candidate) => sites.includes(candidate));
  if (!match) {
    throw new Error(
      `kein Zugriff auf ${host}. Sichtbare Properties: ${sites.join(", ") || "(keine)"}`,
    );
  }
  return match;
}

async function query(token, site, body) {
  const url = `https://searchconsole.googleapis.com/webmasters/v3/sites/${encodeURIComponent(site)}/searchAnalytics/query`;
  const response = await fetch(url, {
    method: "POST",
    headers: { ...authHeaders(token), "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!response.ok) {
    const text = await response.text();
    throw new Error(`searchAnalytics ${response.status}: ${text.slice(0, 300)}`);
  }
  return response.json();
}

async function inspect(token, site, url) {
  const response = await fetch("https://searchconsole.googleapis.com/v1/urlInspection/index:inspect", {
    method: "POST",
    headers: { ...authHeaders(token), "Content-Type": "application/json" },
    body: JSON.stringify({ inspectionUrl: url, siteUrl: site, languageCode: "en" }),
  });
  if (!response.ok) return { url, state: `HTTP ${response.status}` };
  const body = await response.json();
  const result = body.inspectionResult?.indexStatusResult ?? {};
  return {
    url,
    state: result.coverageState ?? "unknown",
    verdict: result.verdict ?? "unknown",
    lastCrawl: result.lastCrawlTime?.slice(0, 10) ?? null,
    canonical: result.googleCanonical ?? null,
  };
}

/** Sum of clicks/impressions plus the top rows, from one dimensions query. */
async function performance(token, site, startDate, endDate) {
  const totals = await query(token, site, {
    startDate,
    endDate,
    dimensions: ["date"],
    rowLimit: 100,
  });
  const rows = totals.rows ?? [];
  const clicks = rows.reduce((sum, r) => sum + r.clicks, 0);
  const impressions = rows.reduce((sum, r) => sum + r.impressions, 0);
  const position = rows.length
    ? rows.reduce((sum, r) => sum + r.position * r.impressions, 0) / (impressions || 1)
    : 0;

  const byPage = await query(token, site, {
    startDate,
    endDate,
    dimensions: ["page"],
    rowLimit: 50,
  });
  const byQuery = await query(token, site, {
    startDate,
    endDate,
    dimensions: ["query"],
    rowLimit: 50,
  });

  return {
    clicks,
    impressions,
    ctr: impressions ? clicks / impressions : 0,
    position,
    pages: (byPage.rows ?? []).map((r) => ({
      url: r.keys[0],
      clicks: r.clicks,
      impressions: r.impressions,
      position: r.position,
    })),
    queries: (byQuery.rows ?? []).map((r) => ({
      query: r.keys[0],
      clicks: r.clicks,
      impressions: r.impressions,
      position: r.position,
    })),
  };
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
        "",
        "没有凭证就取不到任何数据，脚本直接退出，不会静默返回空结果。",
      ].join("\n"),
    );
    process.exit(2);
  }

  const { key } = credential;
  quotaProject = key.type === "authorized_user" ? (key.quota_project_id ?? null) : null;
  const token = await accessToken(key);

  const endDate = isoDay(daysAgo(1));
  const startDate = isoDay(daysAgo(DAYS));
  const prevEnd = isoDay(daysAgo(DAYS + 1));
  const prevStart = isoDay(daysAgo(DAYS * 2));

  const stamp = isoDay(new Date());
  const outDir = join(OUT_ROOT, stamp, "api");
  await mkdir(outDir, { recursive: true });

  const report = { generatedAt: new Date().toISOString(), window: { startDate, endDate, DAYS } };

  for (const target of TARGETS) {
    try {
      target.site = await resolveSite(token, target.host);
      const current = await performance(token, target.site, startDate, endDate);
      const previous = await performance(token, target.site, prevStart, prevEnd);
      report[target.name] = {
        site: target.site,
        current,
        previous,
        delta: {
          clicks: current.clicks - previous.clicks,
          impressions: current.impressions - previous.impressions,
        },
      };
    } catch (error) {
      report[target.name] = { error: String(error.message ?? error) };
    }
  }

  /* Index state is sampled, not total: the coverage report has no API. Ten
     recently released product URLs plus the money pages is enough to see
     whether Google has started crawling the drip or is ignoring it. */
  const ours = report.mulangapparel;
  if (ours && !ours.error) {
    const samplePages = ours.current.pages.slice(0, 10).map((p) => p.url);
    const fixed = [
      "https://www.mulangapparel.com/",
      "https://www.mulangapparel.com/products",
      "https://www.mulangapparel.com/products/t-shirts",
      "https://www.mulangapparel.com/de",
      "https://www.mulangapparel.com/de/products",
      "https://www.mulangapparel.com/ar",
      "https://www.mulangapparel.com/de/t-shirt-manufacturer",
      "https://www.mulangapparel.com/de/custom-hoodie-manufacturer",
    ];
    const urls = [...new Set([...fixed, ...samplePages])].slice(0, 25);
    ours.indexSample = [];
    for (const url of urls) {
      ours.indexSample.push(await inspect(token, TARGETS[0].site, url));
    }
  }

  const jsonPath = join(outDir, `gsc-${stamp}.json`);
  await writeFile(jsonPath, JSON.stringify(report, null, 1), "utf8");

  const pct = (n) => `${(n * 100).toFixed(1)} %`;
  const fmt = (n) => n.toLocaleString("de-DE");
  const sign = (n) => (n >= 0 ? `+${fmt(n)}` : fmt(n));
  const lines = [
    `# Search Console — ${stamp} (${startDate} bis ${endDate}, ${DAYS} Tage)`,
    "",
    "| Property | Klicks | Δ | Impressionen | Δ | CTR | Ø Position |",
    "|---|---|---|---|---|---|---|",
  ];
  for (const target of TARGETS) {
    const data = report[target.name];
    if (!data || data.error) {
      lines.push(`| ${target.name} | Fehler: ${data?.error ?? "?"} | | | | | |`);
      continue;
    }
    lines.push(
      `| ${target.name} | ${fmt(data.current.clicks)} | ${sign(data.delta.clicks)} | ${fmt(
        data.current.impressions,
      )} | ${sign(data.delta.impressions)} | ${pct(data.current.ctr)} | ${data.current.position.toFixed(1)} |`,
    );
  }

  if (ours && !ours.error) {
    lines.push("", "## Top-Seiten (Mulang)", "", "| Klicks | Impr. | URL |", "|---|---|---|");
    for (const page of ours.current.pages.slice(0, 15)) {
      lines.push(`| ${page.clicks} | ${page.impressions} | ${page.url.replace("https://www.mulangapparel.com", "")} |`);
    }
    lines.push("", "## Top-Suchanfragen (Mulang)", "", "| Klicks | Impr. | Query |", "|---|---|---|");
    for (const q of ours.current.queries.slice(0, 15)) {
      lines.push(`| ${q.clicks} | ${q.impressions} | ${q.query} |`);
    }
    if (ours.indexSample) {
      lines.push("", "## Indexstatus (Stichprobe)", "", "| Status | zuletzt gecrawlt | URL |", "|---|---|---|");
      for (const row of ours.indexSample) {
        lines.push(
          `| ${row.state} | ${row.lastCrawl ?? "—"} | ${row.url.replace("https://www.mulangapparel.com", "")} |`,
        );
      }
    }
  }

  const mdPath = join(outDir, "report.md");
  await writeFile(mdPath, `${lines.join("\n")}\n`, "utf8");

  console.log(lines.join("\n"));
  console.log(`\nJSON: ${jsonPath}\nMarkdown: ${mdPath}`);
}

main().catch((error) => {
  console.error(`Abbruch: ${error.message ?? error}`);
  process.exit(1);
});
