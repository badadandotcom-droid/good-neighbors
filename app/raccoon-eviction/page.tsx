import Link from "next/link";
import type { Metadata } from "next";
import { Container } from "@/components/shared/Container";
import { CTAButton } from "@/components/shared/CTAButton";
import { getPhone } from "@/lib/config/resolvers";
import { GUARANTEE } from "@/lib/config/site";
import { RACCOON_EVICTION, RACCOON_EVICTION_PATH } from "@/lib/data/raccoon-eviction";
import { pageMetadata } from "@/lib/seo";

/**
 * The page raccoonproblem.ca opens (owner, Dec 14 2026). Matches the yard
 * sign, then says plainly what the job is. Copy and rules in
 * lib/data/raccoon-eviction.ts. `noindex`, out of the sitemap, off the menus.
 */
export const metadata: Metadata = {
  ...pageMetadata({
    title: RACCOON_EVICTION.title,
    description: RACCOON_EVICTION.metaDescription,
    path: RACCOON_EVICTION_PATH,
  }),
  robots: { index: false, follow: true },
};

export default function RaccoonEvictionPage() {
  const phone = getPhone();
  const c = RACCOON_EVICTION;

  return (
    <>
      <section className="border-b border-stone-300 py-10 sm:py-20">
        <Container className="max-w-2xl">
          <p className="text-sm font-medium text-stone-500">{c.eyebrow}</p>
          <div className="mt-3 rounded-lg border-4 border-pine-600 bg-bone-50 px-5 py-6 text-center sm:px-10 sm:py-10">
            <h1 className="font-display text-4xl uppercase leading-[1.02] text-pine-600 sm:text-6xl">{c.h1}</h1>
            <div className="mt-4 space-y-1 font-display text-lg leading-snug text-charcoal sm:mt-6 sm:text-2xl">
              {c.notice.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
            <p className="mt-4 text-sm text-stone-500 sm:mt-6">
              <span className="block sm:inline">{c.servedBy[0]}</span>
              <span className="hidden sm:inline"> · </span>
              <span className="block sm:inline">{c.servedBy[1]}</span>
            </p>
          </div>
          <div className="mt-5 flex flex-col items-center gap-2 sm:mt-8">
            <CTAButton
              href={phone.href}
              size="lg"
              event="cta_call"
              eventMeta={{ location: "raccoon-eviction" }}
              className="w-full sm:w-auto"
            >
              Call {phone.display}
            </CTAButton>
            <Link href="/contact" className="text-sm font-medium text-stone-600 underline underline-offset-4 hover:text-charcoal">
              {c.requestLink}
            </Link>
          </div>
        </Container>
      </section>

      <section className="border-b border-stone-300 py-12 sm:py-16">
        <Container className="max-w-2xl">
          <h2 className="font-display text-2xl leading-tight text-charcoal sm:text-3xl">{c.jobHeading}</h2>
          <p className="mt-4 text-lg leading-relaxed text-stone-700">{c.jobIntro}</p>
          <ol className="mt-5 list-decimal space-y-3 pl-6 text-lg leading-relaxed text-stone-700 marker:font-semibold marker:text-pine-600">
            {c.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <p className="mt-6 font-display text-lg text-pine-700">{GUARANTEE.short}</p>
        </Container>
      </section>

      <section className="py-12 sm:py-16">
        <Container className="max-w-2xl text-center">
          <h2 className="font-display text-2xl leading-tight text-charcoal sm:text-3xl">{c.yoursHeading}</h2>
          <p className="mt-4 text-lg leading-relaxed text-stone-700">{c.yoursText}</p>
          <div className="mt-6">
            <CTAButton
              href={phone.href}
              size="lg"
              event="cta_call"
              eventMeta={{ location: "raccoon-eviction-foot" }}
              className="w-full sm:w-auto"
            >
              Call {phone.display}
            </CTAButton>
          </div>
          <p className="mt-4 text-sm text-stone-500">{c.footLine}</p>
        </Container>
      </section>
    </>
  );
}
