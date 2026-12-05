import type { Metadata } from "next";
import Link from "next/link";
import { Hero } from "@/components/home/Hero";
import { ServiceList, type ServiceItem } from "@/components/home/ServiceList";
import { HandoverPanel } from "@/components/ui-fragments/Panels";
import { ProofStrip } from "@/components/ui/ProofStrip";
import { Promises } from "@/components/ui/Promises";
import { promises } from "@/content/promises";
import { Testimonials, QuoteCard } from "@/components/ui/Testimonials";
import { testimonials } from "@/content/testimonials";
import { Faq } from "@/components/ui/Faq";
import { Icon } from "@/components/ui/Icon";
import { BookingModule } from "@/components/booking/BookingModule";
import { GhlHints } from "@/components/booking/GhlHints";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { homeFaqs } from "@/content/faqs";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "GoHighLevel Expert for Fixes, Setup & Migrations | FixGHL",
  description:
    "Specialist GoHighLevel studio. We set up GHL accounts, build automations and funnels, migrate you from ClickFunnels, Wix, Kajabi or HubSpot, and fix what broke.",
  path: "/",
});

// Funnel order: hero, the problem in the visitor's words, services, promises, why a specialist, process, reviews, booking, FAQ, stats.
// Phones: sections keep ~56px padding (--section), 20px heading to content, 16px card padding, 10px card gaps.

const pains = [
  {
    quote: "Our workflow stopped enrolling anyone.",
    fix: "We find the setting at fault, fix it and test it with a fresh contact.",
    href: "/guides/ghl-workflow-not-triggering",
  },
  {
    quote: "We bought GHL and never set it up.",
    fix: "We set up domains, email, calendars, pipeline and follow-up in order, then hand it over.",
    href: "/services/ghl-setup",
  },
  {
    quote: "Our follow-up still happens by hand.",
    fix: "We build your follow-up as workflows and test every branch.",
    href: "/services/automation",
  },
  {
    quote: "We want off ClickFunnels, but our funnels are live.",
    fix: "We rebuild in GHL while ClickFunnels stays live, then switch on a date you pick.",
    href: "/services/migrations",
  },
];

// Done-for-you work first, fixes after.
const serviceItems: ServiceItem[] = [
  { href: "/services/ghl-setup", name: "GHL setup", symptom: "Domains, email, calendars and pipelines" },
  { href: "/services/gohighlevel-for-coaches", name: "GHL for coaches", symptom: "Discovery calls, no-shows and memberships" },
  { href: "/services/automation", name: "Workflows & automation", symptom: "Follow-up that runs without you" },
  { href: "/services/funnels-websites", name: "Funnels & websites", symptom: "Phone-ready pages that feed your CRM" },
  { href: "/services/migrations", name: "Migrations", symptom: "Moved while your old platform stays live" },
  { href: "/services/ghl-fixes", name: "GHL fixes", symptom: "Workflows not firing, emails in spam" },
  { href: "/services/saas-white-label", name: "SaaS mode & white-label", symptom: "Resell GHL under your own brand" },
  { href: "/services/integrations", name: "Integrations", symptom: "Stripe, Zapier, Make, n8n, webhooks, APIs" },
];

const reasons = [
  { title: "GoHighLevel is all we do", body: "Every project we have taken on since 2019 has been a GHL project. After more than 100 of them, we have usually seen your problem before." },
  { title: "We work across the whole account", body: "CRM, pipelines, email deliverability, workflows, funnels, SaaS mode and integrations. A broken reminder is often a calendar problem, and we can follow it there." },
  { title: "You get notes your team can use", body: "Every job ends with a written record of what was wrong, what we changed and what to watch, so your team can run the account without us." },
];

const stages = [
  { label: "A free call", when: "30 minutes", body: "You show us the account and the goal." },
  { label: "A scoped quote", when: "In writing", body: "What we will change, the price and the order of work." },
  { label: "The build or fix", when: "In your account", body: "Tested with test contacts before anything goes live." },
  { label: "Handover", when: "With notes", body: "A walkthrough and written notes for your team." },
];

export default function Home() {
  return (
    <>
      {/* React moves these into <head>. See pageMetadata for why the homepage sets them here. */}
      <link rel="canonical" href={absoluteUrl("/")} />
      <meta property="og:url" content={absoluteUrl("/")} />
      <GhlHints />
      <Hero />

      {/* Problem recognition: the visitor's words on top, what we do anchored at the foot of each card. */}
      <section aria-labelledby="pains-title" className="section">
        <div className="frame">
          <div className="grid gap-2 md:grid-cols-12 md:items-end md:gap-6">
            <h2 id="pains-title" className="h-title md:col-span-7" data-reveal>Sound familiar?</h2>
            <p className="text-base text-ink-600 md:col-span-5 md:justify-self-end md:text-[length:var(--text-lead)]" data-reveal style={{ ["--i" as string]: 1 }}>
              Most of our calls start with one of these.
            </p>
          </div>
          <ul className="mt-5 grid gap-3 md:mt-12 lg:grid-cols-2 lg:gap-4">
            {pains.map((p, i) => (
              <li key={p.quote} data-reveal style={{ ["--i" as string]: i % 2 }}>
                <div className="group relative flex h-full flex-col rounded-[1.5rem] bg-ink-100 p-5 transition-colors duration-200 hover:bg-ink-200/70 has-[a:focus-visible]:bg-ink-200/70 md:rounded-[1.75rem] md:p-8 lg:p-9">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-display text-balance text-[1.375rem] font-semibold leading-[1.12] tracking-[-0.03em] md:text-[1.875rem] lg:max-w-[19ch] lg:text-[2.125rem]">
                      <Link href={p.href} className="outline-none after:absolute after:inset-0 after:rounded-[1.5rem] md:after:rounded-[1.75rem]">
                        “{p.quote}”
                      </Link>
                    </h3>
                    <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full bg-ink-50 text-ink-950 transition-colors duration-200 group-hover:bg-gold-500 group-has-[a:focus-visible]:bg-gold-500">
                      <Icon name="arrow" className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                  <div className="mt-4 flex gap-3 md:mt-auto md:pt-10">
                    <span aria-hidden="true" className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-ink-950 text-gold-500">
                      <Icon name="check" className="size-3.5" />
                    </span>
                    <p className="max-w-[44ch] text-pretty text-base text-ink-700 md:text-[1.0625rem]">{p.fix}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between md:mt-10" data-reveal>
            <p className="max-w-[46ch] text-pretty text-base text-ink-800 md:text-[length:var(--text-lead)]">
              Tell us which one on a free call, and we&apos;ll say what we&apos;d do and what it costs.
            </p>
            <Link href="/book" data-track="book_call_click" data-track-location="home_pains" className="btn btn-ink shrink-0">
              Book a free 30-minute call <Icon name="arrow" className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Services: two inset groups of four, one tap per row. */}
      <section aria-labelledby="services-title" className="on-dark bg-ink-950 text-ink-50">
        <div className="frame section">
          <h2 id="services-title" className="h-title" data-reveal>What do you need done in GHL?</h2>
          <div className="mt-5 md:mt-12">
            <ServiceList items={serviceItems} />
          </div>
          <p className="mt-5 flex flex-wrap items-center gap-x-3 text-base text-ink-300 md:mt-8" data-reveal>
            <span>Moving from ClickFunnels, Wix, Kajabi or HubSpot?</span>
            <Link href="/services/migrations" className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-gold-500 underline-offset-4 hover:underline">
              See migrations <Icon name="arrow" className="size-4" />
            </Link>
          </p>
        </div>
      </section>

      <Promises tone="soft" compact items={[promises.fixedPrice, promises.fixedOrRefunded, promises.builtToLast, promises.accountStaysYours]} />

      {/* Why a specialist */}
      <section aria-labelledby="why-title" className="section">
        <div className="frame grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <h2 id="why-title" className="h-title" data-reveal>Why hire a GHL specialist?</h2>
            <p className="t-lead mt-4 max-w-[46ch] text-ink-700 max-sm:text-base lg:mt-6" data-reveal style={{ ["--i" as string]: 1 }}>
              A generalist agency treats GoHighLevel as one tool among many. We work only in GHL, so we already know where workflows fail,
              how LC Email authenticates and what a migration loses on the way in.
            </p>
            <dl className="mt-6 flex flex-col gap-5 lg:mt-12 lg:gap-9">
              {reasons.map((r, i) => (
                <div key={r.title} data-reveal style={{ ["--i" as string]: i + 2 }}>
                  <dt className="h-sub">{r.title}</dt>
                  <dd className="mt-1 max-w-[54ch] text-ink-700 max-sm:text-base lg:mt-2">{r.body}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="lg:col-span-6 lg:pt-4" data-reveal style={{ ["--i" as string]: 2 }}>
            <div className="lg:sticky lg:top-28">
              <HandoverPanel />
              <p className="mt-3 text-small text-ink-600 lg:mt-4">An example of the notes we leave after a fix.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section aria-labelledby="how-title" className="bg-ink-100">
        <div className="frame section">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <h2 id="how-title" className="h-title max-w-[16ch]" data-reveal>How does working with us go?</h2>
            <Link href="/how-it-works" className="link inline-flex min-h-11 items-center font-medium" data-reveal>Read how a FixGHL project runs</Link>
          </div>
          <ol data-ui className="mt-8 grid gap-1.5 md:mt-12 md:grid-cols-4">
            {stages.map((s, i) => (
              <li
                key={s.label}
                data-reveal
                style={{ ["--i" as string]: i }}
                className={`flex min-h-44 flex-col justify-between gap-8 rounded-2xl p-5 md:min-h-64 md:p-6 ${
                  i === 0 ? "on-dark bg-ink-950 text-ink-50" : i === 3 ? "bg-gold-500 text-ink-950" : "bg-ink-50"
                }`}
              >
                <span className={`text-small font-medium ${i === 0 ? "text-gold-500" : i === 3 ? "text-ink-800" : "text-ink-600"}`}>{s.when}</span>
                <span>
                  <span className="font-display block text-[1.625rem] font-semibold leading-tight tracking-[-0.025em]">{s.label}</span>
                  <span className={`mt-2 block ${i === 0 ? "text-ink-300" : "text-ink-700"}`}>{s.body}</span>
                </span>
              </li>
            ))}
          </ol>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between" data-reveal>
            <p className="t-lead max-w-[40ch] text-ink-800">The first step is free, takes 30 minutes and commits you to nothing.</p>
            <Link href="/book" data-track="book_call_click" data-track-location="home_process" className="btn btn-ink shrink-0">
              Book the free call <Icon name="arrow" className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      <Testimonials />

      {/* Booking */}
      <section aria-labelledby="final-title" className="on-dark bg-ink-950 text-ink-50" id="describe">
        <div className="frame section grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 id="final-title" className="h-title" data-reveal>Book a free 30‑minute GHL call</h2>
            <p className="t-lead mt-6 max-w-[38ch] text-ink-300" data-reveal style={{ ["--i" as string]: 1 }}>
              Show us the account and what it should be doing. You leave the call knowing the cause, the fix and what it would cost.
            </p>
            <ul className="mt-10 flex flex-col gap-4 text-ink-200" data-reveal style={{ ["--i" as string]: 2 }}>
              {[
                "You leave with the likely cause and how we would fix it, even if you never hire us",
                "If you want us to do it, a written quote follows, fixed for the agreed scope",
                "You speak with a GHL specialist who can read your account",
                "No obligation to hire us",
              ].map((t) => (
                <li key={t} className="flex gap-3">
                  <Icon name="check" className="mt-1 size-5 shrink-0 text-gold-500" />
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-10 text-small text-ink-400">{site.proof.years} · {site.proof.projects} · {site.proof.regions}</p>
            <div className="mt-10 hidden lg:block">
              <QuoteCard t={testimonials.find((t) => t.id === "kerry-wix-migration")!} dark />
            </div>
          </div>
          <div className="lg:col-span-7" data-reveal style={{ ["--i" as string]: 1 }}>
            <BookingModule id="home-book" />
          </div>
        </div>
      </section>

      {/* FAQ: heading and the "ask on the call" prompt on the left, the inset group on the right; on phones the prompt follows the list. */}
      <section aria-labelledby="faq-title" className="bg-ink-100">
        <div className="frame section grid gap-5 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-10 lg:gap-y-8">
          <h2 id="faq-title" className="h-title lg:col-span-4 lg:row-start-1" data-reveal>Questions before you book</h2>
          <div className="lg:col-span-8 lg:col-start-5 lg:row-span-2 lg:row-start-1">
            <Faq items={homeFaqs} compact />
          </div>
          <div className="mt-1 flex flex-col gap-4 lg:col-span-4 lg:row-start-2 lg:mt-0 lg:self-start" data-reveal>
            <p className="max-w-[30ch] text-pretty text-base text-ink-800 md:text-[length:var(--text-lead)]">
              Didn&apos;t see your question? Ask it on the call, or read the{" "}
              <Link href="/faq" className="link font-medium text-ink-950">full FAQ page</Link>.
            </p>
            <Link href="/book" data-track="book_call_click" data-track-location="home_faq" className="btn btn-ink sm:self-start">
              Book the free call <Icon name="arrow" className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      <ProofStrip />
    </>
  );
}
