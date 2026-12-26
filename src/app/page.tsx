import type { Metadata } from "next";
import Link from "next/link";
import { Hero } from "@/components/home/Hero";
import { ServiceList, type ServiceItem } from "@/components/home/ServiceList";
import { ServiceTabs, type ServiceTabItem } from "@/components/home/ServiceTabs";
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
import { migrationServices } from "@/content/services";
import { homeFaqs } from "@/content/faqs";
import { servicePriceLine } from "@/content/pricing";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "GoHighLevel Expert for Fixes, Setup & Migrations | FixGHL",
  description:
    "Specialist GoHighLevel studio. We set up GHL accounts, build automations and funnels, migrate you from ClickFunnels, Wix, Kajabi or HubSpot, and fix what broke.",
  path: "/",
});

// Funnel order: hero, the problem in the visitor's words, services, promises, why a specialist, process, reviews, booking, FAQ, stats.
// Desktop and tablet (768px and up) use the classes as they were. Phone-only changes use max-md: classes, and phone-only
// blocks are md:hidden while their desktop versions are max-md:hidden.

const pains = [
  {
    quote: "Our workflow worked last week. Now it enrolls nobody.",
    cause: "It's in draft, a filter no contact meets, or re-entry is off.",
    fix: "We find the setting at fault, fix it and test with a fresh contact.",
    href: "/guides/ghl-workflow-not-triggering",
    cta: "Read the workflow not triggering guide",
  },
  {
    quote: "We bought GoHighLevel months ago and still haven't set it up.",
    cause: "Too many settings and no clear order to do them in.",
    fix: "We build domains, email, calendars, pipeline and follow-up in order, then hand it over.",
    href: "/services/ghl-setup",
    cta: "See our GHL setup service",
  },
  {
    quote: "Our follow-up still happens by hand, when someone remembers.",
    cause: "Leads, bookings and no-shows aren't connected to workflows.",
    fix: "We build the follow-up as workflows and test every branch.",
    href: "/services/automation",
    cta: "See our automation service",
  },
  {
    quote: "We want to leave ClickFunnels, but our funnels are live and earning.",
    cause: "Contacts, pages, checkout and sequences each move differently.",
    fix: "We rebuild and test in GHL while the old platform stays live, then switch on a date you pick.",
    href: "/services/migrations",
    cta: "See our migration service",
  },
];

// Done-for-you work first, fixes after.
const serviceItems: ServiceItem[] = ([
  { href: "/services/ghl-setup", name: "GHL setup", symptom: "A new account built properly: domains, email, calendars, pipelines" },
  { href: "/services/gohighlevel-for-coaches", name: "GHL for coaches", symptom: "Application funnels, discovery calls, no-show follow-up and memberships" },
  { href: "/services/gohighlevel-for-solar", name: "GHL for solar", symptom: "Sales, install and service pipelines, with survey and permit details in one place" },
  { href: "/services/automation", name: "Workflows & automation", symptom: "Follow-up, reminders and pipeline moves that run without you" },
  { href: "/services/funnels-websites", name: "Funnels & websites", symptom: "Pages that work on phones and feed your CRM" },
  {
    href: "/services/migrations",
    name: "Migrations",
    symptom: "Moving from ClickFunnels, Wix, Kajabi or HubSpot",
    links: migrationServices.map((m) => ({ href: m.path, label: m.name })),
  },
  { href: "/services/ghl-fixes", name: "GHL fixes", symptom: "Workflows not firing, emails in spam, missed bookings, failed syncs" },
  { href: "/services/saas-white-label", name: "SaaS mode & white-label", symptom: "Resell GHL under your brand with plans and rebilling" },
  { href: "/services/integrations", name: "Integrations", symptom: "Stripe, Zapier, Make, n8n, ManyChat, webhooks and APIs" },
] as ServiceItem[]).map((it) => ({ ...it, price: servicePriceLine[it.href.split("/").pop()!] }));

// Phones (below 768px): shorter cards. Desktop uses `pains` above, unchanged.
const painsMobile = [
  {
    quote: "Our workflow stopped enrolling anyone.",
    fix: "We find the setting at fault, fix it and test it with a fresh contact.",
    href: "/guides/ghl-workflow-not-triggering",
    cta: "Read the fix",
  },
  {
    quote: "We bought GHL and never set it up.",
    fix: "We set up domains, email, calendars, pipeline and follow‑up in order, then hand it over.",
    href: "/services/ghl-setup",
    cta: "See the service",
  },
  {
    quote: "Our follow‑up still happens by hand.",
    fix: "We build your follow‑up as workflows and test every branch.",
    href: "/services/automation",
    cta: "See the service",
  },
  {
    quote: "We want off ClickFunnels, but our funnels are live.",
    fix: "We rebuild in GHL while ClickFunnels stays live, then switch on a date you pick.",
    href: "/services/migrations",
    cta: "See the service",
  },
];

// Phones (below 768px): the segmented control (Set up / Build / Fix & move). Desktop uses `serviceItems` above, unchanged.
const serviceTabItems: ServiceTabItem[] = [
  { href: "/services/ghl-setup", name: "GHL setup", symptom: "Domains, email, calendars and pipelines", group: "Set up" },
  { href: "/services/gohighlevel-for-coaches", name: "GHL for coaches", symptom: "Discovery calls, no-shows and memberships", group: "Set up" },
  { href: "/services/gohighlevel-for-solar", name: "GHL for solar", symptom: "Sales, installs and service jobs", group: "Set up" },
  { href: "/services/automation", name: "Workflows & automation", symptom: "Follow-up that runs without you", group: "Build" },
  { href: "/services/funnels-websites", name: "Funnels & websites", symptom: "Phone-ready pages that feed your CRM", group: "Build" },
  { href: "/services/migrations", name: "Migrations", symptom: "Moved while your old platform stays live", group: "Fix & move" },
  { href: "/services/ghl-fixes", name: "GHL fixes", symptom: "Workflows not firing, emails in spam", group: "Fix & move" },
  { href: "/services/saas-white-label", name: "SaaS mode & white-label", symptom: "Resell GHL under your own brand", group: "Set up" },
  { href: "/services/integrations", name: "Integrations", symptom: "Stripe, Zapier, Make, n8n, webhooks, APIs", group: "Build" },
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

      {/* Problem recognition */}
      <section aria-labelledby="pains-title" className="section max-md:bg-ink-100">
        <div className="frame grid gap-8 md:grid-cols-12 md:gap-12 max-md:gap-5">
          <div className="md:col-span-4">
            <div className="md:sticky md:top-28">
              <h2 id="pains-title" className="h-title max-md:max-w-[24ch] max-md:text-balance max-md:text-[1.75rem] max-md:leading-[1.1] max-md:tracking-[-0.03em]" data-reveal>
                Sound familiar?<span className="md:hidden"> <span className="text-ink-500">Most of our calls start with one of these.</span></span>
              </h2>
              <p className="mt-5 max-w-[30ch] text-ink-600 max-md:hidden" data-reveal style={{ ["--i" as string]: 1 }}>
                Most of our calls start with one of these.
              </p>
            </div>
          </div>
          <ul className="flex flex-col gap-2 md:col-span-8 max-md:hidden">
            {pains.map((p, i) => (
              <li key={p.quote} data-reveal style={{ ["--i" as string]: i % 3 }} className="rounded-[1.5rem] bg-ink-100 p-5 md:p-8">
                <p className="font-display text-[clamp(1.25rem,1.05rem+1.1vw,2rem)] font-semibold leading-[1.15] tracking-[-0.025em]">
                  “{p.quote}”
                </p>
                <dl className="mt-4 grid gap-3 md:mt-5 md:grid-cols-2 md:gap-8">
                  <div>
                    <dt className="text-small font-semibold text-ink-600">Why it happens</dt>
                    <dd className="mt-1 text-ink-800">{p.cause}</dd>
                  </div>
                  <div>
                    <dt className="text-small font-semibold text-ink-600">What we do</dt>
                    <dd className="mt-1 text-ink-800">{p.fix}</dd>
                  </div>
                </dl>
                <Link href={p.href} className="mt-3 inline-flex min-h-11 items-center gap-2 font-medium text-ink-700 hover:text-ink-950 md:mt-4">
                  {p.cta} <Icon name="arrow" className="size-4" />
                </Link>
              </li>
            ))}
            <li data-reveal className="on-dark flex flex-col gap-6 rounded-[1.5rem] bg-ink-950 p-5 text-ink-50 md:flex-row md:items-center md:justify-between md:p-8">
              <div>
                <p className="font-display text-[clamp(1.25rem,1.05rem+1.1vw,2rem)] font-semibold leading-[1.15] tracking-[-0.025em]">
                  Recognize one of these?
                </p>
                <p className="mt-2 max-w-[44ch] text-ink-300">
                  We&apos;ll tell you what we&apos;d do and what it costs, whether or not you hire us.
                </p>
              </div>
              <Link href="/book" data-track="book_call_click" data-track-location="home_pains" className="btn btn-gold shrink-0">
                Book a free 30-minute call <Icon name="arrow" className="size-4" />
              </Link>
            </li>
          </ul>
          {/* Phones only */}
          <div className="md:hidden">
            <ul aria-label="Common GHL problems" className="grid gap-3">
              {painsMobile.map((p, i) => (
                <li key={p.quote} data-reveal style={{ ["--i" as string]: i }}>
                  <div className="card-lift relative flex h-full flex-col rounded-[1.375rem] bg-white p-5 md:min-h-[18rem] md:rounded-[1.75rem] md:p-8">
                    <h3 className="font-display text-balance text-[1.25rem] font-semibold leading-[1.2] tracking-[-0.02em] md:text-[1.625rem] md:leading-[1.15]">
                      “{p.quote}”
                    </h3>
                    <p className="mt-1.5 text-pretty text-base text-ink-600 md:mt-3 md:text-[1.0625rem]">{p.fix}</p>
                    <Link
                      href={p.href}
                      className="-mb-2 mt-1 inline-flex min-h-11 items-center gap-0.5 self-start font-medium text-ink-950 outline-none after:absolute after:inset-0 after:rounded-[inherit] hover:underline hover:underline-offset-4 md:mb-0 md:mt-auto md:pt-6"
                    >
                      {p.cta} <Icon name="chevron" className="size-4" />
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-col gap-4" data-reveal>
              <p className="max-w-[46ch] text-pretty text-base text-ink-700 md:text-[1.0625rem]">
                Tell us which one on a free call, and we&apos;ll say what we&apos;d do and what it costs.
              </p>
              <Link href="/book" data-track="book_call_click" data-track-location="home_pains" className="btn btn-ink shrink-0">
                Book a free 30-minute call <Icon name="arrow" className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services, with the migration platforms under Migrations */}
      <section aria-labelledby="services-title" className="on-dark bg-ink-950 text-ink-50">
        <div className="frame section">
          <div className="grid gap-6 md:grid-cols-12 md:items-end">
            <h2 id="services-title" className="h-title md:col-span-7 max-md:max-w-[24ch] max-md:text-balance max-md:text-[1.75rem] max-md:leading-[1.1] max-md:tracking-[-0.03em]" data-reveal>
              <span className="md:hidden">Services. </span><span className="max-md:text-ink-400">What do you need done in GHL?</span>
            </h2>
            <p className="text-ink-300 md:col-span-5 max-md:hidden" data-reveal style={{ ["--i" as string]: 1 }}>
              Each service page covers what is included, how the work runs and what to ask before you hire anyone.
            </p>
          </div>
          <div className="mt-10 md:mt-14 max-md:mt-5">
            <div className="max-md:hidden">
              <ServiceList items={serviceItems} />
            </div>
            {/* Phones only */}
            <div className="md:hidden">
              <ServiceTabs items={serviceTabItems} />
            </div>
          </div>
          <p className="mt-5 flex flex-wrap items-center gap-x-2 text-base text-ink-300 md:hidden" data-reveal>
            <span>Moving from ClickFunnels, Wix, Kajabi or HubSpot?</span>
            <Link href="/services/migrations" className="inline-flex min-h-11 items-center gap-0.5 font-medium text-gold-500 hover:underline hover:underline-offset-4">
              See migrations <Icon name="chevron" className="size-4" />
            </Link>
          </p>
        </div>
      </section>

      <Promises tone="soft" compact items={[promises.fixedPrice, promises.fixedOrRefunded, promises.builtToLast, promises.accountStaysYours]} />

      {/* Why a specialist */}
      <section aria-labelledby="why-title" className="section">
        <div className="frame grid gap-14 lg:grid-cols-12 lg:gap-10 max-md:gap-8">
          <div className="lg:col-span-6">
            <h2 id="why-title" className="h-title" data-reveal>Why hire a GHL specialist?</h2>
            <p className="t-lead mt-6 max-w-[46ch] text-ink-700 max-md:mt-4 max-md:text-base" data-reveal style={{ ["--i" as string]: 1 }}>
              A generalist agency treats <Link href="/guides/what-is-gohighlevel" className="link">GoHighLevel</Link> as one tool among many. We work only in GHL, so we already know where workflows fail,
              how LC Email authenticates and what a migration loses on the way in.
            </p>
            <dl className="mt-12 flex flex-col gap-9 max-md:mt-6 max-md:gap-5">
              {reasons.map((r, i) => (
                <div key={r.title} data-reveal style={{ ["--i" as string]: i + 2 }}>
                  <dt className="h-sub">{r.title}</dt>
                  <dd className="mt-2 max-w-[54ch] text-ink-700 max-md:mt-1 max-md:text-base">{r.body}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="lg:col-span-6 lg:pt-4" data-reveal style={{ ["--i" as string]: 2 }}>
            <div className="lg:sticky lg:top-28">
              <HandoverPanel />
              <p className="mt-4 text-small text-ink-600 max-md:mt-3">An example of the notes we leave after a fix.</p>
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

      {/* FAQ */}
      <section aria-labelledby="faq-title" className="bg-ink-100 max-md:bg-ink-50">
        <div className="frame section grid gap-10 lg:grid-cols-12 max-md:gap-5">
          <div className="lg:col-span-4">
            <h2 id="faq-title" className="h-title lg:sticky lg:top-28 max-md:max-w-[24ch] max-md:text-balance max-md:text-[1.75rem] max-md:leading-[1.1] max-md:tracking-[-0.03em]" data-reveal>
              Questions before you book<span className="md:hidden">.</span>
            </h2>
          </div>
          <div className="lg:col-span-8">
            <Faq items={homeFaqs} compact />
            <p className="mt-8 text-ink-600 max-md:hidden">
              More answers on the <Link href="/faq" className="link font-medium text-ink-950">full FAQ page</Link>.
            </p>
            <div className="mt-10 flex flex-col gap-4 rounded-[1.5rem] bg-ink-50 p-6 sm:flex-row sm:items-center sm:justify-between md:p-8 max-md:hidden">
              <p className="h-sub max-w-[26ch]">Didn&apos;t see your question? Ask it on the call.</p>
              <Link href="/book" data-track="book_call_click" data-track-location="home_faq" className="btn btn-ink shrink-0">
                Book the free call <Icon name="arrow" className="size-4" />
              </Link>
            </div>
            {/* Phones only */}
            <p className="mt-6 flex flex-wrap items-center gap-x-5 text-base text-ink-700 md:hidden" data-reveal>
              <span className="w-full sm:w-auto">Didn&apos;t see your question?</span>
              <Link href="/book" data-track="book_call_click" data-track-location="home_faq" className="inline-flex min-h-11 items-center gap-0.5 font-medium text-ink-950 hover:underline hover:underline-offset-4">
                Ask it on the free call <Icon name="chevron" className="size-4" />
              </Link>
              <Link href="/faq" className="inline-flex min-h-11 items-center gap-0.5 font-medium text-ink-950 hover:underline hover:underline-offset-4">
                Read the full FAQ <Icon name="chevron" className="size-4" />
              </Link>
            </p>
          </div>
        </div>
      </section>

      <ProofStrip />
    </>
  );
}
