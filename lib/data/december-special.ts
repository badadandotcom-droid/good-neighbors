/**
 * ============================================================================
 * DECEMBER SPECIAL — the page on the site that carries a price in December
 * ============================================================================
 * Owner's calls, Nov 30 2026: the December special is $999 plus HST, Dec 1 to
 * Dec 31 2026 (customer chat WP CUSTOMER 126, about 1:03 PM); the page and the
 * ad show "$999 + HST" only, no regular price (ADS 76, 1:11 PM: "do it
 * alone."); the wording below approved in GNW Website 39 at 3:37 PM ("I
 * approve it."). Same rules as the November special page it replaces: the
 * price and what it covers, and nothing more (the "covers" list below the
 * hero was added the same day at the owner's request). One entry hole, every animal
 * that got into the home through it removed, and that hole sealed. No regular
 * price, no second-hole or paint line, no what-if cases, no FAQ, no "starting
 * at" or "from".
 *
 * Off the site menus, off the /wildlife index, out of the sitemap and
 * `noindex`: the page is reached from the ad only (the offer is dated).
 * Take it down after Dec 31 2026.
 *
 * The only dollar figure on the page is $999, plus the $5 million insurance
 * line in the trust row; scripts/checks/crawl.mjs allows the price on this
 * page only.
 */

export const DECEMBER_SPECIAL_PATH = "/december-special";

export const DECEMBER_SPECIAL = {
  /** The bare title; the layout appends " | Good Neighbors Wildlife". */
  title: "December Special: $999 + HST",
  h1: "December Special: $999 + HST",
  /** Directly under the H1: what the price covers, and nothing else. */
  coverLine: "Covers removing every animal that got into your home through one entry hole, and sealing that hole.",
  /**
   * Below the hero (first phone screen untouched). Owner, Nov 30 2026, 4:33 PM
   * in ADS 76: "Also comes with finishing back in the same color, attic check,
   * inspection, and traps in the attic if necessary."; a general colour match
   * is included, an exact paint match is extra (never priced on the site).
   * Wording approved in GNW Website 39 at 6:03 PM ("Go ahead ... Yes.").
   * "Look for", never "find": no promise that we find or catch everything
   * (owner's rule, Nov 22). Entries on shingles: not decided, left off.
   */
  coversHeading: "What the $999 covers",
  covers: [
    "The inspection: we look for where the animal got in.",
    "A check of the attic.",
    "Traps in the attic if they're needed.",
    "The entry hole sealed, and the seal finished in a colour close to your home's.",
  ],
  metaDescription:
    "December special: $999 plus HST. Covers removing every animal that got into your home through one entry hole, and sealing that hole. Calls answered 24/7.",
};
