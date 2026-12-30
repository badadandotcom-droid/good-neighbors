import type { BlogPost } from "@/lib/blog/types";
import { BASE_FAQS, homepageFaq } from "@/lib/content";
import { COST_PAGE } from "@/lib/cost-page";
import { NEST_TYPE_EXPLANATION, PLUS_HST, priceOf } from "@/lib/pricing";
import { PHONE_TOLLFREE } from "@/lib/site";

/**
 * Post 4 (customer post). Owns: the hornet nest, meaning the grey paper ball hanging in a tree, a hedge or under an eave.
 * Do it yourself or call, store spray and the price list belong to post 1; nests inside a wall belong to post 2;
 * nests in the ground belong to post 3. The yearly cycle and the queen will belong to a later post: here, two sentences only.
 * Hornets take the wasp prices (owner, Nov 6 2026: "Bees, hornets, wasps, it's all the same prices.").
 * Search phrases (Keyword Planner, Ontario, Dec 2026): hornet nest 1,600, bald faced hornet nest 480,
 * how to get rid of hornets nest 320, hornet nest removal 210.
 * Sources for the facts are listed in the project doc chats/gnw-blog-17-log-b-wasp-post-4.md.
 */
const VISIBLE = priceOf("visible-nest");
const LADDER = priceOf("ladder-fee");
const POST_1 = "/blog/how-to-get-rid-of-a-wasp-nest";
const POST_2 = "/blog/wasp-nest-in-wall-or-soffit";
const POST_3 = "/blog/wasps-in-the-ground";

/** The site's approved "still seeing activity" answer, word for word. */
function stillSeeingActivity(): string {
  const item = BASE_FAQS.find((f) => f.q === "What if I still see activity?");
  if (!item) throw new Error('BASE_FAQS has no question "What if I still see activity?"');
  return item.a;
}

export const HORNET_NEST: BlogPost = {
  slug: "hornet-nest",
  h1: "Hornet Nest: What to Do",
  metaTitle: "Hornet Nest: What to Do and How to Get Rid of It",
  metaDescription:
    "Found a hornet nest in a tree, hedge or under the eaves in Toronto or the GTA? How to tell a bald-faced hornet nest, when to leave it and how to get rid of it.",
  datePublished: "2026-12-28",
  dateModified: "2026-12-30",
  summary:
    "A grey paper ball in a tree, a hedge or under the eaves is a hornet nest. How to tell what built it, when it can stay, what never to do and how it is removed.",

  intro: [
    "A grey paper ball hanging in a tree, in a hedge or under the eaves is a hornet nest. Around Toronto it almost always belongs to bald-faced hornets.",
    "What to do depends on two things: how close the nest is to where people walk, and the time of year.",
  ],

  sections: [
    {
      title: "How to Tell It Is a Hornet Nest",
      blocks: [
        "Look from well back. Binoculars or the zoom on your phone help.",
        {
          list: [
            "The nest is a closed ball or teardrop of grey, papery layers, with one opening near the bottom.",
            "It hangs in the open: from a branch, inside a hedge or shrub, or under an eave, a soffit or a shed roof.",
            "The insects are black with white markings and a white face. Those are bald-faced hornets, which are common all over Ontario.",
          ],
        },
        "A few other things get called a hornet nest:",
        {
          list: [
            "An open comb shaped like a small umbrella, with the cells showing underneath, belongs to paper wasps.",
            "Large brown and yellow hornets coming out of a hollow tree or a gap in a wall are European hornets, which live in parts of Ontario.",
            "Wasps going in and out of a wall or a soffit, with no nest in sight, have a hidden nest.",
          ],
        },
        { link: { lead: "For a nest you never see, read", text: "a wasp nest in the wall or soffit", href: POST_2 } },
      ],
    },
    {
      title: "How a Hornet Nest Grows",
      blocks: [
        "One queen starts the nest in spring. For the first weeks it is about the size of a tennis ball. Then the workers take over the building, and the nest grows all summer.",
        "By late summer it can be bigger than a basketball. Many nests are only noticed then, or in the fall when the leaves come down and a grey ball is suddenly hanging in the tree.",
      ],
    },
    {
      title: "How Dangerous Are Bald-Faced Hornets?",
      blocks: [
        "Away from the nest, bald-faced hornets leave people alone. Close to it, they are among the most aggressive wasps in Ontario.",
        {
          list: [
            "They defend the nest in numbers, and each one can sting again and again.",
            "The sting is painful.",
            "They will chase. Getting a few steps away is often not enough.",
          ],
        },
        "If they come at you, leave fast and get indoors. Anyone who has trouble breathing or swelling of the face or throat after a sting needs 911 right away.",
      ],
    },
    {
      title: "When to Leave a Hornet Nest Alone",
      blocks: [
        "Bald-faced hornets mostly ignore people until something disturbs the nest. A nest high in a tree at the back of the yard, well away from doors, paths and play areas, can often be left for the season.",
        "Have it removed when it is:",
        {
          list: [
            "Beside a door, a walkway, a driveway, a deck or a play area.",
            "In a hedge or shrub that gets trimmed, or over a lawn that gets mowed.",
            "Low enough that someone could bump the branch it hangs from.",
            "At a home where someone is allergic to stings.",
          ],
        },
      ],
    },
    {
      title: "What Not to Do With a Hornet Nest",
      blocks: [
        {
          list: [
            "Leave it hanging. Knocking it down with a pole, a ball or a hose brings the whole colony out, and hornets can sting more than once.",
            "Keep fire away from it. A burning paper nest in a tree or under a roof edge is a fire, and the hornets come out first.",
            "Hold off trimming the hedge or the branch. Shaking the nest is what sets them off.",
            "Stay off the ladder. A nest above your reach is not a do-it-yourself job.",
          ],
        },
        { link: { lead: "For the small nests a homeowner can spray, and how to do it, see", text: "how to get rid of a wasp nest", href: POST_1 } },
      ],
    },
    {
      title: "How We Get Rid of a Hornet Nest",
      blocks: [
        "We treat the nest itself, where the colony is. Nothing is sprayed across your yard or garden.",
        homepageFaq("Do you take the nest away?").a,
        homepageFaq("How quickly will the wasps be gone?").a,
        "Bald-faced hornets are stubborn, more than most wasps. The ones that were out flying when the nest was treated keep coming back to the spot and trying again.",
        "Sometimes they rebuild in the same spot. If that happens within 90 days, it is covered by our guarantee: we come back and deal with it at no additional charge.",
        stillSeeingActivity(),
        `Hornets are priced the same as wasps. A visible nest is $${VISIBLE} ${PLUS_HST}. ${NEST_TYPE_EXPLANATION.visible} When the nest is 10 to 25 ft up, the ladder fee of $${LADDER} ${PLUS_HST} is added. Over 25 ft is quoted separately. We confirm your total price on the phone before starting work.`,
        { guarantee: true },
        { link: { lead: "See common jobs added up on our", text: "wasp nest removal cost page", href: COST_PAGE.href } },
        `Call ${PHONE_TOLLFREE.display} and tell us where the nest is and roughly how high up it is.`,
      ],
    },
    {
      title: "A Hornet Nest in Winter",
      blocks: [
        "A hornet nest found in winter is empty. The colony dies with the hard frosts, and the nest is never used again.",
        "If you can reach it from the ground, you can take an old nest down yourself on a cold day. Leaving it up does no harm either. Wind and weather take it apart.",
      ],
    },
  ],

  faqTitle: "Hornet Nest Questions",
  faqs: [
    {
      q: "How do I get rid of a hornet nest?",
      a: `Keep clear of it and have it treated and taken down. A visible nest is $${VISIBLE} ${PLUS_HST}, and we confirm your total price before starting work.`,
    },
    {
      q: "Do hornets come back to the same nest every year?",
      a: "No. An old nest is not used again. A new queen may still build a new nest nearby the next spring.",
    },
    {
      q: "Is a bald-faced hornet really a hornet?",
      a: "Not strictly. It is a large black and white member of the yellow jacket family that builds its nest out in the open. Everyone calls it a hornet, and so do we.",
    },
    {
      q: "Are bald-faced hornets aggressive?",
      a: "Near their nest, yes. They defend it in numbers, they can sting more than once and they will chase. Away from the nest they mostly leave people alone.",
    },
    {
      q: "How big does a hornet nest get?",
      a: "It starts about the size of a tennis ball in spring and can be bigger than a basketball by late summer.",
    },
    {
      q: "The hornets are going into a hole in the ground. Is that a hornet nest?",
      a: "Those are most likely yellow jackets. Read our page on wasps in the ground.",
    },
  ],

  related: [
    { href: POST_1, text: "How to get rid of a wasp nest" },
    { href: POST_3, text: "Wasps in the ground: a nest in the lawn" },
    { href: POST_2, text: "A wasp nest in the wall or soffit" },
    { href: COST_PAGE.href, text: "Wasp nest removal cost" },
  ],
};
