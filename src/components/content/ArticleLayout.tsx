import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import { Faq } from "@/components/ui/Faq";
import { CtaBand } from "@/components/ui/CtaBand";
import { RelatedLinks } from "@/components/ui/RelatedLinks";
import { Icon } from "@/components/ui/Icon";
import type { ArticleMeta } from "@/content/types";
import { formatDate } from "@/lib/content";
import { JsonLd, article, reviewedPage } from "@/lib/schema";
import { site } from "@/lib/site";

// One wording per article kind, shared by the sidebar box and the closing banner.
const OFFER = {
  // `price` links to /pricing; `line` follows it.
  fix: { title: "Rather have it fixed for you?", price: "Quick Fix from $99", line: ", fixed in 1 to 3 business days or you get a full refund. The first 30-minute call is free." },
  migration: { title: "Rather have us move it for you?", price: "Move to GHL from $997", line: ", live in 2 to 3 weeks. The first 30-minute call is free." },
  setup: { title: "Rather have it set up for you?", price: "GHL Setup from $697", line: ", live in 7 to 14 days. The first 30-minute call is free." },
};

export function ArticleLayout({
  meta,
  crumbs,
  path,
  toc,
  children,
  schemaType = "TechArticle",
  sidebarDesktopOnly = false,
  lead,
  wide,
  minimalSchema = false,
}: {
  meta: ArticleMeta;
  crumbs: Crumb[];
  path: string;
  toc: { id: string; text: string }[];
  children: ReactNode;
  schemaType?: "Article" | "TechArticle";
  sidebarDesktopOnly?: boolean; // hide the "On this page" sidebar under 1024px
  lead?: ReactNode; // shown under the byline, inside the header (an answer-first paragraph for tool pages)
  wide?: ReactNode; // a full-width band between the header and the article body (tools, such as the cost calculator)
  minimalSchema?: boolean; // Article only (plus the breadcrumbs): no WebPage review node and no FAQPage
}) {
  const hasFaqs = meta.faqs.length > 0;
  const offer = OFFER[meta.kind ?? "setup"];

  return (
    <>
      <JsonLd
        data={[
          article({ title: meta.title, description: meta.description, path, published: meta.published, updated: meta.updated, type: schemaType, inlineOrg: minimalSchema }),
          ...(minimalSchema ? [] : [reviewedPage({ title: meta.title, description: meta.description, path, updated: meta.updated })]),
        ]}
      />
      <article>
        <header className="pt-10 md:pt-16">
          <div className="frame pb-12 md:pb-16">
            <Breadcrumbs items={crumbs} />
            <h1 className="h-title mt-8 max-w-[22ch] md:mt-12">{meta.title}</h1>
            <p className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-small text-ink-600">
              <span className="inline-flex items-center gap-2.5">
                <Image src={site.founder.photoSmall} alt={site.founder.alt} width={28} height={28} className="size-7 shrink-0 rounded-full bg-ink-100 object-cover" />
                <span>
                  Written by FixGHL · Reviewed by{" "}
                  <Link href={site.founder.path} className="link font-medium text-ink-800">{site.founder.name}</Link>
                </span>
              </span>
              <span>
                Last updated <time dateTime={meta.updated}>{formatDate(meta.updated)}</time>
              </span>
            </p>
            {lead}
          </div>
        </header>
        {wide}

        <div className={`frame grid gap-12 pb-[var(--section)] lg:grid-cols-12 ${wide ? "pt-[var(--section)]" : ""}`}>
          <aside className={`lg:order-2 lg:col-span-3 lg:col-start-10 print:hidden ${sidebarDesktopOnly ? "hidden lg:block" : ""}`}>
            <div className="flex flex-col gap-3 lg:sticky lg:top-24">
            <details className="group rounded-2xl bg-ink-100 p-5" open>
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between font-semibold [&::-webkit-details-marker]:hidden">
                On this page
                <Icon name="plus" className="size-4 transition-transform group-open:rotate-45" />
              </summary>
              <ol className="mt-4 flex flex-col gap-2 text-small">
                {toc.map((t) => (
                  <li key={t.id}>
                    <a href={`#${t.id}`} className="flex min-h-11 items-center py-1 text-ink-700 hover:text-ink-950">{t.text}</a>
                  </li>
                ))}
                {hasFaqs && <li><a href="#faq" className="flex min-h-11 items-center py-1 text-ink-700 hover:text-ink-950">Frequently asked questions</a></li>}
              </ol>
            </details>
            <div className="on-dark hidden rounded-2xl bg-ink-950 p-5 text-ink-50 lg:block">
              <p className="font-semibold">{offer.title}</p>
              <p className="mt-2 text-small text-ink-300">
                <Link href="/pricing" className="link">{offer.price}</Link>
                {offer.line}
              </p>
              <Link href="/book" data-track="book_call_click" data-track-location={`article_${meta.slug}_sidebar`} className="btn btn-gold mt-4 min-h-11 w-full">
                Book a free call
              </Link>
            </div>
            </div>
          </aside>
          <div className="prose min-w-0 lg:order-1 lg:col-span-8">
            {children}
            <div className="not-prose on-dark mt-12 flex flex-col gap-5 rounded-[1.5rem] bg-ink-950 p-6 text-ink-50 md:flex-row md:items-center md:justify-between md:p-8 print:hidden">
              <p className="max-w-[44ch] text-[1.125rem] leading-snug">
                {meta.ctaLine ?? "Tried these steps and it still is not working? We find the cause in your account on a free 30-minute call."}
              </p>
              <Link href="/book" data-track="book_call_click" data-track-location={`article_${meta.slug}_inline`} className="btn btn-gold shrink-0">
                Book a free 30-minute call
              </Link>
            </div>
            {hasFaqs && (
              <>
                <h2 id="faq">Frequently asked questions</h2>
                <div className="not-prose">
                  <Faq items={meta.faqs} openFirst={false} schema={!minimalSchema} />
                </div>
              </>
            )}
            <p className="text-small text-ink-600">
              Written by FixGHL, a specialist GoHighLevel studio. GoHighLevel changes often; we check these steps against HighLevel&apos;s help
              center and update this page when they change.
            </p>
          </div>
        </div>
      </article>
      <div className="print:hidden">
        <RelatedLinks title="Related" links={meta.related} />
        <CtaBand title={offer.title} location={`article_${meta.slug}`} />
      </div>
    </>
  );
}
