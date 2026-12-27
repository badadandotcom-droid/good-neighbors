import type { BlogPost } from "@/lib/blog/types";
import { HOW_TO_GET_RID_OF_A_WASP_NEST } from "@/lib/blog/posts/how-to-get-rid-of-a-wasp-nest";

/** Every live post, newest first. Adding a post here puts it on /blog, in the sitemap and builds its page. */
export const BLOG_POSTS: readonly BlogPost[] = [HOW_TO_GET_RID_OF_A_WASP_NEST];

export function findPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
