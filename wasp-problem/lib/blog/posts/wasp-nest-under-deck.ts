import type { BlogPost } from "@/lib/blog/types";
import { homepageFaq } from "@/lib/content";
import { COST_PAGE } from "@/lib/cost-page";
import { NEST_TYPE_EXPLANATION, PLUS_HST, priceOf } from "@/lib/pricing";
import { PHONE_TOLLFREE } from "@/lib/site";

/**
 * Post 5 (customer post). Owns: a nest under or inside a deck, meaning the boards, joists, railings, posts and steps,
 * footsteps shaking the nest, wasps scraping the wood for paper, and the spring look under the deck.
 * Do it yourself or call, store spray and the price list belong to post 1; nests in the house wall belong to post 2;
 * nests in the ground belong to post 3; the grey paper ball belongs to post 4. This post links to each and repeats none.
 * Which price a deck nest takes follows the price list's own words: seen is visible, not seen is hidden.
 * Search phrase: the one real Search Console question for the site (a nest under a deck, Dec 12 to 25 2026).
 * Sources for the facts are listed in the project doc chats/gnw-blog-18-log-a-wasp-post-5.md.
 */
const VISIBLE = priceOf("visible-nest");
const HIDDEN = priceOf("hidden-nest");
const LADDER = priceOf("ladder-fee");
const POST_1 = "/blog/how-to-get-rid-of-a-wasp-nest";
const POST_2 = "/blog/wasp-nest-in-wall-or-soffit";
const POST_3 = "/blog/wasps-in-the-ground";
const POST_4 = "/blog/hornet-nest";

export const WASP_NEST_UNDER_DECK: BlogPost = {
  slug: "wasp-nest-under-deck",
  h1: "A Wasp Nest Under the Deck",
  metaTitle: "Wasp Nest Under the Deck: What to Do",
  metaDescription:
    "Wasps coming up between the deck boards in Toronto or the GTA? How to find a wasp nest under the deck, what to do today, what to avoid and how it is treated.",
  datePublished: "2026-12-28",
  summary:
    "Wasps coming up between the deck boards mean a nest under the deck or inside it. How to find it from the lawn, why footsteps set it off, and what to leave alone.",

  intro: [
    "Wasps coming up between the deck boards, or flying in under the stairs, mean there is a nest under the deck or inside it.",
    "A deck is a hard place to have a nest, because people walk right over it. This page covers how to find out what you have, what to do today and what to leave alone.",
  ],

  sections: [
    {
      title: "How to Find a Wasp Nest Under the Deck",
      blocks: [
        "Do your looking from the lawn, well back from the deck. Watch for a minute in the daytime and see where the wasps go in.",
        {
          list: [
            "A small open comb, shaped like an umbrella, stuck to the underside of a board, a joist or a railing. That is a paper wasp nest. One deck can have several.",
            "A grey paper ball hanging from a joist or tucked into a corner under the deck.",
            "Wasps going into the soil under a low deck or under the bottom step. That nest is in the ground.",
            "Wasps going into a hollow post, a hollow railing or the space inside boxed-in steps. That nest is inside, out of sight.",
            "Wasps going into a gap where the deck meets the house. That nest may be in the wall of the house and not in the deck at all.",
          ],
        },
        { link: { lead: "For the grey paper ball, read", text: "hornet nest: what to do", href: POST_4 } },
        { link: { lead: "For a nest in the soil, read", text: "wasps in the ground", href: POST_3 } },
        { link: { lead: "For a nest in the house wall, read", text: "a wasp nest in the wall or soffit", href: POST_2 } },
      ],
    },
    {
      title: "Why Wasps Nest Under Decks",
      blocks: [
        "The underside of a deck is dry, shaded and out of the wind, and for most of the spring nobody looks there. A queen starting a nest wants exactly that.",
        "A wooden deck is also building material. Wasps make their paper by scraping fibre off weathered wood and chewing it into pulp. Pale scratch lines on a bare railing or fence board are where they have been collecting.",
        "Wasps scraping your railing do not prove the nest is under the deck. They carry the fibre back to wherever the nest is.",
      ],
    },
    {
      title: "Why a Nest Under the Deck Gets People Stung",
      blocks: [
        "Wasps defend their nest, and noise and shaking are what set them off. On a deck, every footstep, every chair pulled out and every slam of the back door travels through the boards to the nest underneath.",
        "The gaps between the boards then let the wasps come straight up at whoever is standing there.",
        "A nest at the far end of a big yard can sometimes wait for the frost. A nest under the deck by the back door usually should not.",
      ],
    },
    {
      title: "What to Do About Wasps Under the Deck Today",
      blocks: [
        {
          steps: [
            "Stay off the deck, or at least off the end where the wasps are going in. Use another door if you have one.",
            "Keep children and pets off the deck and out of the space underneath.",
            "Leave the barbecue, the table and the chairs where they are, unless you can move them without walking over the nest.",
            "Put off mowing and trimming along the edge of the deck.",
          ],
        },
      ],
    },
    {
      title: "What Not to Do With a Wasp Nest Under the Deck",
      blocks: [
        {
          list: [
            "Keep the hose and the pressure washer away. Washing or staining the deck shakes the nest and soaks it, and the wasps come out.",
            "Leave the gaps open. Blocking the way in with foam, caulking or lattice can send the wasps looking for another way out.",
            "Stay out from under the deck. Crawling in with a can of spray puts your face beside the nest, with no quick way back out.",
            "Do not spray down between the boards. Little of it reaches the nest, and you are standing on top of the colony.",
          ],
        },
        { link: { lead: "For the small nests a homeowner can spray, and how to do it, see", text: "how to get rid of a wasp nest", href: POST_1 } },
      ],
    },
    {
      title: "How We Treat a Wasp Nest Under a Deck",
      blocks: [
        "We treat the nest itself, where the colony is. When the nest is out of sight inside a post, a step or the framing, a small amount of product goes directly into the opening the wasps are using. Nothing is sprayed across your deck or yard.",
        homepageFaq("Do you take the nest away?").a,
        homepageFaq("How quickly will the wasps be gone?").a,
        `A visible nest is $${VISIBLE} and a hidden nest is $${HIDDEN}, ${PLUS_HST}. ${NEST_TYPE_EXPLANATION.visible} ${NEST_TYPE_EXPLANATION.hidden} When the nest is 10 to 25 ft up, as it can be under a second-storey deck, the ladder fee of $${LADDER} ${PLUS_HST} is added. We confirm your total price on the phone before starting work.`,
        { guarantee: true },
        { link: { lead: "See common jobs added up on our", text: "wasp nest removal cost page", href: COST_PAGE.href } },
        `Call ${PHONE_TOLLFREE.display} and tell us where the wasps are going in and how high the deck is off the ground.`,
      ],
    },
    {
      title: "Checking Under the Deck Next Spring",
      blocks: [
        "A deck that suited one queen will suit another next spring.",
        "In late April and May, look under the deck and along the underside of the railings every week or two. A new nest is the size of a golf ball or smaller, with a single wasp on it.",
        "A nest that small is far easier to deal with than the same nest in August.",
      ],
    },
  ],

  faqTitle: "Wasp Nest Under the Deck Questions",
  faqs: [
    {
      q: "How do I get rid of a wasp nest under my deck?",
      a: `Stay off that part of the deck and have the nest treated where it is. A visible nest is $${VISIBLE} ${PLUS_HST} and a hidden nest is $${HIDDEN} ${PLUS_HST}, and we confirm your total price before starting work.`,
    },
    {
      q: "Why are wasps coming up through my deck boards?",
      a: "The nest is under the boards or in the ground below them, and the gaps are their way in and out. Watch from the lawn to see which gap they use.",
    },
    {
      q: "Can I use the deck while there is a wasp nest under it?",
      a: "Keep off the part over the nest. Footsteps shake the boards, and that is what brings the wasps out. Use another door until the nest has been treated.",
    },
    {
      q: "Are wasps eating my deck?",
      a: "No. They scrape fibre off the surface of weathered wood to make the paper for their nest.",
    },
  ],

  related: [
    { href: POST_3, text: "Wasps in the ground: a nest in the lawn" },
    { href: POST_4, text: "Hornet nest: what to do" },
    { href: POST_1, text: "How to get rid of a wasp nest" },
    { href: COST_PAGE.href, text: "Wasp nest removal cost" },
  ],
};
