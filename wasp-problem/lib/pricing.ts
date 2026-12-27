export type PriceLineItem = {
  id: string;
  label: string;
  amount: number;
  /** Supporting lines under the label, for the cases the headline figure doesn't cover. Each string is its own line; the first stands apart from the rest. */
  note?: readonly string[];
};

export const PRICING: readonly PriceLineItem[] = [
  { id: "visible-nest", label: "Visible / exposed nest", amount: 160 },
  { id: "hidden-nest", label: "Hidden nest", amount: 220 },
  { id: "additional-nest", label: "Each additional nest", amount: 90 },
  {
    id: "ladder-fee",
    label: "Ladder fees",
    amount: 65,
    note: [
      "For nests or entry points 10–25 ft high.",
      "Under 10 ft: included in your service price.",
      "Over 25 ft: quoted separately.",
    ],
  },
] as const;

/**
 * Every price on the site is shown as "$X plus HST" (owner, Nov 6 2026). Never the total with HST added.
 */
export const PLUS_HST = "plus HST" as const;

/** Owner's standing discount (pricing rules, Nov 6 2026). Shown under the price lists. */
export const SENIORS_DISCOUNT = "Seniors get 10% off." as const;

/** One price line's amount by id. Throws at build time if the id is missing, so a renamed line fails loudly. */
export function priceOf(id: string): number {
  const item = PRICING.find((p) => p.id === id);
  if (!item) throw new Error(`lib/pricing.ts has no "${id}" line`);
  return item.amount;
}

export const NEST_TYPE_EXPLANATION = {
  visible:
    "Visible means the nest itself can be seen — for example, hanging under an eave or attached to a wall.",
  hidden:
    "Hidden means wasps are entering and leaving through an opening — a soffit, wall void, or hole — but the nest itself isn't visible from outside.",
} as const;
