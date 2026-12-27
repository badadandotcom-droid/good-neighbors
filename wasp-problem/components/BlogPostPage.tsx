import Link from "next/link";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FinalCta } from "@/components/FinalCta";
import { PhoneLink } from "@/components/PhoneLink";
import { SiteFooter } from "@/components/SiteFooter";
import { TollFreeNumber } from "@/components/TollFreeNumber";
import { BLOG, postHref, type BlogBlock, type BlogPost } from "@/lib/blog/types";
import { PLUS_HST, PRICING, SENIORS_DISCOUNT } from "@/lib/pricing";
import { BRAND, GUARANTEE } from "@/lib/site";

const TEXT_LINK = "font-semibold text-ink underline decoration-yellow-deep decoration-2 underline-offset-4";

/** "2026-12-26" → "December 26, 2026", without a Date object (no timezone shift at build time). */
function longDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  return `${months[m - 1]} ${d}, ${y}`;
}

function blogPostingJsonLd(post: BlogPost) {
  const url = new URL(postHref(post), BRAND.url).toString();
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.h1,
    description: post.metaDescription,
    datePublished: post.datePublished,
    dateModified: post.dateModified ?? post.datePublished,
    mainEntityOfPage: url,
    url,
    author: { "@type": "Organization", name: BRAND.name, url: BRAND.url },
    publisher: { "@type": "Organization", name: BRAND.name, url: BRAND.url },
  };
}

function Block({ block }: { block: BlogBlock }) {
  if (typeof block === "string") return <p>{block}</p>;
  if ("list" in block) {
    return (
      <ul className="flex flex-col gap-3">
        {block.list.map((item) => (
          <li key={item} className="flex items-start gap-3">
            <span aria-hidden="true" className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-yellow-deep" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    );
  }
  if ("steps" in block) {
    return (
      <ol className="flex flex-col gap-3">
        {block.steps.map((step, i) => (
          <li key={step} className="card flex items-start gap-4 px-5 py-4">
            <span
              aria-hidden="true"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-yellow font-display font-black text-black"
            >
              {i + 1}
            </span>
            <span>{step}</span>
          </li>
        ))}
      </ol>
    );
  }
  if ("link" in block) {
    return (
      <p>
        {block.link.lead}{" "}
        <Link href={block.link.href} prefetch={false} className={TEXT_LINK}>
          {block.link.text}
        </Link>
        .
      </p>
    );
  }
  if ("prices" in block) {
    return (
      <div>
        <dl className="card divide-y divide-line overflow-hidden shadow-card-lg">
          {PRICING.map((item) => (
            <div key={item.id} className="flex items-baseline justify-between gap-4 px-5 py-4">
              <dt className="text-base font-semibold">
                {item.label}
                {item.note?.map((line) => (
                  <span key={line} className="mt-1 block text-xs leading-snug font-medium text-muted italic">
                    {line}
                  </span>
                ))}
              </dt>
              <dd className="shrink-0 font-display text-xl font-extrabold tracking-tight whitespace-nowrap">
                ${item.amount}
                <span className="ml-1.5 font-sans text-xs font-semibold tracking-normal text-muted">{PLUS_HST}</span>
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-3 text-sm text-muted">{SENIORS_DISCOUNT}</p>
      </div>
    );
  }
  return (
    <p className="border-l-4 border-yellow pl-4 font-semibold">
      {GUARANTEE.name}: {GUARANTEE.summary}
    </p>
  );
}

/**
 * One blog post. A reading page, not an ad landing page: the H1, the answer, then a Call button
 * after the "when to call" material and again at the end. No ad points here.
 */
export function BlogPostPage({ post }: { post: BlogPost }) {
  const ctaId = `blog-${post.slug}`;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingJsonLd(post)) }} />

      <article>
        <header className="bg-white px-5 pt-9 pb-10 sm:pt-16 sm:pb-14">
          <div className="mx-auto max-w-2xl">
            <p className="text-xs font-bold tracking-[0.14em] text-muted uppercase">
              <Link href={BLOG.href} prefetch={false} className="inline-flex min-h-11 items-center underline decoration-yellow decoration-2 underline-offset-4">
                {BLOG.h1}
              </Link>
            </p>
            <h1 className="mt-1 text-4xl leading-[1.05] uppercase sm:text-5xl">{post.h1}</h1>
            <p className="mt-3 text-sm text-muted">
              <time dateTime={post.datePublished}>{longDate(post.datePublished)}</time> &middot; Toronto &amp; the GTA
            </p>
            <div className="mt-6 flex flex-col gap-4 text-base leading-relaxed sm:text-lg">
              {post.intro.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </header>

        {post.sections.map((section, i) => (
          <section key={section.title} className={`px-5 py-12 sm:py-16 ${i % 2 === 0 ? "bg-surface" : "bg-white"}`}>
            <div className="mx-auto max-w-2xl">
              <h2 className="text-2xl leading-tight sm:text-3xl">{section.title}</h2>
              <div className="mt-5 flex flex-col gap-4 text-base leading-relaxed sm:text-lg">
                {section.blocks.map((block, j) => (
                  <Block key={j} block={block} />
                ))}
              </div>
              {i === 2 && (
                <div className="mt-7">
                  <PhoneLink location={`${ctaId}-mid`} className="btn btn-primary min-h-14 px-7 py-4 text-xl">
                    Call <TollFreeNumber />
                  </PhoneLink>
                </div>
              )}
            </div>
          </section>
        ))}
      </article>

      <FaqAccordion items={post.faqs} background="white" title={post.faqTitle} />

      <section className="bg-surface px-5 py-12 sm:py-16">
        <div className="mx-auto max-w-2xl">
          <h2 className="text-2xl leading-tight sm:text-3xl">More From Wasp Problem</h2>
          <ul className="mt-5 flex flex-col gap-1 text-base sm:text-lg">
            {post.related.map((item) => (
              <li key={item.href}>
                <Link href={item.href} prefetch={false} className={`inline-flex min-h-11 items-center ${TEXT_LINK}`}>
                  {item.text}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/" prefetch={false} className={`inline-flex min-h-11 items-center ${TEXT_LINK}`}>
                Wasp nest removal in Toronto &amp; the GTA
              </Link>
            </li>
          </ul>
        </div>
      </section>

      <FinalCta ctaLocation={`${ctaId}-final`} />
      <SiteFooter />
    </>
  );
}
