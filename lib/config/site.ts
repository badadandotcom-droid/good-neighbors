import type { Market, PhoneConfig, SameDayServiceConfig } from "@/lib/types";

/**
 * ============================================================================
 * CENTRAL SITE CONFIGURATION
 * ============================================================================
 * This is the single source of truth for brand-wide claims that must never
 * be hard-coded into individual pages or components: contact details, the
 * same-day service promise, and legal/placeholder content.
 *
 * Anything marked `isPlaceholder: true` (or noted PLACEHOLDER in a comment)
 * is fabricated-but-clearly-fake content standing in for real business
 * information. See /PLACEHOLDERS.md at the repo root for the full audit
 * list before launch.
 * ============================================================================
 */

export const BRAND = {
  name: "Good Neighbors",
  /** The full business name, used in page titles, Open Graph and structured data (matches the domain). */
  seoName: "Good Neighbors Wildlife",
  legalName: "Good Neighbors Wildlife Inc.", // Confirmed registered legal entity name
  tagline: "Humane. Local. Same-Day Service.",
  taglineFallback: "Humane. Local. Fast Response.",
  foundingRegion: "Southern Ontario, Canada",
  description:
    "Good Neighbors Wildlife provides humane raccoon, squirrel, skunk, bat and bird removal, entry-point sealing and damage repair for homeowners in Toronto, York Region, Durham Region and Peel Region.",
  url: "https://www.goodneighborswildlife.ca",
} as const;

/**
 * ----------------------------------------------------------------------------
 * LIABILITY INSURANCE — owner-confirmed (Oct 2026), exact wording only.
 * ----------------------------------------------------------------------------
 * The policy is real: $5 million, in the company's name. Say it in these two
 * forms, or as "fully insured" (owner, Nov 3 2026). Still off the site:
 * "bonded", "background-checked", "vetted technicians", "licensed", reviews,
 * ratings, years in business, awards and certifications.
 */
export const INSURANCE = {
  /** The trust line beside the guarantee line and the 24/7 line. */
  line: "$5 million liability insurance",
  faqQuestion: "Are you insured?",
  faqAnswer: "Yes. Good Neighbors Wildlife carries $5 million in liability insurance.",
} as const;

/**
 * ----------------------------------------------------------------------------
 * LIFETIME GUARANTEE — the owner's exact approved wording. Never paraphrase.
 * ----------------------------------------------------------------------------
 * It covers the entry points we seal (an animal getting back in through one),
 * not repairs in general. It is the only guarantee on the site: no other
 * guarantees, warranties or prices, and no separate guarantee page. `short`
 * appears near the top of pages without a repair section; `full` goes with
 * every repair section, the damage repair page and the FAQ.
 */
export const GUARANTEE = {
  short: "Lifetime guarantee on every entry point we seal.",
  full: "Every entry point we seal comes with a lifetime guarantee, for as long as you own your home. If an animal gets back in through it, we come back and take care of it at no charge. Full terms are written on your invoice.",
} as const;

/**
 * Default brand phone line — the single GTA number covering the whole
 * active launch territory for now. Individual markets may override this
 * with their own local/tracking number later via `market.phone`.
 */
export const DEFAULT_PHONE: PhoneConfig = {
  display: "416-900-WILD (9453)",
  href: "tel:+14169009453",
  isPlaceholder: false,
};

export const CONTACT = {
  email: "hello@goodneighborswildlife.ca",
  // No physical address is published yet. Good Neighbors is presented as a
  // service-area business rather than a storefront; add a real address
  // here (and to the LocalBusiness schema in lib/seo.ts) only once one exists.
  address: null as null | {
    street: string;
    city: string;
    region: string;
    postalCode: string;
    country: string;
  },
  hoursNote: "Phone lines open 7 days a week.", // PLACEHOLDER — confirm real operating hours
  social: {
    instagram: null as string | null, // PLACEHOLDER
    facebook: null as string | null, // PLACEHOLDER
    google: null as string | null, // PLACEHOLDER — Google Business Profile URL
  },
} as const;

/**
 * ----------------------------------------------------------------------------
 * SAME-DAY SERVICE — the switch and the shared short labels.
 * Owner, Oct 27 2026: same day, at any hour, day or night; technicians go out
 * overnight (visits between 9 PM and 7 AM are emergency service, details
 * and prices by phone; no prices on the site). No 4 PM cutoff and no
 * "subject to availability" anywhere. Page copy words the promise its own way
 * on each page (cities, hubs, animal pages, FAQ), so those sentences live in
 * the data files; this config keeps the badge, the positioning line, the
 * request-form note and the disabled fallback.
 * ----------------------------------------------------------------------------
 * Toggle `enabled` to false (globally, or per-market via Market.sameDayService)
 * to automatically swap every "Same-Day Service" claim on the site for the
 * fallback "Fast Response" language, and every qualification sentence for
 * the disabled-state message. No page or component should reference the
 * same-day promise directly — always go through getSameDayConfig() /
 * getPositioningLine() in lib/config/same-day.ts.
 */
export const DEFAULT_SAME_DAY_SERVICE: SameDayServiceConfig = {
  enabled: true,
  badgeLabel: "Same-day service, day and night",
  headlinePhrase: "Same-Day Service",
  fallbackHeadlinePhrase: "Fast Response",
  qualificationMessage:
    "Same-day visits at any hour, including nights and weekends.",
  disabledMessage:
    "We respond quickly to every request. Current availability will be confirmed when you contact us.",
};

/**
 * ----------------------------------------------------------------------------
 * ALWAYS-ON-CALL LINE.
 * ----------------------------------------------------------------------------
 * "Calls answered 24/7" means a real person answers around the clock. Since
 * Oct 27 2026 (owner) technicians also go out at any hour, day or night; a
 * visits between 9 PM and 7 AM are emergency service, details and prices by
 * phone. Form replies are not instant. The same-day promise itself lives in
 * DEFAULT_SAME_DAY_SERVICE and has its own toggle. `enabled: true` reflects the client's
 * explicit confirmation that phone coverage is actually staffed around the
 * clock — do not flip this back off without an equally explicit instruction.
 */
export const ALWAYS_ON_CALL = {
  enabled: true,
  /**
   * The 24/7 line in the trust row under every hero's Call button (owner,
   * Oct 27 2026: a day of ad clicks brought no calls, so the button says
   * "Call" and this line says a person picks up; it sits right under the
   * button on a phone). Ads claim "Calls answered 24/7"; this keeps it true.
   */
  heroLabel: "A real person answers 24/7.",
  /** Replaces CONTACT.hoursNote on the Contact page when enabled. */
  contactLabel: "Calls answered 24 hours a day, 7 days a week.",
};

/**
 * ----------------------------------------------------------------------------
 * GOOGLE RATING — the real Business Profile rating, nothing else.
 * ----------------------------------------------------------------------------
 * Owner, Oct 27 2026 (via the ads chat, ADS 27): the listing has real reviews
 * now, so the rating is shown near the Call button on the homepage and every
 * landing page, linked to the Google listing so people can read the reviews.
 * The line reads "5.0 on Google · Read our reviews": the real rating, and NO
 * review count (owner, Nov 12 2026: "No count"; the count went stale with
 * every new review). The stars fill to the rating, so a 4.9 is not drawn as a
 * flat 5. Update `rating` when Google's rounded figure moves, and set
 * `enabled` to false rather than show a number that is not true. No review
 * widgets. Customer testimonials are a separate thing, allowed under the
 * owner's Nov 6 2026 rule (lib/data/testimonials.ts). Not put into structured data: Google ignores
 * self-serving aggregate ratings on a LocalBusiness.
 */
export const GOOGLE_RATING: { enabled: boolean; rating: string; href: string } = {
  enabled: true,
  // 5.0 from Dec 6 2026 (read on a Google search, 9:48 AM, by Canadian
  // Profiles and Socials 7: 5.0 with 20 reviews; owner, Dec 6: "Fix the page").
  // 4.9 from Nov 12 2026 (read on the Business Profile, 8:30 AM, by Google
  // Profile and Reviews 16/17: 10 reviews, 9 five-star and 1 four-star). Was
  // 5.0 until then. The count is no longer shown (8 on Nov 9, 6 on Nov 3, 4 on
  // Oct 27), so a new review needs a change here only when the rating moves.
  rating: "5.0",
  // Opens the Google listing so people can READ the reviews (owner,
  // Nov 8 2026: tapping the stars went to the write-a-review box). The /review
  // short link (next.config.ts) stays as it is for post-job texts and invoices.
  // The listing itself (rating, count, Reviews tab). The deep link straight to the
  // Reviews tab showed only one review on a phone (owner, Nov 8 2026).
  href: "https://www.google.com/maps?cid=10804586855027865417",
};

/** Placeholder for future analytics/tracking wiring — see lib/analytics.ts */
export const ANALYTICS = {
  /**
   * Good Neighbors' own GA4 property. Do not replace this with the Wasp
   * Problem measurement id — that is a different business sharing this repo.
   */
  gaMeasurementId: "G-MLBBT02NEC" as string | null,
  /** Good Neighbors Wildlife's own Google Ads account tag (confirmed by the owner). */
  googleAdsId: "AW-18430229184" as string | null,
  /** "Form lead" conversion action — fired only when the server confirms delivery. */
  googleAdsFormLeadSendTo: "AW-18430229184/76znCLPM7IIdEMD1m9RE" as string | null,
  /** Phone-number tap/click conversion — fired for any tel: link click, site-wide. */
  googleAdsPhoneClickSendTo: "AW-18430229184/JtZ6CMb2mYgdEMD1m9RE" as string | null,
  gtmContainerId: null as string | null, // PLACEHOLDER — GTM container id
  callRailScriptId: null as string | null, // PLACEHOLDER — CallRail swap script id
} as const;

/**
 * Pages that load Google's gtag.js library after the page has finished loading
 * (strategy "lazyOnload") instead of right after hydration. The library is the
 * biggest script on the page and, on the pages still over the 2.5 s LCP target,
 * it competes with the first paint. Owner's OK, Oct 12 2026 (via the ads chat):
 * it may load right after the page shows (not wait for a tap or scroll), and only
 * on pages still over 2.5 s. Everything else is unchanged: the small init script
 * that defines `gtag` and queues the config calls still runs straight away, so a
 * phone tap or form lead before the library arrives is queued in dataLayer and
 * sent when it does. Add a path here only with the owner's say-so.
 */
export const GOOGLE_TAG_LAZY_PATHS: readonly string[] = [
  "/wildlife/something-in-the-attic",
  "/wildlife/something-in-the-walls",
  "/service-areas/peel-region",
];

export const PRIMARY_CTA_LABEL = "Get Help Now";

export const NAV_ITEMS: { label: string; href: string }[] = [
  { label: "Wildlife Removal", href: "/wildlife" },
  { label: "Service Areas", href: "/service-areas" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
];

/** Used by getPhone()/getSameDayConfig() resolvers in lib/config/resolvers.ts */
export type { Market };
