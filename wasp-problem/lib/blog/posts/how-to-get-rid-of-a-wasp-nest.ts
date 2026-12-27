import type { BlogPost } from "@/lib/blog/types";
import { homepageFaq } from "@/lib/content";
import { COST_PAGE } from "@/lib/cost-page";
import { priceOf } from "@/lib/pricing";
import { PHONE_TOLLFREE } from "@/lib/site";

/**
 * Post 1 (customer post). Owns: do it yourself or call, store spray, and the prices.
 * Search phrases (Keyword Planner, Ontario, Dec 2026): how to get rid of a wasp nest 880,
 * how to safely remove a wasp nest 70, best way to get rid of a wasp nest 50.
 * Sources for the facts are listed in the project doc chats/gnw-blog-13-log-a-wasp-post-1.md.
 */
const VISIBLE = priceOf("visible-nest");
const HIDDEN = priceOf("hidden-nest");

export const HOW_TO_GET_RID_OF_A_WASP_NEST: BlogPost = {
  slug: "how-to-get-rid-of-a-wasp-nest",
  h1: "How to Get Rid of a Wasp Nest",
  metaTitle: "How to Get Rid of a Wasp Nest: Do It Yourself or Call?",
  metaDescription:
    "How to get rid of a wasp nest at home in Toronto and the GTA: the nests you can handle yourself, the ones to leave to a professional, and what it costs.",
  datePublished: "2026-12-26",
  summary:
    "Some nests are a quick job with a can of spray. Others go badly when a homeowner tries. How to tell which one you have, and what it costs to have it done.",

  intro: [
    "Some wasp nests are a quick job with a can from the hardware store. Others go badly when a homeowner tries. Which one you have comes down to three things: where the nest is, how big it is and how high up.",
    "This page helps you tell the difference, and says plainly when a call to us is worth the money.",
  ],

  sections: [
    {
      title: "First, Find Out What Kind of Wasp Nest It Is",
      blocks: [
        "Watch from a safe distance for a minute in the daytime. A steady line of wasps to one spot shows you where the nest is. It will be one of three kinds.",
        {
          list: [
            "A nest in plain view: a grey paper ball or an open comb under an eave, a railing, a shed roof or a branch.",
            "A hidden nest: wasps going in and out of one spot in a wall, a soffit, a vent or a door frame. The nest is inside.",
            "A nest in the ground: wasps going in and out of a hole in the lawn, a garden bed or under a step.",
          ],
        },
      ],
    },
    {
      title: "When You Can Get Rid of a Wasp Nest Yourself",
      blocks: [
        "A small nest in plain view that you can reach from the ground is the one case where doing it yourself is reasonable. All four of these should be true:",
        {
          list: [
            "The whole nest is in plain view.",
            "You can reach it with both feet on the ground, with no ladder.",
            "It is still small, which usually means early in the season.",
            "Nobody in the house is allergic to stings.",
          ],
        },
        "If that is your nest, this is how it is done:",
        {
          steps: [
            "Buy a wasp spray made for nests. In Canada the label carries a PCP number, which means Health Canada has approved the product.",
            "Read the label and follow it. It tells you how far back to stand and how much to use.",
            "Spray after dark, when the wasps are in the nest and less active.",
            "Stand to the side of the nest, never right under it.",
            "Wait until nothing is moving before you take the nest down.",
          ],
        },
      ],
    },
    {
      title: "When to Call for Wasp Nest Removal",
      blocks: [
        "Call when any one of these is true:",
        {
          list: [
            "The wasps are going into a wall, a soffit, a vent or a door frame. Store spray rarely reaches a nest that sits back from the opening, and it can push the wasps deeper into the wall or into the house.",
            "The nest is in the ground. The nest sits back from the hole, so spray at the entrance seldom reaches it.",
            "It is higher than you can reach from the ground. A ladder and angry wasps are a bad mix.",
            "It is large, or it is late summer, when nests are at their biggest.",
            "Someone at home is allergic to stings.",
            "It is beside a door, a deck or a place where children play.",
          ],
        },
        `Call ${PHONE_TOLLFREE.display} and tell us where you see the wasps and roughly how high up. We go over the problem, what it will cost and when we can get there.`,
      ],
    },
    {
      title: "What Not to Do With a Wasp Nest",
      blocks: [
        {
          list: [
            "Leave the hole open. Wasps shut inside a wall look for another way out, and that way can be into the house.",
            "Keep gasoline and fire away from it.",
            "Leave a live nest where it hangs. Knocking it down with a broom or a stick puts you right beside it when the wasps come out.",
            "Spraying the opening of a wall nest from outside is not a fix. The wasps you see are a small part of the colony.",
          ],
        },
      ],
    },
    {
      title: "What Wasp Nest Removal Costs",
      blocks: [
        "Our residential prices are the same in every city we serve.",
        { prices: true },
        "We confirm your total price on the phone before starting work.",
        { guarantee: true },
        { link: { lead: "See common jobs added up on our", text: "wasp nest removal cost page", href: COST_PAGE.href } },
      ],
    },
    {
      title: "Can You Leave a Wasp Nest Alone?",
      blocks: [
        "Sometimes. A nest well away from doors, decks and play areas can be left where it is. The colony dies off when the cold weather comes, and wasps do not move back into an old nest the next year.",
        "A nest close to where people walk is different. It keeps growing through the summer, so it is easier to deal with early than in August.",
      ],
    },
  ],

  faqTitle: "Wasp Nest Questions",
  faqs: [
    {
      q: "What is the best time of day to spray a wasp nest?",
      a: "After dark. The wasps are in the nest and less active then. Follow the directions on the product label.",
    },
    {
      q: "How much does it cost to get rid of a wasp nest?",
      a: `A visible nest is $${VISIBLE} plus HST and a hidden nest is $${HIDDEN} plus HST. We confirm your total price before starting work.`,
    },
    {
      q: "Will wasps come back to the same nest next year?",
      a: "No. An old nest is not used again. A new nest can still be built nearby the next spring.",
    },
    homepageFaq("Do you take the nest away?"),
  ],

  related: [
    { href: COST_PAGE.href, text: "Wasp nest removal cost" },
    { href: "/yellow-jacket-removal", text: "Yellow jacket removal" },
    { href: "/bee-removal", text: "Not sure if they are wasps or bees? Bee removal" },
  ],
};
