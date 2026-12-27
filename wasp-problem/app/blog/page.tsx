import type { Metadata } from "next";
import Link from "next/link";
import { FinalCta } from "@/components/FinalCta";
import { SiteFooter } from "@/components/SiteFooter";
import { BLOG_POSTS } from "@/lib/blog";
import { BLOG, postHref } from "@/lib/blog/types";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = pageMetadata({
  href: BLOG.href,
  title: BLOG.metaTitle,
  description: BLOG.metaDescription,
});

export default function Page() {
  return (
    <>
      <section className="bg-white px-5 pt-9 pb-12 sm:pt-16 sm:pb-20">
        <div className="mx-auto max-w-2xl">
          <h1 className="text-4xl leading-[1.05] uppercase sm:text-5xl">{BLOG.h1}</h1>
          <p className="mt-3 text-base text-muted sm:text-lg">
            Plain answers about wasp, hornet and yellow jacket nests around the home, from Wasp Problem in Toronto
            &amp; the GTA.
          </p>
          <ul className="mt-8 flex flex-col gap-4">
            {BLOG_POSTS.map((post) => (
              <li key={post.slug} className="card px-5 py-5 sm:px-6">
                <h2 className="text-xl leading-snug sm:text-2xl">
                  <Link
                    href={postHref(post)}
                    prefetch={false}
                    className="underline decoration-yellow-deep decoration-2 underline-offset-4"
                  >
                    {post.h1}
                  </Link>
                </h2>
                <p className="mt-2 text-base leading-relaxed">{post.summary}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <FinalCta ctaLocation="blog-final" />
      <SiteFooter />
    </>
  );
}
