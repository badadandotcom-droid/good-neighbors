import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogPostPage } from "@/components/BlogPostPage";
import { BLOG_POSTS, findPost } from "@/lib/blog";
import { postHref } from "@/lib/blog/types";
import { pageMetadata } from "@/lib/page-metadata";

/** Only the posts listed in lib/blog/index.ts exist; any other address is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = findPost(slug);
  if (!post) return {};
  return pageMetadata({ href: postHref(post), title: post.metaTitle, description: post.metaDescription });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = findPost(slug);
  if (!post) notFound();
  return <BlogPostPage post={post} />;
}
