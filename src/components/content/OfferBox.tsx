import Link from "next/link";
import type { ReactNode } from "react";
import { plans, servicePriceLine } from "@/content/pricing";

// An in-article offer box, styled like the "Rather have it fixed for you?" box in the article sidebar.
// With `plan`, the name, price, timeline, who it is for and the terms come straight from /pricing (content/pricing.ts),
// so the wording here can never drift from the pricing page. With `service`, the price line is that service's servicePriceLine.
export function OfferBox({
  title,
  children,
  plan,
  service,
  href = "/pricing",
  linkLabel = "See what's included",
  location,
}: {
  title: string;
  children?: ReactNode;
  plan?: string;
  service?: string;
  href?: string;
  linkLabel?: string;
  location: string;
}) {
  const p = plan ? plans.find((x) => x.id === plan) : undefined;
  const priceLine = service ? servicePriceLine[service] : undefined;
  return (
    <aside className="not-prose on-dark my-8 rounded-2xl bg-ink-950 p-5 text-ink-50 md:p-6 print:hidden" aria-label={title}>
      <p className="font-semibold">{title}</p>
      {children && <p className="mt-2 text-small text-ink-300">{children}</p>}
      {p ? (
        <p className="mt-3 text-small text-ink-300">
          <Link href="/pricing" className="link font-semibold text-ink-50">{p.name} · {p.price}</Link> · {p.timeline}. {p.for} {p.note}
        </p>
      ) : (
        priceLine && <p className="mt-3 text-small font-semibold text-ink-50">{priceLine}</p>
      )}
      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
        <Link href="/book" data-track="book_call_click" data-track-location={location} className="btn btn-gold min-h-11 no-underline">
          Book a free call
        </Link>
        <Link href={href} className="link inline-flex min-h-11 items-center text-small font-semibold text-ink-50">
          {linkLabel}
        </Link>
      </div>
    </aside>
  );
}
