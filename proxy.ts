import { NextResponse, type NextRequest } from "next/server";

/**
 * The three shelves big enough to own an archive page used to be JS filters on
 * /products (`?cat=t-shirts` and friends), all canonicalised back to the same
 * URL. They now live at /products/t-shirts, /products/hoodies and /products/pants.
 *
 * A config redirect cannot be used here: Next passes the incoming query string
 * through to the destination, so /products?cat=t-shirts would land on
 * /products/t-shirts?cat=t-shirts. This proxy drops the query instead.
 *
 * The eleven smaller shelves keep working as filters and are left untouched.
 */
const ARCHIVE_SHELVES: Record<string, string> = {
  "t-shirts": "/products/t-shirts",
  hoodies: "/products/hoodies",
  pants: "/products/pants",
};

export function proxy(request: NextRequest) {
  const cat = request.nextUrl.searchParams.get("cat");
  const destination = cat ? ARCHIVE_SHELVES[cat] : undefined;
  if (!destination) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = destination;
  url.search = "";
  return NextResponse.redirect(url, 308);
}

export const config = {
  matcher: "/products",
};
