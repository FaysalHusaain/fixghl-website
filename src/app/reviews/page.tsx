import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { QuoteCard } from "@/components/ui/Testimonials";
import { CtaBand } from "@/components/ui/CtaBand";
import { Faq } from "@/components/ui/Faq";
import { testimonials } from "@/content/testimonials";
import type { QA } from "@/content/services";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

// Real reviews only (src/content/testimonials.ts). No star ratings, review counts or Review schema here:
// Google does not show review stars for a business's own reviews on its own site.
export const metadata: Metadata = pageMetadata({
  title: "FixGHL Reviews: What Our GoHighLevel Clients Say",
  description: "FixGHL reviews from six named clients in the US, UK and Australia, with the project and delivery time for each, plus how to check us before you hire.",
  path: "/reviews",
});

const checks = [
  { t: "Our Zapier partner profile", b: <>Zapier lists FixGHL as a Silver-tier Solution Partner in its <a className="link" href="https://zapier.com/partnerdirectory/partner/fixghl" rel="noopener">partner directory</a>.</> },
  { t: "Our HighLevel certificate", b: <>FixGHL holds the HighLevel Admin Certification, issued in December 2026. You can <a className="link" href={site.certification.url} rel="noopener">verify it online</a>.</> },
  { t: "Our prices", b: <>Every starting price, timeline and guarantee is on the <Link className="link" href="/pricing">pricing page</Link>. You get a fixed price in writing before you pay.</> },
  { t: "Who runs it", b: <>Faysal Husaain runs FixGHL and has been building in GoHighLevel since 2019. His photo and background are on the <Link className="link" href="/about">about page</Link>.</> },
  { t: "How we handle access", b: <>You add us as a user on your own account, so you never share a password. You can remove us whenever you like.</> },
];

const faqs: QA[] = [
  { q: "Is FixGHL legit?", a: "Yes. FixGHL started in 2019 as Faysal Husaain's GoHighLevel practice and took the FixGHL name in 2026. We have delivered more than 100 GHL projects, we hold the HighLevel Admin Certification, we are a Silver-tier Zapier Solution Partner, and our prices and terms are public on our [pricing page](/pricing)." },
  { q: "Where do these reviews come from?", a: "Each quote is taken from a five-star review the client left on the freelance marketplace where they hired Faysal Husaain, who runs FixGHL. The words are theirs. We shortened some reviews to one or two sentences and use client names with permission." },
  { q: "Is FixGHL on Trustpilot or G2?", a: "Yes, on both. The profiles are new because the FixGHL name dates from 2026, so most of our client feedback so far is on this page." },
  { q: "What if I'm not happy with the work?", a: "If we can't fix a Quick Fix, you get a full refund. On setups and migrations you pay 50% to start and the rest once the work is live and you've approved it. Both include a 90-day build guarantee." },
  { q: "Can I see work similar to my project?", a: "Tell us what you need and we will talk you through the closest project we have done. Three are described on our pages for [solar companies](/services/gohighlevel-for-solar), [chiropractors](/services/gohighlevel-for-chiropractors) and [med spas](/services/gohighlevel-for-med-spas)." },
  { q: "Is FixGHL part of HighLevel?", a: "No. FixGHL is independent and is not affiliated with or endorsed by HighLevel Inc." },
];

export default function Page() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Reviews", path: "/reviews" }]}
        title="FixGHL reviews from real clients"
        lead="Six clients in the United States, the United Kingdom and Australia, in their own words. Each review shows what we built and how long it took."
      />

      <section aria-labelledby="client-reviews" className="pb-[var(--section)]">
        <div className="frame">
          <h2 id="client-reviews" className="h-sub">What do clients say about FixGHL?</h2>
          <div className="mt-8 grid gap-4 md:mt-10 md:grid-cols-2 md:gap-6">
            {testimonials.map((t) => (
              <article key={t.id} className="flex flex-col rounded-[1.75rem] bg-ink-100 md:last:odd:col-span-2 [&>figure]:flex-1 [&>figure]:justify-between">
                <div className="flex flex-col gap-1 px-6 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4 pt-6 md:px-8 md:pt-8">
                  <h3 className="font-semibold">{t.project}</h3>
                  <p className="text-small text-ink-600">Delivered in {t.duration}</p>
                </div>
                <QuoteCard t={t} />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="check-us" className="pb-[var(--section)]">
        <div className="frame grid gap-8 lg:grid-cols-12">
          <h2 id="check-us" className="h-sub lg:col-span-4">How can you check us before you hire?</h2>
          <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:col-span-8">
            {checks.map((c) => (
              <div key={c.t}>
                <dt className="font-semibold">{c.t}</dt>
                <dd className="mt-2 text-ink-700">{c.b}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="reviews-faq" className="pb-[var(--section)]">
        <div className="frame grid gap-8 lg:grid-cols-12">
          <h2 id="reviews-faq" className="h-sub lg:col-span-4">Questions about FixGHL</h2>
          <div className="lg:col-span-8"><Faq items={faqs} openFirst /></div>
        </div>
      </section>

      <CtaBand location="reviews" />
    </>
  );
}
