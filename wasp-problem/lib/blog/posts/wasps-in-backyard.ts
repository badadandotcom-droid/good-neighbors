import type { BlogPost } from "@/lib/blog/types";
import { COST_PAGE } from "@/lib/cost-page";
import { PLUS_HST, priceOf } from "@/lib/pricing";
import { PHONE_TOLLFREE } from "@/lib/site";

/**
 * Post 6 (the owner's idea, Dec 28 2026: "why are there so many wasps in my backyard?").
 * Owns: what brings wasps to a yard, why late summer is the worst, and how to follow wasps back to a nest.
 * Do it yourself or call, store spray and the price list belong to post 1; each kind of nest belongs to posts 2 to 5;
 * the yearly cycle and keeping wasps from building will belong to later posts (one sentence each here at most).
 * Yard spraying is a separate service the owner plans for 2027: nothing here offers it or says it does not work.
 * Search phrases (Keyword Planner, Ontario, pulled Dec 30 2026): how to get rid of wasps in backyard 170,
 * what attracts wasps 90, why are there so many wasps this year 70, how to find a wasp nest 70,
 * why are there so many wasps 40.
 * Sources for the facts are listed in the project doc chats/gnw-blog-18-log-b-wasp-post-6.md.
 */
const VISIBLE = priceOf("visible-nest");
const HIDDEN = priceOf("hidden-nest");
const POST_1 = "/blog/how-to-get-rid-of-a-wasp-nest";
const POST_2 = "/blog/wasp-nest-in-wall-or-soffit";
const POST_3 = "/blog/wasps-in-the-ground";
const POST_4 = "/blog/hornet-nest";
const POST_5 = "/blog/wasp-nest-under-deck";

export const WASPS_IN_BACKYARD: BlogPost = {
  slug: "wasps-in-backyard",
  h1: "Why Are There So Many Wasps in My Backyard?",
  metaTitle: "Why Are There So Many Wasps in My Backyard?",
  metaDescription:
    "So many wasps in the backyard in Toronto or the GTA? What attracts wasps, how to tell visitors from a nest, how to find the nest and how to get rid of them.",
  datePublished: "2026-12-30",
  summary:
    "A yard full of wasps means one of two things: food they like, or a nest. How to tell which one you have, how to follow wasps back to the nest, and what to do about each.",

  intro: [
    "A backyard full of wasps means one of two things. Either something in the yard is feeding them, or there is a nest on the property.",
    "The way they fly tells you which. Wasps that wander from the table to the garbage bin to the flowers are eating. Wasps that keep going in and out of one spot live there.",
  ],

  sections: [
    {
      title: "What Attracts Wasps to a Backyard",
      blocks: [
        "Wasps go where the food is. Look for these first:",
        {
          list: [
            "Garbage, green bins and recycling, most of all with a lid that does not close or pop cans that were never rinsed.",
            "Fruit on the ground under an apple, pear, plum or cherry tree.",
            "Sweet drinks, and meat on the table or the barbecue.",
            "Pet food left outside.",
            "Sticky leaves. Aphids and scale insects on trees and shrubs leave a sugary film called honeydew, and wasps come to lick it up. If one tree is humming with wasps and there is no nest in it, touch a leaf lower down, away from the wasps.",
          ],
        },
        "Bare, weathered wood brings them too. They scrape it for the paper in their nests.",
      ],
    },
    {
      title: "Why There Are So Many Wasps in Late Summer",
      blocks: [
        "Every nest starts with one queen in spring and adds workers all summer. By late August it holds more wasps than at any other time of the year.",
        "Their taste changes too. Early in the summer the workers hunt insects to feed the young. Late in the season there are fewer young to feed and fewer flowers around, so the workers go after sugar, and your patio has plenty of it.",
        "Some years are worse than others. A warm, dry spring helps more queens get a nest going, and that shows up as more wasps in August.",
      ],
    },
    {
      title: "How to Find a Wasp Nest in the Backyard",
      blocks: [
        "Pick a warm, dry afternoon and stand well back.",
        {
          steps: [
            "Choose one wasp that is leaving the food and watch which way it goes. A wasp heading home flies in a fairly straight line.",
            "Do the same with a few more. If they all leave in the same direction, look along that line.",
            "Check the usual places from a distance: the lawn and garden beds, the deck, the shed, the hedge, the trees, the eaves and the walls of the house.",
            "Look for traffic. One spot with wasps coming and going every few seconds is the nest, or the way in to it.",
          ],
        },
        "If the line goes over the fence, the nest is likely on another property. Wasps travel a fair way for food. A friendly word with the neighbour helps, because they may not know it is there.",
        "Once you find the spot, stay back from it. What to do next depends on where it is:",
        { link: { lead: "A hole in the lawn or garden:", text: "wasps in the ground", href: POST_3 } },
        { link: { lead: "Under the boards or the steps:", text: "a wasp nest under the deck", href: POST_5 } },
        { link: { lead: "A grey paper ball in a tree or hedge:", text: "hornet nest: what to do", href: POST_4 } },
        { link: { lead: "A gap in the brick, siding or roofline:", text: "a wasp nest in the wall or soffit", href: POST_2 } },
      ],
    },
    {
      title: "How to Get Rid of Wasps in the Backyard",
      blocks: [
        "If they are only visiting, take away the food:",
        {
          steps: [
            "Close the bins tightly, rinse the recycling and move both as far from where you sit as you can.",
            "Pick up fallen fruit every day or two.",
            "Cover food and drinks outside, and clear the table as soon as you finish.",
            "Bring pet food in.",
            "For sticky leaves, a strong spray from the hose knocks aphids off. Do it early in the morning, before the wasps are up, and only once you are sure there is no nest in the tree.",
          ],
        },
        "Give it a few days. With nothing to eat, most of them move on.",
        "If there is a nest, cleaning up helps at the table but the wasps stay. The nest has to be treated, or left alone until the hard frosts if it is far from where people go.",
        { link: { lead: "To decide between doing it yourself and calling, see", text: "how to get rid of a wasp nest", href: POST_1 } },
      ],
    },
    {
      title: "When to Call About Wasps in the Backyard",
      blocks: [
        "Call when you have found the spot they are using, or when you see steady traffic near the house and are not sure where it leads.",
        `A visible nest is $${VISIBLE} and a hidden nest is $${HIDDEN}, ${PLUS_HST}. We confirm your total price on the phone before starting work.`,
        { guarantee: true },
        { link: { lead: "See common jobs added up on our", text: "wasp nest removal cost page", href: COST_PAGE.href } },
        `Call ${PHONE_TOLLFREE.display} and tell us where the wasps are flying to and from.`,
      ],
    },
  ],

  faqTitle: "Backyard Wasp Questions",
  faqs: [
    {
      q: "Why are there so many wasps but no nest?",
      a: "They are most likely there to eat. Garbage, fallen fruit, sweet drinks and sticky leaves all draw wasps from nests on other properties. Take the food away and watch which way they leave.",
    },
    {
      q: "Why are there so many wasps this year?",
      a: "Late summer is the peak every year. A warm, dry spring makes it worse, because more queens get a nest started.",
    },
    {
      q: "Do a lot of wasps mean there is a nest nearby?",
      a: "There is a nest somewhere, but it may not be in your yard. Wasps going in and out of one spot are the sign that it is yours.",
    },
    {
      q: "When do backyard wasps go away?",
      a: "After the hard frosts in late fall. Until then, the fewer meals they find in your yard, the fewer you will see.",
    },
  ],

  related: [
    { href: POST_3, text: "Wasps in the ground: a nest in the lawn" },
    { href: POST_5, text: "A wasp nest under the deck" },
    { href: POST_1, text: "How to get rid of a wasp nest" },
    { href: COST_PAGE.href, text: "Wasp nest removal cost" },
  ],
};
