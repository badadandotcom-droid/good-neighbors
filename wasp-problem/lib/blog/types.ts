/**
 * The blog. Each post is one file in lib/blog/posts/ and is listed in lib/blog/index.ts.
 * Rules (owner, Dec 26 2026): customer posts first; each fact lives in ONE post, and later posts
 * link to it instead of repeating it; no ad ever lands on a post; a post never repeats a city page
 * or the cost page. Prices come from lib/pricing.ts through the `prices` block, never typed in.
 * Site copy rules in AGENTS.md apply (no "licensed", "certified", "warranty" or "can't";
 * 1-800-800-WASP takes calls only).
 */
export type BlogBlock =
  | string
  | { list: readonly string[] }
  | { steps: readonly string[] }
  | { link: { lead: string; text: string; href: string } }
  /** The price list from lib/pricing.ts, each line "plus HST". */
  | { prices: true }
  /** The guarantee sentence, word for word from lib/site.ts. */
  | { guarantee: true };

export type BlogPost = {
  slug: string;
  h1: string;
  /** Bare: the layout template adds " | Wasp Problem". */
  metaTitle: string;
  metaDescription: string;
  /** YYYY-MM-DD, the Toronto day it went live. */
  datePublished: string;
  dateModified?: string;
  /** One or two sentences for the blog list. */
  summary: string;
  intro: readonly string[];
  sections: readonly { title: string; blocks: readonly BlogBlock[] }[];
  faqTitle: string;
  faqs: readonly { q: string; a: string }[];
  related: readonly { href: string; text: string }[];
};

export const BLOG = {
  href: "/blog",
  h1: "Wasp Nest Advice",
  metaTitle: "Wasp Nest Advice for Toronto & GTA Homeowners",
  metaDescription:
    "Plain answers about wasp, hornet and yellow jacket nests around the home in Toronto and the GTA: what to do yourself, what to leave alone and when to call.",
} as const;

export function postHref(post: Pick<BlogPost, "slug">): string {
  return `${BLOG.href}/${post.slug}`;
}
