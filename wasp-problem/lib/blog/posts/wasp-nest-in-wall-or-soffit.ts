import type { BlogPost } from "@/lib/blog/types";
import { homepageFaq } from "@/lib/content";
import { COST_PAGE } from "@/lib/cost-page";
import { PLUS_HST, priceOf } from "@/lib/pricing";
import { PHONE_TOLLFREE } from "@/lib/site";

/**
 * Post 2 (customer post). Owns: hidden nests, meaning a nest inside a wall, a soffit, a ceiling or an attic.
 * Do it yourself or call, store spray and the price list belong to post 1; this post links to it.
 * Search phrases (Keyword Planner, Ontario, Dec 2026): wasp nest in wall 70, wasp nest in soffit 50,
 * how to get rid of wasp nest in wall 50, yellow jacket nest in wall 30, wasps in attic 20.
 * Sources for the facts are listed in the project doc chats/gnw-blog-14-log-a-wasp-post-2.md.
 */
const HIDDEN = priceOf("hidden-nest");
const LADDER = priceOf("ladder-fee");
const POST_1 = "/blog/how-to-get-rid-of-a-wasp-nest";

export const WASP_NEST_IN_WALL_OR_SOFFIT: BlogPost = {
  slug: "wasp-nest-in-wall-or-soffit",
  h1: "A Wasp Nest in the Wall or Soffit: What to Do",
  metaTitle: "Wasp Nest in the Wall or Soffit: What to Do",
  metaDescription:
    "Wasps going into a wall, soffit or attic in Toronto and the GTA? How to tell there is a nest inside, what not to do, and how a hidden wasp nest is treated.",
  datePublished: "2026-12-27",
  summary:
    "Wasps going in and out of one spot on the house means the nest is inside. The signs to look for, the one thing never to do, and how a hidden nest is treated.",

  intro: [
    "Wasps flying in and out of one spot on the house, with no nest in sight, means the nest is inside: in the wall, the soffit, the ceiling or the attic. We call that a hidden nest.",
    "A hidden nest is handled differently from one hanging in plain view. The first rule is simple: leave the hole open.",
  ],

  sections: [
    {
      title: "Signs of a Wasp Nest in the Wall or Soffit",
      blocks: [
        "You rarely see the nest itself. These are the signs:",
        {
          list: [
            "A steady line of wasps to one small opening: a gap in the soffit, a crack in the brick or siding, or the edge of a vent or window frame.",
            "A buzzing, scratching or crackling sound from inside a wall or ceiling.",
            "Wasps turning up inside the house, often near a light fixture or a window.",
            "A soft or damp-looking patch on a wall or ceiling. Leave it alone. A nest can be right behind it, with very little wall left in between.",
          ],
        },
        "One sign is enough to treat it as a hidden nest.",
      ],
    },
    {
      title: "Why Wasps Nest in Walls and Soffits",
      blocks: [
        "The wasps that nest inside buildings are usually yellow jackets. In spring a single queen finds a small gap and starts a nest in the empty space behind it. It is dry, sheltered and out of sight.",
        "The nest grows all summer. By August it can fill the space between the studs and hold a large colony, even though all you see from outside is a hole the width of a pencil or smaller.",
      ],
    },
    {
      title: "What Not to Do With a Wasp Nest in the Wall",
      blocks: [
        {
          list: [
            "Leave the hole open. No caulk, no spray foam, no tape. Wasps that are shut in look for another way out, and they can chew through drywall to get it. That puts them in your house.",
            "Leave the wall closed. Cutting or poking into it opens the nest into the room.",
            "Skip the store spray on the opening. It seldom reaches a nest that sits back inside the wall.",
          ],
        },
        { link: { lead: "For the nests a homeowner can handle, and how to do it, see", text: "how to get rid of a wasp nest", href: POST_1 } },
        "If wasps are already coming into a room, close the door to that room and keep children and pets out until the nest is treated.",
      ],
    },
    {
      title: "How We Treat a Wasp Nest in a Wall or Soffit",
      blocks: [
        homepageFaq("Can you help if I don't see the nest?").a,
        "The treatment is targeted. A small amount of product goes directly into the nest entrance or the wall, soffit or roof space where the colony is. Nothing is sprayed across your home or yard.",
        homepageFaq("How quickly will the wasps be gone?").a,
        `When the opening is 10 to 25 ft up, as many second-storey soffits are, the ladder fee of $${LADDER} ${PLUS_HST} is added. We confirm your total price on the phone before starting work.`,
        { guarantee: true },
        { link: { lead: "See common jobs added up on our", text: "wasp nest removal cost page", href: COST_PAGE.href } },
        `Call ${PHONE_TOLLFREE.display} and tell us where the wasps are going in and roughly how high up it is.`,
      ],
    },
    {
      title: "What Happens to the Nest Inside the Wall",
      blocks: [
        "A hidden nest inside a wall or soffit is usually treated in place and left where it is. Taking it out means opening up the wall. We do that too, at a separately quoted cost.",
        "Once the wasps have stopped coming and going, the opening can be sealed so a new queen does not use the same gap next spring. Seal it only after all activity has stopped.",
      ],
    },
  ],

  faqTitle: "Wasp Nest in the Wall: Questions",
  faqs: [
    {
      q: "How do I get rid of a wasp nest in the wall?",
      a: `Leave the hole open and have the nest treated through its entrance. A hidden nest is $${HIDDEN} ${PLUS_HST}. We confirm your total price before starting work.`,
    },
    {
      q: "Should I seal the hole where wasps are going into my house?",
      a: "Not while the nest is active. Wasps that are shut inside a wall look for another way out and can chew through drywall into the house. Seal the opening after the nest has been treated and all activity has stopped.",
    },
    {
      q: "Why are wasps getting into my house?",
      a: "When a nest is in a wall or ceiling, wasps can find small gaps into the room, often around a light fixture or a window frame. A few wasps indoors each day, with the windows shut, is a common sign of a hidden nest.",
    },
    {
      q: "Is a wasp nest in the soffit a hidden nest?",
      a: "Yes, when the wasps are going in through a gap and the nest is out of sight. A nest hanging under the soffit in plain view is a visible nest.",
    },
  ],

  related: [
    { href: POST_1, text: "How to get rid of a wasp nest" },
    { href: COST_PAGE.href, text: "Wasp nest removal cost" },
    { href: "/yellow-jacket-removal", text: "Yellow jacket removal" },
  ],
};
