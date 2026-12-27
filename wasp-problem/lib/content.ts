import { priceOf } from "@/lib/pricing";
import { PHONE_TOLLFREE } from "@/lib/site";

/**
 * Business facts shared across the homepage and every city landing page —
 * the process, the post-treatment timeline, and the core FAQ answers are the
 * same regardless of which city a visitor lands from, so they live here once
 * instead of being duplicated (and drifting) per page.
 */

export const PROCESS_STEPS = [
  {
    n: "1",
    title: "Call or Text Us",
    body: "Tell us your service address and where you're seeing the wasps. Send a photo if you can take one safely.",
  },
  {
    n: "2",
    title: "We Talk It Through",
    body: "We go over the problem, what it will cost, and when we can get there.",
  },
  {
    n: "3",
    title: "We Treat the Nest",
    body: "We deal with the active nest and explain what to expect for your particular job.",
  },
] as const;

/** Generic FAQ items only — each city page appends its own final, location-specific item. */
export const BASE_FAQS = [
  {
    q: "How quickly can you come?",
    a: `Call us at ${PHONE_TOLLFREE.display} and we'll tell you the earliest available appointment.`,
  },
  {
    q: "Do you take the nest away?",
    a: "Yes. When there's a visible nest, we take it down and take it with us when we're done. A hidden nest inside a wall or soffit is usually treated in place. If you want it taken out, that means opening up the wall — we do that too, at a separately quoted cost.",
  },
  {
    // Describes practice, never claims the product is "safe": Canadian pesticide advertising rules don't allow safety claims, and the honest version reads better anyway.
    q: "What about my kids and pets?",
    a: "We use professional, Health Canada-registered products and apply them according to the label. For a hidden nest the treatment is targeted: a small amount of product goes directly into the nest entrance or the wall, soffit or roof void where the colony is, not sprayed across your home or yard. Keep children and pets away from the immediate treatment area while we work and until any dust has settled. Your technician will tell you if your job needs anything more.",
  },
  {
    q: "Do I need to be home?",
    a: "No. As long as we can safely reach the nest, you don't need to be there.",
  },
  {
    q: "When can I reach you?",
    a: "Any time — phones are answered 24 hours a day, 7 days a week. Texts and online requests usually get a reply within a few hours; if you write to us overnight, you'll hear back first thing in the morning.",
  },
  {
    q: "Can I book entirely by text?",
    a: "Yes. Text 416-700-4259 with your name, service address and a brief description of the problem. We'll discuss pricing and availability by text—no phone call required.",
  },
  {
    q: "Can I send you a photo?",
    a: "Yes. Photos of the area where the wasps are entering can help us understand the problem before arrival.",
  },
  {
    q: "How quickly will the wasps be gone?",
    a: "Activity can stop the same day, although some nests take longer after treatment. We'll explain what to expect for your particular job.",
  },
  {
    q: "What if I still see activity?",
    a: "Some activity in the first few days is normal, and it should tail off from there. If it hasn't settled down, call or text us and we'll come back.",
  },
] as const;

/** What the business handles — kept explicit so scope doesn't drift into general pest control or wildlife services. */
export const WHAT_WE_HANDLE = [
  {
    // Visible vs hidden is explained in the pricing section, where it drives
    // the visible-or-hidden price decision. Repeating it here read as padding.
    title: "Wasps & Hornets",
    body: "Active wasp and hornet nests around the home, treated at the source.",
  },
  {
    // Generic on purpose (owner's call): callers say "bees", not a species.
    title: "Bees",
    body: "Bees in walls, soffits and the ground, and bees boring into wood — fascia, decks and siding.",
  },
  {
    // Scope, not a job history: no list of building types, so nobody wonders whether theirs is on it.
    title: "Commercial & Institutional",
    body: "Professional nest treatment for businesses and institutions. Quoted per building.",
  },
] as const;

export const WHAT_WE_HANDLE_SCOPE_NOTE =
  "Wasp, hornet and bee specialists.";

/** Homepage-specific FAQ set — replaces the appended-BASE_FAQS pattern city pages still use, since the homepage needs pricing/guarantee-aware answers. */
export const HOMEPAGE_FAQS = [
  {
    q: "Can you help if I don't see the nest?",
    a: `Yes. Many nests are hidden inside a soffit, wall void, or other opening — you don't need to see the nest itself, just where wasps are entering and leaving. That's treated as a hidden nest ($${priceOf("hidden-nest")} plus HST).`,
  },
  {
    q: "Do you take the nest away?",
    a: "Yes. When there's a visible nest, we take it down and take it with us when we're done. A hidden nest inside a wall or soffit is usually treated in place. If you want it taken out, that means opening up the wall — we do that too, at a separately quoted cost.",
  },
  {
    // Describes practice, never claims the product is "safe": Canadian pesticide advertising rules don't allow safety claims, and the honest version reads better anyway.
    q: "What about my kids and pets?",
    a: "We use professional, Health Canada-registered products and apply them according to the label. For a hidden nest the treatment is targeted: a small amount of product goes directly into the nest entrance or the wall, soffit or roof void where the colony is, not sprayed across your home or yard. Keep children and pets away from the immediate treatment area while we work and until any dust has settled. Your technician will tell you if your job needs anything more.",
  },
  {
    q: "Do I need to be home?",
    a: "No. As long as we can safely reach the nest, you don't need to be there.",
  },
  {
    q: "When can I reach you?",
    a: "Any time — phones are answered 24 hours a day, 7 days a week. Texts and online requests usually get a reply within a few hours; if you write to us overnight, you'll hear back first thing in the morning.",
  },
  {
    q: "Can I book entirely by text?",
    a: "Yes. Text 416-700-4259 with your name, service address and a brief description of the problem. We'll discuss pricing and availability by text—no phone call required.",
  },
  {
    q: "Is same-day service available?",
    a: "Same-day service is available in many cases, based on availability. Call 1-800-800-WASP and we'll tell you the earliest appointment for your area.",
  },
  {
    q: "What affects the price?",
    a: `Price depends on whether the nest is visible ($${priceOf("visible-nest")}) or hidden ($${priceOf("hidden-nest")}), whether more than one nest needs treatment ($${priceOf("additional-nest")} each), and how high the nest or entry point is — under 10 ft is included in your service price, 10–25 ft adds a $${priceOf("ladder-fee")} ladder fee, and over 25 ft is quoted separately. All prices are plus HST.`,
  },
  {
    q: "How quickly will the wasps be gone?",
    a: "Activity can stop the same day, although some nests take longer after treatment. We'll explain what to expect for your particular job.",
  },
  {
    q: "What does the service guarantee cover?",
    a: "If wasps return to the nest we treated within 90 days, we come back and deal with it at no additional charge. It covers the nest we treated, not a new or unrelated nest elsewhere on the property.",
  },
] as const;

/** A homepage FAQ item, reused word for word on a landing page. Throws at build time if the homepage question is renamed. */
export function homepageFaq(q: (typeof HOMEPAGE_FAQS)[number]["q"]): { q: string; a: string } {
  const item = HOMEPAGE_FAQS.find((f) => f.q === q);
  if (!item) throw new Error(`HOMEPAGE_FAQS has no question "${q}"`);
  return { q: item.q, a: item.a };
}
