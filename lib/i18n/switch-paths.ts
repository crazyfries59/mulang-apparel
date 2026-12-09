import { isLandingPath } from "./landing-pages";

/**
 * Where the German twin of the current English path lives, or null when there
 * is none.
 *
 * This is the human-facing half of what hreflang already tells Google. Without
 * it the German pages exist and are announced to crawlers, but a visitor has no
 * way to reach them except by typing the URL. A switcher that offers German on
 * a path without a German twin is worse than no switcher at all, because the
 * click lands on a 404 — so the coverage below mirrors exactly what ships under
 * app/(german)/de and nothing more:
 *
 *   /                            → /de
 *   /products, /contact          → prefixed
 *   the five category landings   → prefixed
 *   /products/[slug]             → prefixed, for every style: the German route's
 *                                  generateStaticParams covers the whole
 *                                  catalogue, not only the released drip
 */
export function germanPathFor(pathname: string): string | null {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  if (path === "/") return "/de";
  if (path === "/products" || path === "/contact") return `/de${path}`;
  if (isLandingPath(path)) return `/de${path}`;
  if (/^\/products\/[^/]+$/.test(path)) return `/de${path}`;
  return null;
}
