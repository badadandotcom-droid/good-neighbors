import type { BlogPost } from "@/lib/blog/types";
import { HOW_TO_GET_RID_OF_A_WASP_NEST } from "@/lib/blog/posts/how-to-get-rid-of-a-wasp-nest";
import { HORNET_NEST } from "@/lib/blog/posts/hornet-nest";
import { WASPS_IN_BACKYARD } from "@/lib/blog/posts/wasps-in-backyard";
import { WASPS_IN_THE_GROUND } from "@/lib/blog/posts/wasps-in-the-ground";
import { WASP_NEST_UNDER_DECK } from "@/lib/blog/posts/wasp-nest-under-deck";
import { WASP_NEST_IN_WALL_OR_SOFFIT } from "@/lib/blog/posts/wasp-nest-in-wall-or-soffit";

/** Every live post, newest first. Adding a post here puts it on /blog, in the sitemap and builds its page. */
export const BLOG_POSTS: readonly BlogPost[] = [
  WASPS_IN_BACKYARD,
  WASP_NEST_UNDER_DECK,
  HORNET_NEST,
  WASPS_IN_THE_GROUND,
  WASP_NEST_IN_WALL_OR_SOFFIT,
  HOW_TO_GET_RID_OF_A_WASP_NEST,
];

export function findPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
