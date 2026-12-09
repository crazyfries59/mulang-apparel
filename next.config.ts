import type { NextConfig } from "next";
import { withPayload } from "@payloadcms/next/withPayload";

const nextConfig: NextConfig = {
  outputFileTracingIncludes: { "/*": ["./config/supabase/prod-ca-2021.crt"] },
  images: {
    // Product photos are pre-resized and compressed at import time by
    // scripts/migrate-product-images.mjs, so there's nothing left for the
    // optimizer to do — skipping it avoids paying for per-request processing.
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
  /* The three shelves big enough to own an indexable archive (/products/t-shirts,
     /products/hoodies, /products/pants) used to be ?cat= filters on /products,
     all canonicalised back to the same URL. Their permanent redirect lives in
     proxy.ts rather than here: the config redirect passes the incoming query
     string through to the destination, which would leave /products/t-shirts
     carrying a stale ?cat=t-shirts. The eleven smaller shelves stay as filters
     and are deliberately not redirected. */
};

export default withPayload(nextConfig);
