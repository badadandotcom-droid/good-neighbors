/**
 * ============================================================================
 * RACCOON EVICTION NOTICE: the page raccoonproblem.ca opens
 * ============================================================================
 * Owner's calls: the yard sign reads "RACCOON / EVICTION NOTICE", "To the
 * raccoon family living here rent-free:", "Your time here is up.",
 * "No forwarding address." (Street Marketing 1-3, Dec 5-6 2026; the middle line
 * changed on the sign Dec 16 2026 and here Dec 24 2026, owner: "The sign has
 * changed."). raccoonproblem.ca and raccoonproblem.com send
 * people who saw a sign straight here (owner, Dec 14 2026, 12:30 AM: "I choose
 * B", the special page first). Wording approved Dec 14 2026, 7:02 AM, in GNW
 * Website 44 ("yes n yes"; draft in the Project doc
 * chats/gnw-website-44-eviction-page-draft-1.md).
 *
 * Not an ad landing page: no ad points here. `noindex`, out of the sitemap,
 * off the menus, so it never competes with /wildlife/raccoons in Google.
 * Rules: no price, no time of day for the one-way door, the guarantee in the
 * site's exact words, no street, town or house that could point to a sign.
 */

export const RACCOON_EVICTION_PATH = "/raccoon-eviction";

export const RACCOON_EVICTION = {
  /** The bare title; the layout appends " | Good Neighbors Wildlife". */
  title: "Raccoon Eviction Notice",
  metaDescription:
    "You saw the raccoon eviction notice. Here's what's really going on at that house, and how we get a raccoon family out of yours and seal the way in.",
  eyebrow: "You saw the sign.",
  h1: "Raccoon Eviction Notice",
  notice: [
    "To the raccoon family living here rent-free:",
    "Your time here is up.",
    "No forwarding address.",
  ],
  servedBy: ["Served by Good Neighbors Wildlife", "Humane wildlife removal"],
  requestLink: "or send us a request",
  jobHeading: "What's really going on at that house",
  jobIntro:
    "The sign is a joke. The job behind it isn't. A raccoon family found a gap in the house and moved in. Here's how we get them out and keep them out:",
  steps: [
    "We find the way in. We look the house over from the outside and find the gap they're using.",
    "We check for babies first, so none get left behind.",
    "A one-way door goes over the gap. They can leave. They can't get back in.",
    "Once they're out, we seal the gap. We do the carpentry ourselves, so the repair looks like part of the house.",
  ],
  yoursHeading: "Got a raccoon family of your own?",
  yoursText:
    "Scratching in the ceiling, a torn vent, a raccoon on your roof? Call us. Same-day service, and a real person answers 24/7. The price is explained before any work begins.",
  footLine: "Fully insured · Humane wildlife removal across Toronto and the GTA",
} as const;
