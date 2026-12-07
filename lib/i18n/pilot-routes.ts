export const ARABIC_PATHS = {
  "/": "/ar",
  "/custom-streetwear-manufacturer": "/ar/custom-streetwear-manufacturer",
  "/custom-hoodie-manufacturer": "/ar/custom-hoodie-manufacturer",
  "/t-shirt-manufacturer": "/ar/t-shirt-manufacturer",
  "/labels-tags-packaging": "/ar/labels-tags-packaging",
  "/global-shipping": "/ar/global-shipping",
  "/contact": "/ar/contact",
} as const;

export type PilotEnglishPath = keyof typeof ARABIC_PATHS;

export function arabicPathFor(path: string) {
  return Object.hasOwn(ARABIC_PATHS, path) ? ARABIC_PATHS[path as PilotEnglishPath] : undefined;
}

export function pilotAlternates(path: PilotEnglishPath, locale: "en" | "ar") {
  const ar = ARABIC_PATHS[path];
  return { canonical: locale === "ar" ? ar : path, languages: { en: path, ar, "x-default": path } };
}
