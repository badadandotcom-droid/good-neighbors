import Link from "next/link";
import { PhoneLink } from "@/components/PhoneLink";
import { SectionHeading } from "@/components/SectionHeading";
import { NEST_TYPE_EXPLANATION, PLUS_HST, PRICING, SENIORS_DISCOUNT } from "@/lib/pricing";
import { TollFreeNumber } from "@/components/TollFreeNumber";
import { COST_PAGE } from "@/lib/cost-page";

/**
 * `title` lets a landing page put its search phrase in this H2; everywhere else it reads "Pricing".
 * `hiddenNestExplanation` lets a page word the hidden-nest explainer for its own insect (the bee page says "bees").
 */
export function PricingTable({
  title = "Pricing",
  hiddenNestExplanation = NEST_TYPE_EXPLANATION.hidden,
}: {
  title?: string;
  hiddenNestExplanation?: string;
}) {
  return (
    <section id="pricing" className="bg-white px-5 py-16 sm:py-24">
      <div className="mx-auto max-w-xl">
        <SectionHeading
          eyebrow="Residential pricing"
          title={title}
          lede="What we quote is what you pay."
        />

        <dl className="card mt-10 divide-y divide-line overflow-hidden shadow-card-lg">
          {PRICING.map((item) => (
            <div
              key={item.id}
              className="flex items-baseline justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5"
            >
              <dt className="text-base font-semibold">
                {item.label}
                {item.note?.map((line, i) => (
                  <span
                    key={line}
                    className={`block text-xs leading-snug font-medium text-muted italic ${i === 0 ? "mt-1" : i === 1 ? "mt-1.5" : ""}`}
                  >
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

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-xl bg-surface px-5 py-4">
            <p className="text-xs font-bold tracking-[0.12em] text-muted uppercase">Visible nest</p>
            <p className="mt-1.5 text-sm leading-relaxed">{NEST_TYPE_EXPLANATION.visible}</p>
          </div>
          <div className="rounded-xl bg-surface px-5 py-4">
            <p className="text-xs font-bold tracking-[0.12em] text-muted uppercase">Hidden nest</p>
            <p className="mt-1.5 text-sm leading-relaxed">{hiddenNestExplanation}</p>
          </div>
        </div>

        <p className="mt-6 text-center text-sm leading-relaxed text-muted">
          More than one nest, or a nest that needs ladder access, adds to the total. We confirm
          your total price, including any required ladder fees, before starting work. {SENIORS_DISCOUNT}{" "}
          <strong className="font-bold text-ink">Commercial</strong> and institutional properties
          are quoted separately. See common jobs added up on our{" "}
          <Link
            href={COST_PAGE.href}
            prefetch={false}
            className="font-semibold text-ink underline decoration-yellow-deep decoration-2 underline-offset-4"
          >
            wasp nest removal cost
          </Link>{" "}
          page.
        </p>

        <div className="mt-8 text-center">
          <PhoneLink location="pricing" className="btn btn-dark px-7 py-4 text-lg">
            Call <TollFreeNumber />
          </PhoneLink>
        </div>
      </div>
    </section>
  );
}
