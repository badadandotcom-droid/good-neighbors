import type { BlogPost } from "@/lib/blog/types";
import { homepageFaq } from "@/lib/content";
import { COST_PAGE } from "@/lib/cost-page";
import { NEST_TYPE_EXPLANATION, PLUS_HST, priceOf } from "@/lib/pricing";
import { PHONE_TOLLFREE } from "@/lib/site";

/**
 * Post 3 (customer post). Owns: ground nests, meaning a nest under the lawn, a garden bed, a step or a patio stone.
 * Do it yourself or call, store spray and the price list belong to post 1; hidden nests in the house belong to post 2.
 * /yellow-jacket-removal is the landing page for ground-wasp searches: this post links to it and does not repeat it.
 * No sentence here says which price a ground nest takes: the owner has not said, so both prices are shown
 * with his own "hidden" wording, as on /yellow-jacket-removal.
 * Search phrases (Keyword Planner, Ontario, Dec 2026): ground wasps 480, ground wasp nest 320,
 * ground hornets 170, underground wasp nest 110.
 * Sources for the facts are listed in the project doc chats/gnw-blog-17-log-a-wasp-post-3.md.
 */
const VISIBLE = priceOf("visible-nest");
const HIDDEN = priceOf("hidden-nest");
const POST_1 = "/blog/how-to-get-rid-of-a-wasp-nest";
const POST_2 = "/blog/wasp-nest-in-wall-or-soffit";
const YELLOW_JACKETS = "/yellow-jacket-removal";

export const WASPS_IN_THE_GROUND: BlogPost = {
  slug: "wasps-in-the-ground",
  h1: "Wasps in the Ground: A Nest in the Lawn",
  metaTitle: "Wasps in the Ground: What to Do About a Nest in the Lawn",
  metaDescription:
    "Ground wasps coming out of a hole in the lawn in Toronto or the GTA? How to tell a ground wasp nest from harmless digger wasps, what to do today and what to avoid.",
  datePublished: "2026-12-27",
  summary:
    "Wasps pouring out of a hole in the lawn means the nest is underground. How to tell it from harmless digger wasps, what to do today, and why the lawnmower is the real risk.",

  intro: [
    "Most people find a ground wasp nest the hard way: with the lawnmower. One pass over a small hole in the grass, and the wasps come out.",
    "If wasps are flying in and out of a hole in your lawn or garden, the nest is underground. This page covers how to be sure, what to do today and what to leave alone.",
  ],

  sections: [
    {
      title: "How to Tell You Have a Ground Wasp Nest",
      blocks: [
        "Stand well back and watch the spot for a minute in the daytime.",
        {
          list: [
            "One hole, busy all day. Wasps land and take off every few seconds, like a small airport. That is a colony, and around Toronto it is almost always yellow jackets.",
            "Many small holes, each with a little pile of loose soil beside it, and one wasp at a time. Those are digger wasps. Each female works alone, and they rarely sting unless handled. They are usually gone in a few weeks.",
            "A patch of lawn torn up overnight, with pieces of grey, papery comb lying around. A skunk or a raccoon has dug up a nest to eat what is inside. The wasps that are left can still sting.",
          ],
        },
        "The hole is often not in open lawn at all. Look under a step, beside a patio stone, along a landscape timber, at the edge of a garden bed or at the foot of a hedge.",
        { link: { lead: "For what yellow jackets look like and the other places they nest, see our page on", text: "yellow jacket removal", href: YELLOW_JACKETS } },
      ],
    },
    {
      title: "Why Wasps Nest in the Ground",
      blocks: [
        "The wasps do not dig the nest from scratch. In spring a single queen looks for a ready-made space, and an old mouse or chipmunk burrow suits her well. She starts a small paper nest inside it.",
        "As the colony grows, the workers carry soil out to make more room. By late summer the nest can be as big as a basketball, while the only thing showing above ground is the hole.",
      ],
    },
    {
      title: "What to Do About Wasps in the Lawn Today",
      blocks: [
        {
          steps: [
            "Mark the spot from a distance, so everyone in the house knows where it is. A lawn chair or a garden stake a few steps away works.",
            "Keep children and pets away from that part of the yard.",
            "Stop mowing and trimming near it. The noise and shaking of a mower or a string trimmer is what sets a ground nest off. Mow the rest of the lawn and leave a wide circle around the hole.",
            "Tell anyone who works in your yard, such as a lawn service.",
          ],
        },
        "If the wasps do come out at you, walk away quickly and go indoors. Swatting at them makes it worse.",
      ],
    },
    {
      title: "What Not to Do With a Ground Wasp Nest",
      blocks: [
        {
          list: [
            "Keep gasoline out of the hole. It is a fire hazard, it poisons the soil and it kills the lawn and plants around it.",
            "Leave the hole uncovered. A rock, a board or a shovel of soil on top does not end the colony, and it puts you right at the entrance while you try.",
            "Leave the nest in the ground. Digging it up puts you on top of the whole colony.",
          ],
        },
        { link: { lead: "Store spray seldom reaches a nest that sits back from its entrance. For the nests a homeowner can handle, see", text: "how to get rid of a wasp nest", href: POST_1 } },
      ],
    },
    {
      title: "How We Treat a Wasp Nest in the Ground",
      blocks: [
        "We treat a ground nest through its entrance, so the product goes where the colony is. A small amount goes directly into the hole. Nothing is sprayed across your lawn or garden.",
        homepageFaq("How quickly will the wasps be gone?").a,
        `A visible nest is $${VISIBLE} and a hidden nest is $${HIDDEN}, ${PLUS_HST}. ${NEST_TYPE_EXPLANATION.hidden} We confirm your total price on the phone before starting work.`,
        { guarantee: true },
        { link: { lead: "See common jobs added up on our", text: "wasp nest removal cost page", href: COST_PAGE.href } },
        `Call ${PHONE_TOLLFREE.display} and tell us where the hole is and how close it is to a door, a path or a play area.`,
      ],
    },
    {
      title: "After the Wasps Are Gone",
      blocks: [
        "The nest itself stays in the ground, where it breaks down. Once nothing has gone in or out of the hole for a few days, you can fill it with soil and mow as usual.",
        "A ground nest is used for one season only. Next spring a new queen may still choose the same yard, so it is worth filling old burrows and gaps under steps before then.",
      ],
    },
  ],

  faqTitle: "Ground Wasp Nest Questions",
  faqs: [
    {
      q: "Are ground wasps, ground hornets and ground bees the same thing?",
      a: "Usually, yes. All three names are most often used for yellow jackets nesting underground. If the insects look round and fuzzy, they may be bees, and we handle those too.",
    },
    {
      q: "What does an underground wasp nest look like?",
      a: "From above, only a hole about the size of a loonie or smaller, often with a bare patch of soil around it. The nest below is a grey paper ball with layers of comb inside.",
    },
    {
      q: "Can I mow the lawn with a wasp nest in the ground?",
      a: "Not over it or beside it. Mow the rest of the yard and leave a wide circle around the hole until the nest has been treated.",
    },
    {
      q: "Will wasps in the ground go away on their own?",
      a: "Yes, after the hard frosts in late fall, and the nest is not used again. Until then the colony keeps growing. A nest near a door, a path or a play area is worth treating now.",
    },
    {
      q: "The wasps are going into a gap at the bottom of my wall. Is that a ground nest?",
      a: "It may be in the wall instead. Leave the gap open and read our page on a wasp nest in the wall or soffit.",
    },
  ],

  related: [
    { href: YELLOW_JACKETS, text: "Yellow jacket removal" },
    { href: POST_2, text: "A wasp nest in the wall or soffit" },
    { href: POST_1, text: "How to get rid of a wasp nest" },
    { href: COST_PAGE.href, text: "Wasp nest removal cost" },
  ],
};
