/**
 * The shape of one language's product-page copy.
 *
 * A language module owns its own sentence pools and its own assembly logic
 * instead of filling English templates with translated nouns. German puts the
 * finite verb at the end of a subordinate clause, writes weight as "320 g/m²"
 * and capitalises nouns; running that through an English template produces text
 * a German buyer reads as machine output, which is the signal that gets a page
 * judged thin.
 *
 * Each module receives the record and a deterministic picker, and returns the
 * paragraphs. Nothing in a module may invent a capability, a lead time or a
 * customer — every number comes off the product record.
 */
import type { Product } from "@/app/(site)/products/data";

export type PickFn = <T>(pool: readonly T[], salt: string) => T;

export type NarrativeLocale = {
  /** Section heading above the body copy. */
  heading: string;
  /** Builds the body paragraphs, one per topic. */
  build: (product: Product, pick: PickFn) => string[];
};

export type ProductNarrative = { heading: string; paragraphs: string[] };

/** Reads the first usable value from an attribute array. */
export const firstValue = (values?: string[]) => {
  const value = values?.find((entry) => entry && entry.trim() && entry !== "—");
  return value?.trim() ?? null;
};

export const cleanValue = (value?: string) => {
  const trimmed = value?.trim();
  return trimmed && trimmed !== "—" ? trimmed : null;
};

/** Parses gsm out of "320GSM" / "320 g/m²"; rejects nonsense so bands stay honest. */
export const weightNumber = (gsm: string) => {
  const value = Number(gsm.replace(/[^0-9]/g, ""));
  return Number.isFinite(value) && value >= 40 && value <= 900 ? value : null;
};

export const hashOf = (value: string) => {
  let hash = 0;
  for (let index = 0; index < value.length; index += 1) {
    hash = (hash * 31 + value.charCodeAt(index)) >>> 0;
  }
  return hash;
};

/** Deterministic choice, salted per slot so two slots do not move together. */
export const makePick =
  (slug: string): PickFn =>
  (pool, salt) =>
    pool[hashOf(`${salt}:${slug}`) % pool.length];
