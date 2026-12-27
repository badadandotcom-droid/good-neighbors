import { PLUS_HST, PRICING } from "@/lib/pricing";
import { GUARANTEE, INSURANCE } from "@/lib/site";

export function Check() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      className="h-5 w-5 shrink-0 rounded-full bg-yellow p-1 text-black"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 10.5l4 4 8-9" />
    </svg>
  );
}

/** Facts surfaced under the hero CTA. Nothing here is a claim the rest of the site doesn't make. */
export function TrustPoints({ tone = "light" }: { tone?: "light" | "dark" }) {
  const text = tone === "dark" ? "text-white/85" : "text-ink";
  const link = "inline-flex min-h-11 -my-3 items-center underline decoration-yellow decoration-2 underline-offset-4";
  const points = [
    <a key="p" href="#pricing" className={link}>
      <span>
        Visible nest <strong className="font-extrabold">${PRICING[0].amount}</strong> &middot; Hidden nest{" "}
        <strong className="font-extrabold">${PRICING[1].amount}</strong>, {PLUS_HST}
      </span>
    </a>,
    <a key="g" href="#guarantee" className={link}>
      {GUARANTEE.name}
    </a>,
    <>Wasps, hornets &amp; bees</>,
    <>{INSURANCE}</>,
  ];

  return (
    <ul className={`flex flex-col items-start gap-2.5 text-sm font-semibold sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-7 ${text}`}>
      {points.map((point, i) => (
        <li key={i} className="flex items-center gap-2">
          <Check />
          <span>{point}</span>
        </li>
      ))}
    </ul>
  );
}
