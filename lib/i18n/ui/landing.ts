import type { LandingUi } from "@/components/CategoryLanding";
import type { SiteLocale } from "@/lib/i18n/locales";

/**
 * The labels the category landing layout prints itself.
 *
 * Not a translation of the English object: German puts the noun of the heading
 * first, `MOQ` is not a German trade term (Mindestmenge is, and buyers write
 * "ab 50 Stück"), and a style number reads as "Art.", not "Style". Selling to a
 * German buyer in English trade vocabulary is the fastest way to look like a
 * trading company rather than a factory.
 */
const DE: LandingUi = {
  whatWeMake: "Was wir fertigen",
  viewStyles: "Modelle ansehen",
  tableWeight: "Gewicht",
  tableFabric: "Stoff",
  tableBest: "Geeignet für",
  threeWays: "Drei Wege zur Bestellung",
  twoWays: "Zwei Wege zur Bestellung",
  stylePrefix: "Art.",
  moqFob: (moq, price) => (moq ? `ab ${moq} Stück · FOB ab ${price}` : `FOB ab ${price}`),
  requestQuote: "Angebot anfragen",
  seeSolutions: "Fertigungswege ansehen",
  productAlt: (name) => `${name} — Auftragsfertigung von Mulang Apparel`,
};

/**
 * An overlay, not a dictionary: anything left out falls back to the English
 * string inside the component. Arabic landing pages are built by their own
 * component set under (arabic)/ar, so this map only covers the shared layout —
 * but `ar` is present as an empty overlay rather than missing, because a missing
 * key would render blank headings instead of English ones.
 */
const OVERLAYS: Record<SiteLocale, Partial<LandingUi>> = {
  en: {},
  de: DE,
  ar: {},
};

export const landingUi = (locale: SiteLocale): Partial<LandingUi> => OVERLAYS[locale];
