// Service page content. Copy rules: answer first, "we" voice, no invented numbers or names.
// Keep every claim verifiable. Timelines are set per project in the written quote.

export type QA = { q: string; a: string };
export type Fragment = "workflow" | "email" | "pipeline" | "calendar" | "saas" | "integrations" | "setup" | "funnel" | "solar" | "newPatient";

export type Service = {
  slug: string;
  path: string;
  name: string; // short label for nav and cards
  symptom: string; // the problem in the customer's words, used by the symptom finder
  h1: string;
  metaTitle: string; // <= 60 chars incl. brand suffix added by layout? No: full title, no suffix added.
  metaDescription: string; // <= 155 chars
  answer: string; // 40-60 words: what it is and who it is for
  fragment: Fragment;
  problems: string[];
  included: { title: string; body: string }[];
  process: { stage: string; body: string }[];
  timeline: string;
  questions: QA[]; // questions to ask before hiring, answered from our side
  faqs: QA[];
  moves?: { item: string; how: string }[]; // migrations only
  guarantee?: string; // shown under the price line in the first screen; must match /pricing
  minPrice?: number; // the visible "From $X", for the Service schema offer
  weeks?: { stage: string; body: string }[]; // week-by-week process, replaces the four common stages
  youSend?: string[];
  youGet?: string[];
  failures?: { intro: string; items: { title: string; body: string }[] }; // "Common workflow failures we fix"
  realAccounts?: string; // "What we see in real accounts", from our own projects; the section is hidden when empty
  screenshots?: string[]; // real screenshots only (no stock or AI images); shown in the real-accounts section
  relatedGuides: string[];
  related: string[];
  parent?: string;
};

const commonProcess = (build: string): Service["process"] => [
  { stage: "Call", body: "A free 30-minute call. You show us the account and the goal, and we ask the questions that decide the scope." },
  { stage: "Scoped quote", body: "You get a written scope: what we will change, what we will not touch, the price and the order of work." },
  { stage: build, body: "We work inside your account with the access you grant, and we test every change against real contacts and test data." },
  { stage: "Handover", body: "We walk you through what changed and leave written notes, so your team can run and edit it without us." },
];

export const services: Service[] = [
  {
    slug: "ghl-fixes",
    path: "/services/ghl-fixes",
    name: "GHL fixes",
    symptom: "Something in GHL is broken",
    h1: "GoHighLevel workflow fixes and troubleshooting",
    metaTitle: "GoHighLevel Workflow Fix Service | From $99 | FixGHL",
    metaDescription:
      "Workflows not firing, emails in spam, bookings missed? FixGHL finds the cause in your GoHighLevel account and fixes it. Book a free 30-minute call.",
    answer:
      "GHL fixes is our troubleshooting service for GoHighLevel accounts that have stopped doing what they should. We find the cause of broken workflows, missed bookings, email deliverability problems and failed integrations, fix it at the source, and document what changed. It suits coaches, agencies and local businesses already running on GHL.",
    guarantee: "Fixed price before we start. If we can't fix it, you get a full refund.",
    minPrice: 99,
    fragment: "workflow",
    problems: [
      "A workflow that worked last month now enrolls nobody, or enrolls the same contact twice.",
      "Emails reach Promotions or spam, or stop sending after a domain change.",
      "Calendar bookings come in, but confirmations and reminders never go out.",
      "Leads from a form, Facebook lead ad or website never appear as contacts or opportunities.",
      "A Stripe, Zapier or webhook connection fails without telling anyone.",
      "Nobody on the team knows which workflows are still in use.",
    ],
    included: [
      { title: "Diagnosis in your account", body: "We [check whether GoHighLevel is down](/guides/is-gohighlevel-down) first, then trace the problem from the trigger to the last action, using execution logs, contact history and test contacts, until we can show you the cause." },
      { title: "The fix, done at the source", body: "We correct the trigger, filter, field mapping, DNS record or integration that caused it, rather than adding another workflow on top." },
      { title: "A regression check", body: "We test the paths around the fix so the change does not break a neighboring automation." },
      { title: "Written notes", body: "A short record of what was wrong, what we changed and how to spot it next time." },
    ],
    failures: {
      intro: "These are the causes we check first in a workflow that has stopped working. Our [guide to a GoHighLevel workflow that is not triggering](/guides/ghl-workflow-not-triggering) walks through each one if you would rather check it yourself.",
      items: [
        { title: "Trigger filters no contact can meet", body: "Every filter on a trigger has to be true at once. One filter on a tag that a later step adds, or on a form that was deleted, stops every enrollment." },
        { title: "Re-entry switched off", body: "A contact who has been through the workflow once will not enter again. That is right for a welcome sequence and wrong for a booking reminder." },
        { title: "A workflow that was never published", body: "Draft workflows ignore live events, and events that happened while the workflow was in draft are not replayed." },
        { title: "Missing inputs", body: "SMS needs a valid phone number and a sending number, and email needs an address and a sending domain. Contacts on Do Not Disturb are skipped." },
        { title: "Duplicate contacts", body: "The event lands on a duplicate record, so the contact you are watching never enrolls, or one person gets two sets of messages." },
        { title: "Webhooks", body: "An inbound webhook sends incomplete data, or an outbound webhook action errors. The execution log shows which step failed." },
        { title: "Calendar and payment events", body: "Appointment and payment triggers fire at different moments from form triggers, so a reminder or receipt workflow ends up listening for the wrong event." },
      ],
    },
    process: commonProcess("Fix and test"),
    timeline: "",
    questions: [
      { q: "Will you need full access to my account?", a: "We ask for the narrowest access that lets us do the work, usually a user on the affected sub-account. We list exactly what we need in the quote." },
      { q: "Do you fix the cause or patch the symptom?", a: "We fix the cause. If the right fix is a rebuild, we say so in the quote and explain why before doing anything." },
      { q: "What happens if the fix breaks something else?", a: "We test the surrounding workflows before handover, and anything we changed is written down so it can be traced." },
    ],
    faqs: [
      { q: "Can you fix a GoHighLevel workflow that is not triggering?", a: "Yes. Most cases come down to the workflow being in draft, a trigger filter that no contact can meet, re-entry settings, or the wrong trigger type. We check each one in your account and fix the cause." },
      { q: "Do you work with businesses in the United States?", a: "Yes. We work remotely with businesses in the US, as well as the UK, the EU and the Middle East. Calls are online, and the work is done inside your own GoHighLevel account." },
      { q: "Do you fix GHL email deliverability?", a: "Yes. We check the sending domain, SPF, DKIM and DMARC records, list hygiene and sending patterns, then fix what is wrong and set up a sensible warm-up." },
      { q: "How quickly can you start?", a: "Tell us how urgent it is when you book. We confirm on the call when we can start, and the start date goes into your written quote." },
      { q: "What does a fix cost?", a: "Fixes start at $99 and are fixed in 1–3 business days. You get a fixed price before we start, and if we can't fix it, you get a full refund. [See our full pricing page](/pricing)" },
      { q: "Why does my GoHighLevel workflow run twice for the same contact?", a: "Usually because the contact exists twice, two workflows listen for the same event, or re-entry lets the same event start it again. We check enrollment history to see which one it is." },
      { q: "Why did my workflow start but stop part way?", a: "The execution log shows where it stopped. The usual causes are an If/Else branch with no actions, a wait step that is still waiting, a send that failed for lack of a phone number or email, or a goal that ended the workflow by design." },
      { q: "Can you fix workflows someone else built?", a: "Yes. We read the workflow and its execution logs, find what each part is meant to do, fix what is broken and leave notes so the next person can follow it." },
      { q: "Can you fix webhooks and Zapier connections?", a: "Yes. We trace the data from the sending tool to the workflow, find the step where it fails and fix it there. Bigger integration work falls under our [integrations service](/services/integrations)." },
      { q: "What if you can't find the cause?", a: "On a Quick Fix, you get a full refund. If the cause sits outside GoHighLevel, such as a form on another platform, we tell you where it is and what it would take to fix." },
      { q: "Do I need to share my password?", a: "No. You add us as a user on the sub-account, and you can remove us the day the job is done." },
    ],
    relatedGuides: ["ghl-workflow-not-triggering", "ghl-emails-going-to-spam", "is-gohighlevel-down"],
    related: ["automation", "integrations", "ghl-setup"],
  },
  {
    slug: "ghl-setup",
    path: "/services/ghl-setup",
    name: "GHL setup",
    symptom: "Starting on GHL and want it set up right",
    h1: "GoHighLevel account setup and onboarding",
    metaTitle: "GoHighLevel Setup & Onboarding Service | FixGHL",
    metaDescription:
      "A GoHighLevel account built properly from day one: domains, email, calendars, pipelines, forms and core workflows. Book a free 30-minute call with FixGHL.",
    answer:
      "GHL setup is our service for getting a new GoHighLevel account built properly from the first day. We connect your domains and email, set up calendars, pipelines, forms and the core workflows, and hand it over with notes. It suits coaches and local businesses starting on GHL and agencies onboarding a new client.",
    fragment: "setup",
    problems: [
      "You signed up for GHL and the number of settings is slowing you down.",
      "Your team is still running leads out of a spreadsheet and an inbox.",
      "You need the account live before a launch or an ad campaign starts.",
      "You want the account built so it can become a snapshot for future clients.",
    ],
    included: [
      { title: "Domains and email", body: "Your website and funnel domains connected, and a dedicated email sending domain with SPF and DKIM, plus a DMARC record." },
      { title: "Calendars and booking", body: "Calendars with availability, buffers, confirmations and reminders by SMS and email. We also help with A2P 10DLC registration for US texting. Our free [A2P 10DLC checklist](/resources/a2p-10dlc-checklist) lists what gets checked." },
      { title: "Pipelines and contacts", body: "A pipeline that matches how you sell, with custom fields, tags and import of your existing contacts." },
      { title: "Core workflows", body: "Lead capture, speed-to-lead follow-up, booking reminders and no-show recovery, built and tested." },
    ],
    process: commonProcess("Build"),
    timeline: "",
    questions: [
      { q: "Who owns the account after setup?", a: "You do. We build inside your account and hand over full control at the end." },
      { q: "Will the setup work as a snapshot later?", a: "If you ask for it, we build with custom values and clean naming so the account can be saved as a snapshot and reused." },
      { q: "What do you need from me before you start?", a: "Access to your domain's DNS, your brand details, the offers you sell and your existing contact list. We send the full list with the quote." },
    ],
    faqs: [
      { q: "What is included in a GoHighLevel setup?", a: "Domains, email authentication, calendars, a pipeline, forms, contact import and the core follow-up workflows. The exact scope is written into your quote." },
      { q: "Do you work with businesses in the United States?", a: "Yes. We work remotely with businesses in the US, as well as the UK, the EU and the Middle East. Calls are online, and the work is done inside your own GoHighLevel account." },
      { q: "Can you set up GHL for an agency client?", a: "Yes. We can build inside a client sub-account under your agency, following your naming and snapshot conventions." },
      { q: "Do I need to buy GoHighLevel first?", a: "You need an active GHL account. If you do not have one yet, our trial page explains the options." },
    ],
    relatedGuides: ["how-to-set-up-gohighlevel", "ghl-emails-going-to-spam", "ghl-workflow-not-triggering"],
    related: ["automation", "funnels-websites", "migrations"],
  },
  {
    slug: "hire-a-gohighlevel-expert",
    path: "/services/hire-a-gohighlevel-expert",
    name: "GHL expert help",
    symptom: "Looking for someone to do GHL for you",
    h1: "Hire a GoHighLevel expert at a fixed price",
    metaTitle: "Hire a GoHighLevel Expert | Fixes From $99 | FixGHL",
    metaDescription:
      "Hire a GoHighLevel expert at a fixed price. Fixes from $99, setups from $697, migrations from $997. For US, UK and EU businesses. Book a free call.",
    answer:
      "FixGHL is a studio that works only on GoHighLevel. You can hire us to fix one broken workflow, set up a full account or move you from another platform. You get a fixed price in writing before we start, and the work is done in your own account. We have been building in GoHighLevel since 2019.",
    guarantee: "If we can't fix a Quick Fix, you get a full refund. Setups and migrations come with a 90-day build guarantee.",
    minPrice: 99,
    fragment: "setup",
    problems: [
      "You bought GoHighLevel months ago and it still isn't set up.",
      "Someone else built your account, and nobody knows how it works now.",
      "A workflow, calendar or integration broke, and support hasn't solved it.",
      "You've had hourly quotes and still don't know what the job will cost.",
    ],
    included: [
      { title: "A fixed price in writing", body: "You see the scope, the price and the timeline before you pay anything. The free call is where we work out what the job needs." },
      { title: "Work in your own account", body: "You add us as a user on your sub-account. The account stays in your name, and you can remove us the day the job is done." },
      { title: "Testing before handover", body: "We run test contacts, bookings or payments through what we built or fixed, so you aren't the one who finds the problem." },
      { title: "A recording you can keep", body: "Fixes come with a short screen recording of what broke and what we changed. Setups and migrations come with a full walkthrough." },
      { title: "Cover after we finish", body: "Quick Fixes have 30 days of cover if the same issue comes back. Setups and migrations get 14 days of free changes, then a 90-day build guarantee." },
      { title: "Help every month, if you want it", body: "The GHL Care Plan covers up to 5 requests a month for $297/month, with replies within 1 business day. You can cancel anytime." },
    ],
    process: commonProcess("Build or fix"),
    youSend: [
      "A user on your GoHighLevel sub-account",
      "What you want to happen, or what stopped working",
      "Access to any tools GHL has to connect to, such as Stripe or your domain's DNS",
    ],
    youGet: [
      "A written scope and a fixed price",
      "The fix, setup or migration, tested before handover",
      "A recording of what we built or changed",
      "Cover after launch, as listed on our [pricing page](/pricing)",
    ],
    timeline: "",
    questions: [
      { q: "Can you show me similar work?", a: "Tell us what you need and we will talk you through the closest project we have done. Two are described on our pages for [solar companies](/services/gohighlevel-for-solar) and [chiropractors](/services/gohighlevel-for-chiropractors)." },
      { q: "Will I own everything you build?", a: "Yes. We build inside your GoHighLevel account, and you keep all of it when the job ends." },
      { q: "What if I'm not happy with the build?", a: "On setups and migrations you pay 50% to start and the other 50% once it's live and you've approved it." },
    ],
    faqs: [
      { q: "How much does it cost to hire a GoHighLevel expert?", a: "With us, a single fix starts at $99, a full setup at $697, a move from another platform at $997 and a SaaS or white-label build at $1,497. Each one is a fixed price agreed before we start. For market rates, see our guide on [what a GoHighLevel expert costs](/guides/cost-to-hire-a-gohighlevel-expert)." },
      { q: "Do you work with businesses in the United States?", a: "Yes. We work remotely with businesses in the US, as well as the UK, the EU and the Middle East. Calls are online, and the work is done inside your own GoHighLevel account." },
      { q: "What does a GoHighLevel expert do?", a: "They build and repair the parts of GoHighLevel that run your sales: pipelines, calendars, forms, funnels, workflows, email and text sending, and connections to tools like Stripe or Zapier." },
      { q: "How quickly can the work be done?", a: "Quick Fixes take 1 to 3 business days, setups go live in 7 to 14 days and migrations in 2 to 3 weeks. We confirm the start date on the call and put it in your quote." },
      { q: "Should I hire a freelancer, an agency or a studio like yours?", a: "A freelancer can be the cheapest choice for a small job you can describe exactly. A full-service agency makes sense if you also want ads and content. We fit when the job is GoHighLevel itself and you want a fixed price and cover afterwards." },
      { q: "Who will I be working with?", a: "FixGHL is run by Faysal Husaain, who has been building in GoHighLevel since 2019. You can read more on our [about page](/about)." },
      { q: "Can you take over an account someone else built?", a: "Yes. We go through the workflows and settings first, tell you what is worth keeping, and then fix or rebuild what isn't working." },
      { q: "Can agencies hire you for client accounts?", a: "Yes. We can build inside a client sub-account under your agency, following your naming and snapshot conventions." },
      { q: "Do I need my own GoHighLevel account?", a: "Yes. HighLevel bills you directly for it, with plans from $97/month. If you don't have one yet, we help you choose the plan on the call." },
      { q: "Do I need to give you my password?", a: "No. You add us as a user and can remove us whenever you like." },
    ],
    relatedGuides: ["cost-to-hire-a-gohighlevel-expert"],
    related: ["ghl-fixes", "ghl-setup", "migrations"],
  },
  {
    slug: "gohighlevel-for-coaches",
    path: "/services/gohighlevel-for-coaches",
    name: "GHL for coaches",
    symptom: "Running a coaching business on GHL",
    h1: "GoHighLevel setup for coaches",
    metaTitle: "GoHighLevel for Coaches: Setup Service | From $697 | FixGHL",
    metaDescription:
      "GoHighLevel built for coaches: application funnels, discovery-call booking, no-show follow-up, nurture, Stripe and memberships. From $697, live in 7–14 days.",
    answer:
      "GoHighLevel for coaches is our GHL Setup offer built around how a coaching business sells: an application funnel, a discovery-call calendar, reminders and no-show follow-up, nurture emails, Stripe checkout and a members area for your program. We build it in your account, test it with test bookings and payments, and hand it over with a recorded walkthrough.",
    guarantee: "50% to start, 50% once it's live and you've approved it. 14 days of free changes after launch, then a 90-day build guarantee.",
    minPrice: 697,
    fragment: "calendar",
    problems: [
      "Applications arrive by email or in a separate form tool, and you sort them by hand.",
      "Discovery calls get booked, then people don't show up and nobody follows up.",
      "Leads who aren't ready yet hear nothing from you until they have forgotten you.",
      "After every sale, you take the payment and give access to the program by hand.",
    ],
    included: [
      { title: "Application funnel", body: "An application page whose answers land on the contact record, with applicants you want to talk to sent straight to booking." },
      { title: "Discovery-call booking", body: "A calendar with your availability, buffers and booking questions, plus confirmations and reminders by email and SMS." },
      { title: "No-show recovery", body: "When a call is marked as a no-show, the contact gets a rebooking sequence and the opportunity moves to the right pipeline stage." },
      { title: "Nurture", body: "Email follow-up for leads who aren't ready yet, which stops as soon as they book or buy." },
      { title: "Stripe checkout", body: "Your Stripe account connected to GHL, with order forms for your programs, one-off or recurring." },
      { title: "Onboarding and memberships", body: "After payment, an onboarding sequence and access to your course or members area in GHL Memberships." },
    ],
    process: commonProcess("Build"),
    youSend: [
      "A user on your GoHighLevel sub-account",
      "Your offers, prices and the questions you ask applicants",
      "Your calendar availability and call length",
      "Access to connect your Stripe account",
      "Access to your domain's DNS",
    ],
    youGet: [
      "An application funnel and discovery-call calendar, tested with test bookings",
      "Reminders, no-show recovery and nurture workflows, tested with fresh contacts",
      "Stripe checkout tested with a test payment",
      "Onboarding and member access that start after payment",
      "A recorded walkthrough of your account",
      "14 days of free changes after launch, then a 90-day build guarantee",
    ],
    timeline: "",
    questions: [
      { q: "Will I be able to change it myself?", a: "Yes. You get a recorded walkthrough and written notes, and the first 14 days after launch include free changes." },
      { q: "Can it work with my current website?", a: "Yes. The application form and booking calendar can sit on your current site or on GHL pages. We agree which in the quote." },
      { q: "Who owns the account?", a: "You do. We build inside your GoHighLevel account and you keep full control after handover." },
    ],
    faqs: [
      { q: "How much does a GoHighLevel setup for coaches cost?", a: "It starts at $697, the same as our GHL Setup, for a fixed price agreed before we start. Several programs, a large members area or a move from another platform cost more, and you get the full price in writing after the call. [See our full pricing page](/pricing)" },
      { q: "Do you work with businesses in the United States?", a: "Yes. We work remotely with businesses in the US, as well as the UK, the EU and the Middle East. Calls are online, and the work is done inside your own GoHighLevel account." },
      { q: "How long does it take?", a: "Most coaching setups go live in 7 to 14 days. Your written quote confirms the timeline once we have seen what you need." },
      { q: "Which GoHighLevel plan do I need?", a: "You need an active GoHighLevel account, which HighLevel bills directly, with plans from $97/month. We tell you on the call whether your plan covers what you want to run." },
      { q: "Can GoHighLevel host my course or group program?", a: "Yes. GHL Memberships hosts courses and members areas, and we set up access so it starts after payment." },
      { q: "Do you set up text message reminders?", a: "Yes. Texting US numbers needs an approved A2P 10DLC registration first. Our free [A2P 10DLC checklist](/resources/a2p-10dlc-checklist) shows what gets checked, and we help with the registration as part of the setup." },
      { q: "What happens when someone misses a discovery call?", a: "When the call is marked as a no-show, the contact gets a rebooking sequence and the opportunity moves to the right pipeline stage." },
      { q: "Can I take payments through GoHighLevel?", a: "Yes. We connect your Stripe account to GHL and set up order forms for your programs, one-off or recurring, then test them with a test payment." },
      { q: "Can you move me from Kajabi or ClickFunnels?", a: "Yes. That is a migration rather than a setup, and it starts at $997. See our [Kajabi](/services/migrations/kajabi-to-ghl) and [ClickFunnels](/services/migrations/clickfunnels-to-ghl) migration pages." },
      { q: "Do I need to give you my password?", a: "No. You add us as a user on your sub-account, and you can remove us the day the job is done." },
      { q: "What support do I get after launch?", a: "The first 14 days after launch include free changes, and if anything we built breaks within 90 days of launch, we repair it free. For new requests, the GHL Care Plan covers up to 5 requests a month for $297/month." },
    ],
    relatedGuides: ["how-to-set-up-gohighlevel", "how-to-set-up-a2p-10dlc-gohighlevel", "connect-google-calendar-calendly-gohighlevel"],
    related: ["ghl-setup", "automation", "funnels-websites"],
  },
  {
    slug: "gohighlevel-for-solar",
    path: "/services/gohighlevel-for-solar",
    name: "GHL for solar",
    symptom: "Running a solar company on GHL",
    h1: "GoHighLevel setup for solar companies",
    metaTitle: "GoHighLevel for Solar Companies: From $697 | FixGHL",
    metaDescription:
      "GoHighLevel built for solar installers: sales, install and service pipelines, survey and permit fields, ad landing pages and A2P help. From $697.",
    answer:
      "GoHighLevel for solar companies is our GHL Setup built around how an installer works: one pipeline for sales, one for installs and one for service jobs. Survey, permit and equipment details sit on the customer's record. We build it in your account and hand it over with a recorded walkthrough.",
    guarantee: "50% to start, 50% once it's live and you've approved it. 14 days of free changes after launch, then a 90-day build guarantee.",
    minPrice: 697,
    fragment: "solar",
    problems: [
      "Sales, installs and permits all live in one spreadsheet.",
      "Leads from SolarReviews or Facebook wait for someone to call them.",
      "Nobody can see which installs are stuck on a permit.",
      "Service jobs get lost once the install is done.",
    ],
    included: [
      { title: "Sales, installation and service pipelines", body: "Three pipelines with their own stages, so a signed deal moves on to the install side and a service job has a place to go afterwards." },
      { title: "Survey, equipment and permit fields", body: "Custom fields on the customer's record for site survey notes, install specs and permit status." },
      { title: "Landing page for your ads", body: "A multi-step page for Facebook and Instagram ads. The answers land on the contact record." },
      { title: "Follow-up for new leads", body: "Texts and emails that go out when a lead comes in and stop when they reply or book." },
      { title: "Site survey booking", body: "A calendar for site surveys, with confirmations and reminders by text and email." },
      { title: "A2P 10DLC registration help", body: "We help you register to text US numbers, including the consent wording on your forms and the SMS section of your privacy policy." },
    ],
    process: commonProcess("Build"),
    youSend: [
      "A user on your GoHighLevel sub-account",
      "The spreadsheet or CRM you use now",
      "Your sales, install and service stages, even as rough notes",
      "A list of where your leads come from",
      "Access to your domain's DNS",
    ],
    youGet: [
      "Sales, installation and service pipelines with your stages",
      "Survey, equipment and permit fields on the contact record",
      "An ad landing page, tested with test leads",
      "Lead follow-up and survey reminders, tested with fresh contacts",
      "A recorded walkthrough of your account",
      "14 days of free changes after launch, then a 90-day build guarantee",
    ],
    timeline: "",
    questions: [
      { q: "Will I be able to change it myself?", a: "Yes. You get a recorded walkthrough and written notes, and the first 14 days after launch include free changes." },
      { q: "Can we keep our current website?", a: "Yes. The ad landing page can run on GHL while your main site stays where it is. We agree this in the quote." },
      { q: "Who owns the account?", a: "You do. We build inside your GoHighLevel account and you keep full control after handover." },
    ],
    faqs: [
      { q: "How much does a GoHighLevel setup for a solar company cost?", a: "It starts at $697, the same as our GHL Setup, for a fixed price agreed before we start. More pipelines, a large data import or a move from another CRM cost more, and you get the full price in writing after the call. [See our full pricing page](/pricing)" },
      { q: "How long does it take?", a: "Most setups go live in 7 to 14 days. Your written quote confirms the timeline once we have seen what you need." },
      { q: "Is GoHighLevel worth it for a solar company?", a: "It makes sense if you pay for leads and your sales, installs and service jobs are tracked by hand. If you only need system design or proposals, a solar design tool is the better buy." },
      { q: "Does GoHighLevel replace Aurora or OpenSolar?", a: "No. GoHighLevel doesn't design solar systems, so you still need a design tool. GHL handles the leads, follow-up, booking and pipelines around it." },
      { q: "Can you import our spreadsheet?", a: "Yes. Contacts import into GHL by CSV. We create the custom fields first so your survey and permit columns have somewhere to go, then check sample records against your sheet." },
      { q: "Can we text our leads?", a: "Yes. Texting US numbers needs an approved A2P 10DLC registration first. Our free [A2P 10DLC checklist](/resources/a2p-10dlc-checklist) shows what gets checked, and we help with the registration as part of the setup." },
      { q: "Can we set up GoHighLevel ourselves?", a: "Yes, if someone has the time to learn it. Our [setup guide](/guides/how-to-set-up-gohighlevel) covers the steps in order. The parts that usually take longest are the pipelines, the custom fields and A2P registration." },
      { q: "Who owns the account?", a: "You do. You add us as a user on your sub-account, and you can remove us the day the job is done." },
      { q: "What support do we get after launch?", a: "The first 14 days after launch include free changes, and if anything we built breaks within 90 days of launch, we repair it free. For new requests, the GHL Care Plan covers up to 5 requests a month for $297/month." },
    ],
    realAccounts:
      "A solar installer came to us running the whole company from one Google Sheet, with about 70 leads in the call log and 28 active installs, all updated by hand. We built three pipelines and 47 custom fields, handled their A2P registration, and made a multi-step landing page for their ads. Sales, installs and service jobs now each have their own stages, and survey and permit details sit on the customer's record.",
    relatedGuides: ["gohighlevel-ad-leads-not-converting", "how-to-set-up-a2p-10dlc-gohighlevel", "how-to-set-up-gohighlevel"],
    related: ["ghl-setup", "automation", "funnels-websites"],
  },
  {
    slug: "gohighlevel-for-chiropractors",
    path: "/services/gohighlevel-for-chiropractors",
    name: "GHL for chiropractors",
    symptom: "Running a chiropractic clinic on GHL",
    h1: "GoHighLevel setup for chiropractors",
    metaTitle: "GoHighLevel for Chiropractors: Setup From $697 | FixGHL",
    metaDescription:
      "GoHighLevel built for chiropractic clinics: text follow-up for Facebook leads, new patient booking, reminders and A2P help. From $697.",
    answer:
      "GoHighLevel for chiropractors is our GHL Setup built around getting new patients booked. When someone asks about your new patient offer, they get a text, a few questions and a way to book. Their answers sit on the contact record. We build it in your account and hand it over with a recorded walkthrough.",
    guarantee: "50% to start, 50% once it's live and you've approved it. 14 days of free changes after launch, then a 90-day build guarantee.",
    minPrice: 697,
    fragment: "newPatient",
    problems: [
      "Facebook leads for your new patient offer wait until the front desk is free.",
      "Someone sends one text, gets no reply and never follows up.",
      "People get booked before anyone asks about their insurance.",
      "New patients book a consultation and then don't show up.",
    ],
    included: [
      { title: "Follow-up for Facebook leads", body: "A text goes out when someone submits your Facebook lead form, followed by more texts if they don't answer. The follow-up stops when they reply or book." },
      { title: "Questions before booking", body: "The messages ask what's bothering them and how they plan to pay, so your team knows who they're talking to before the visit is booked." },
      { title: "New patient calendar", body: "A calendar for consultations, with confirmations and reminders by text and email." },
      { title: "No-show follow-up", body: "When a visit is marked as a no-show, the person gets a message with a link to pick a new time." },
      { title: "Booking emails", body: "A short email sequence for people who asked about the offer but haven't booked yet." },
      { title: "A2P 10DLC registration help", body: "We help you register to text US numbers, including the consent wording on your forms and the SMS section of your privacy policy." },
    ],
    process: commonProcess("Build"),
    youSend: [
      "A user on your GoHighLevel sub-account",
      "Your new patient offer and its price",
      "The questions your front desk asks before booking",
      "Your calendar availability and visit length",
      "Access to connect your Facebook Page and lead forms",
      "Access to your domain's DNS",
    ],
    youGet: [
      "Text follow-up for new leads, tested with test submissions",
      "Fields for the answers your team needs before a visit",
      "A new patient calendar with reminders and no-show follow-up",
      "Booking emails for leads who haven't picked a time",
      "A recorded walkthrough of your account",
      "14 days of free changes after launch, then a 90-day build guarantee",
    ],
    timeline: "",
    questions: [
      { q: "Will my front desk be able to use it?", a: "Yes. They get a recorded walkthrough and written notes, and the first 14 days after launch include free changes." },
      { q: "Can we keep our practice software?", a: "Yes. GHL handles leads, follow-up and booking for new patients. Your patient records stay where they are." },
      { q: "Who owns the account?", a: "You do. We build inside your GoHighLevel account and you keep full control after handover." },
    ],
    faqs: [
      { q: "How much does a GoHighLevel setup for a chiropractor cost?", a: "It starts at $697, the same as our GHL Setup, for a fixed price agreed before we start. Several locations or a move from another CRM cost more, and you get the full price in writing after the call. [See our full pricing page](/pricing)" },
      { q: "How long does it take?", a: "Most setups go live in 7 to 14 days. Your written quote confirms the timeline once we have seen what you need." },
      { q: "Is GoHighLevel HIPAA compliant?", a: "Not by default. HighLevel sells a HIPAA add-on for $297/month that includes a Business Associate Agreement, and it can't be switched off once it's on. If you plan to collect symptoms or insurance details in GHL, decide this with your compliance adviser before launch. We are not a compliance firm." },
      { q: "Is GoHighLevel worth it for a chiropractor?", a: "It makes sense if you pay for leads or run a new patient offer and follow up by hand. If you only need online booking for existing patients, your practice software may already do that." },
      { q: "Does GoHighLevel replace my practice software?", a: "No. GHL is a CRM and marketing tool. Keep your practice software for clinical notes and billing." },
      { q: "Can it follow up with Facebook leads automatically?", a: "Yes. We connect your Facebook lead forms to GHL, and a workflow texts each new lead. Our guide on [why ad leads go cold](/guides/gohighlevel-ad-leads-not-converting) explains what usually breaks." },
      { q: "Can we text new patients?", a: "Yes. Texting US numbers needs an approved A2P 10DLC registration first. Our free [A2P 10DLC checklist](/resources/a2p-10dlc-checklist) shows what gets checked, and we help with the registration as part of the setup." },
      { q: "Can we set up GoHighLevel ourselves?", a: "Yes, if someone has the time to learn it. Our [setup guide](/guides/how-to-set-up-gohighlevel) covers the steps in order." },
      { q: "What support do we get after launch?", a: "The first 14 days after launch include free changes, and if anything we built breaks within 90 days of launch, we repair it free. For new requests, the GHL Care Plan covers up to 5 requests a month for $297/month." },
    ],
    realAccounts:
      "A chiropractic clinic was getting Facebook leads for a $49 new patient offer, with no consistent way to follow up. We built a text sequence that starts when someone submits the lead form. The first text asks about their condition and when they could come in. If they don't reply, up to four more go out: one offers to hold a spot that week, one asks if insurance is the issue, and the last checks in before closing their file. We also worked on the booking emails. Staff now have fewer leads to message by hand, and the appointment setters know what to ask before they book someone.",
    relatedGuides: ["gohighlevel-ad-leads-not-converting", "gohighlevel-missed-call-text-back", "how-to-set-up-a2p-10dlc-gohighlevel"],
    related: ["ghl-setup", "automation", "integrations"],
  },
  {
    slug: "migrations",
    path: "/services/migrations",
    name: "Migrations",
    symptom: "Moving to GHL from another platform",
    h1: "GoHighLevel Migration Service",
    metaTitle: "GoHighLevel Migration Service | From $997 | FixGHL",
    metaDescription:
      "Move to GoHighLevel from ClickFunnels, Wix, Kajabi or HubSpot. From $997, live in 2–3 weeks: funnels, pages, contacts and automations rebuilt in GHL.",
    answer:
      "A migration to GoHighLevel moves your contacts, pages, funnels, automations and integrations from another platform into GHL. We plan what moves and what gets rebuilt, migrate in a set order, test before the switch, and keep the old system available until the new one is proven. We handle ClickFunnels, Wix, Kajabi and HubSpot.",
    fragment: "pipeline",
    problems: [
      "You are paying for three tools that GHL could replace, but the move feels risky.",
      "You tried importing contacts and the tags, custom fields or opt-in status did not come across.",
      "Your funnels are live and earning, so they cannot go down during the move.",
      "Automations from the old platform have no direct equivalent in GHL.",
    ],
    included: [
      { title: "A migration map", body: "Every asset listed with how it moves: imported, rebuilt or retired. You approve it before we start." },
      { title: "Contacts and data", body: "Contacts imported with custom fields, tags and source preserved, plus a migration tag on every record for checking." },
      { title: "Pages and funnels", body: "Pages imported where GHL supports it and rebuilt where it does not, matched to the original design and checked on mobile." },
      { title: "Automations and cut-over", body: "Sequences and automations rebuilt as GHL workflows, then a planned switch of domains and forms with a rollback path." },
    ],
    process: commonProcess("Migrate and test"),
    timeline: "",
    questions: [
      { q: "What will not come across automatically?", a: "We tell you in the migration map before any work starts. Automations, email sequences and some page types usually need rebuilding." },
      { q: "Will my site go down during the move?", a: "We build and test in GHL while the old platform stays live, then switch domains in a planned window." },
      { q: "How do you check nothing was lost?", a: "We compare record counts and sample contacts between the two systems, and test every form and booking path before cut-over." },
    ],
    faqs: [
      { q: "Which platforms can you migrate to GoHighLevel?", a: "We migrate from ClickFunnels, Wix, Kajabi and HubSpot, and from other CRMs and funnel builders after a scoping call." },
      { q: "Do you work with businesses in the United States?", a: "Yes. We work remotely with businesses in the US, as well as the UK, the EU and the Middle East. Calls are online, and the work is done inside your own GoHighLevel account." },
      { q: "Can you migrate contacts without losing tags and custom fields?", a: "Yes. We create the custom fields in GHL first, map every column, and tag each import batch so it can be checked afterwards." },
      { q: "Do I need to cancel my old platform first?", a: "No. Keep it running until the new account is tested and live. We tell you when it is safe to cancel." },
    ],
    relatedGuides: ["migrate-clickfunnels-to-gohighlevel"],
    related: ["ghl-setup", "funnels-websites", "automation"],
  },
  {
    slug: "clickfunnels-to-ghl",
    path: "/services/migrations/clickfunnels-to-ghl",
    parent: "migrations",
    name: "ClickFunnels to GHL",
    symptom: "Moving from ClickFunnels",
    h1: "ClickFunnels to GoHighLevel Migration Service",
    metaTitle: "ClickFunnels to GoHighLevel Migration Service | From $997 | FixGHL",
    metaDescription:
      "We move your funnels, checkout, contacts, sequences and members area from ClickFunnels to GoHighLevel. From $997, live in 2–3 weeks, tested before launch.",
    answer:
      "A ClickFunnels to GoHighLevel migration moves your funnel pages, contacts, products and follow-up sequences into GHL. Some pages can be imported by URL; the rest, plus automations and checkout, are rebuilt. We plan each asset, keep ClickFunnels live during the build and switch domains once everything is tested.",
    guarantee: "50% to start, 50% once it's live and you've approved it. 14 days of free changes after launch, then a 90-day build guarantee.",
    minPrice: 997,
    fragment: "funnel",
    problems: [
      "Your ClickFunnels bill has grown and GHL would cover the CRM, email and calendar too.",
      "Your funnels use order bumps and upsells that need rebuilding with care.",
      "Email sequences live in ClickFunnels and would stop when the account closes.",
      "Your members area lives in ClickFunnels, and GHL's funnel importer does not bring it across.",
    ],
    included: [
      { title: "Funnel pages", body: "Pages imported with GHL's ClickFunnels importer where it works, rebuilt where it does not, and checked on mobile." },
      { title: "Checkout and products", body: "Products, order forms, bumps and upsells rebuilt with your Stripe account connected to GHL." },
      { title: "Contacts and sequences", body: "Contacts exported and imported with tags and fields mapped, and email sequences rebuilt as workflows." },
      { title: "Domain cut-over", body: "Your domain moved to GHL in a planned window, with redirects for any changed URLs." },
    ],
    moves: [
      { item: "Funnel pages", how: "We list every funnel and page first, then bring the funnels in with HighLevel's import from ClickFunnels. Pages that do not come across cleanly are rebuilt, then checked on mobile. [HighLevel: ClickFunnels to HighLevel migration guide](https://help.gohighlevel.com/support/solutions/articles/155000003389-clickfunnels-to-highlevel-migration-guide-)" },
      { item: "Order bumps", how: "Rebuilt on GHL's two-step order form, which supports order bumps, then tested with a purchase. [HighLevel: two-step order form](https://help.gohighlevel.com/support/solutions/articles/48000980307)" },
      { item: "Upsells and downsells", how: "Rebuilt as steps in the GHL funnel and tested end to end with a test purchase, as HighLevel's migration guide recommends. [HighLevel: ClickFunnels migration guide](https://help.gohighlevel.com/support/solutions/articles/155000003389-clickfunnels-to-highlevel-migration-guide-)" },
      { item: "Products", how: "Exported from ClickFunnels as a CSV and imported under Payments > Products, or imported from Stripe. [HighLevel: ClickFunnels migration guide](https://help.gohighlevel.com/support/solutions/articles/155000003389-clickfunnels-to-highlevel-migration-guide-)" },
      { item: "Stripe", how: "Your Stripe account connected to the GHL sub-account under Payments > Integrations. Existing recurring prices can be imported from Stripe instead of recreated. [HighLevel: connect Stripe](https://help.gohighlevel.com/support/solutions/articles/48000981400-how-to-connect-stripe-to-your-sub-account) · [import products from Stripe](https://help.gohighlevel.com/support/solutions/articles/48001202184-import-products-price-from-stripe)" },
      { item: "Contacts", how: "Exported from ClickFunnels as a CSV and bulk imported, with counts and sample records checked against the original. [HighLevel: import contacts from a CSV](https://help.gohighlevel.com/support/solutions/articles/155000004432-importing-contacts-using-a-csv-file)" },
      { item: "Tags", how: "Kept with each contact. GHL's CSV import can tag the contacts it imports, so we import tag groups in separate batches where needed. [HighLevel: import contacts from a CSV](https://help.gohighlevel.com/support/solutions/articles/155000004432-importing-contacts-using-a-csv-file)" },
      { item: "Custom fields", how: "ClickFunnels 2.0 custom attributes become GHL custom fields. GHL only maps a CSV column to a field that already exists, so we create the fields before the import. [HighLevel: import contacts from a CSV](https://help.gohighlevel.com/support/solutions/articles/155000004432-importing-contacts-using-a-csv-file)" },
      { item: "Email sequences", how: "Documented with their triggers, content and timing, then rebuilt as GHL workflows with the Send Email action. Broadcasts become email campaigns. [HighLevel: ClickFunnels migration guide](https://help.gohighlevel.com/support/solutions/articles/155000003389-clickfunnels-to-highlevel-migration-guide-)" },
      { item: "Automations", how: "Each ClickFunnels workflow rebuilt as a GHL workflow with the matching trigger, then tested with fresh contacts." },
      { item: "Courses and memberships", how: "Members areas do not import with the funnel importer, so we rebuild each course in GHL Memberships, re-create member access and test access and completion tracking. [HighLevel: ClickFunnels to HighLevel migration guide](https://help.gohighlevel.com/support/solutions/articles/155000003389-clickfunnels-to-highlevel-migration-guide-)" },
      { item: "Domains and 301 redirects", how: "Your domain connected to GHL in a planned window. Any URL that changes gets a 301 redirect, so old links and search traffic land on the right page. [HighLevel: 301 URL redirects](https://help.gohighlevel.com/support/solutions/articles/48001202713-how-to-setup-301-url-redirects)" },
      { item: "Tracking pixels", how: "Page-level and site-wide tracking code added again in GHL and checked on every page. GHL leaves page-level tracking code off copied pages, so we never rely on copies. [HighLevel: add tracking code](https://help.gohighlevel.com/support/solutions/articles/48000980311-add-tracking-code-script-to-funnels-and-websites)" },
      { item: "A/B tests", how: "Test results stay in ClickFunnels, so we record them first. The winning page becomes the control, and any test you still want runs again with GHL's split testing, which is on every plan. [HighLevel: split testing in funnels](https://help.gohighlevel.com/support/solutions/articles/48001230918-split-testing-in-funnels)" },
    ],
    process: commonProcess("Migrate and test"),
    weeks: [
      { stage: "Week 1", body: "We list every funnel, page, product, sequence and integration, export your contacts and products, connect Stripe and import or rebuild the funnel pages." },
      { stage: "Week 2", body: "We rebuild checkout with bumps, upsells and downsells, turn each email sequence and automation into a GHL workflow, and rebuild courses and the members area." },
      { stage: "Week 3", body: "We run test purchases and test contacts through everything, then move the domain, add 301 redirects and check every old link. ClickFunnels stays live until the switch." },
    ],
    youSend: [
      "A login or team access to your ClickFunnels account",
      "A user on your GoHighLevel sub-account",
      "Access to connect your Stripe account",
      "Access to your domain's DNS",
      "A list of the funnels, products and sequences you still use",
    ],
    youGet: [
      "Every funnel page live in GHL and checked on mobile",
      "Checkout, bumps and upsells tested with test purchases",
      "Contacts imported with their tags and custom fields, with counts checked",
      "Email sequences and automations rebuilt as workflows and tested",
      "301 redirects for every changed URL",
      "A recorded walkthrough of your new setup",
      "14 days of free changes after launch, then a 90-day build guarantee",
    ],
    timeline: "",
    questions: [
      { q: "Can GHL import my ClickFunnels pages directly?", a: "GHL can import some pages by URL. Results vary by page and ClickFunnels version, so we test the import and rebuild pages that do not come across cleanly." },
      { q: "What happens to my order bumps and upsells?", a: "We rebuild them in GHL's order forms and one-click upsells, then run test purchases before going live." },
    ],
    faqs: [
      { q: "How much does a ClickFunnels to GoHighLevel migration cost?", a: "Our migrations start at $997 for a fixed price agreed before we start. Accounts with many funnels, products or a large members area cost more, and you get the full price in writing after the call. You pay 50% to start and 50% once it's live and you've approved it. [See our full pricing page](/pricing)" },
      { q: "Do you work with businesses in the United States?", a: "Yes. We work remotely with businesses in the US, as well as the UK, the EU and the Middle East. Calls are online, and the work is done inside your own GoHighLevel account." },
      { q: "How long does a ClickFunnels to GHL migration take?", a: "Most go live in 2 to 3 weeks. The number of funnels, products, sequences and courses sets the timeline, and your written quote confirms it." },
      { q: "Will my funnels go down during the migration?", a: "We plan for no downtime. ClickFunnels stays live while we build in GHL, and the domain moves in a planned window once everything is tested. DNS changes can take a while to reach everyone, so we pick a quiet time." },
      { q: "Will I lose my ClickFunnels contacts?", a: "No. We export them with their tags and custom fields, import them into GHL and check counts and samples against the original." },
      { q: "Does it matter if I'm on ClickFunnels 2.0 or ClickFunnels Classic?", a: "HighLevel's ClickFunnels importer works with funnels from both versions, one funnel step at a time. The two versions export contacts and products from different menus, so we plan the export steps for your version on the call." },
      { q: "Can you move my ClickFunnels membership or courses?", a: "Yes, but they are rebuilt. ClickFunnels members areas do not import with the funnel importer, so we recreate each course in GHL Memberships, set up member access and test it before members are moved." },
      { q: "Will I lose my Google rankings?", a: "We keep your URLs where we can and add a 301 redirect for every one that changes, then check each old link before the switch. That keeps old links and search traffic landing on live pages. We can't promise rankings, because search engines decide those." },
      { q: "What happens to my Stripe subscriptions?", a: "Subscriptions are billed by your payment processor, not by your funnel pages. With your Stripe account connected to GHL, existing recurring prices can be imported from Stripe. We check on the call where each subscription runs, and the quote says whether it stays as it is or customers move to a GHL order form." },
      { q: "Can GoHighLevel do order bumps and upsells?", a: "Yes. GHL's two-step order form supports order bumps, and upsells and downsells are rebuilt as funnel steps. We test every path with a test purchase before launch." },
      { q: "Do my email sequences move automatically?", a: "No. Sequences and automations are rebuilt as GHL workflows. We copy over your emails and timing, then test each workflow with fresh contacts." },
    ],
    relatedGuides: ["migrate-clickfunnels-to-gohighlevel"],
    related: ["migrations", "funnels-websites", "automation"],
  },
  {
    slug: "wix-to-ghl",
    path: "/services/migrations/wix-to-ghl",
    parent: "migrations",
    name: "Wix to GHL",
    symptom: "Moving from Wix",
    h1: "Wix to GoHighLevel migration",
    metaTitle: "Wix to GoHighLevel Migration | FixGHL",
    metaDescription:
      "Rebuild your Wix site in GoHighLevel with forms, bookings and contacts in the CRM, plus redirects that keep your search traffic. Free 30-minute call.",
    answer:
      "A Wix to GoHighLevel migration rebuilds your Wix website in GHL's site builder and connects every form and booking to the CRM. Wix pages cannot be imported directly, so we rebuild them, move your contacts, and set up 301 redirects so pages that rank in search keep their traffic.",
    fragment: "funnel",
    problems: [
      "Your Wix site collects leads, but they sit in a Wix inbox instead of your CRM.",
      "You run bookings in Wix and follow-up in another tool.",
      "You rank in Google for some pages and cannot afford to lose that traffic in the move.",
    ],
    included: [
      { title: "Site rebuild", body: "Your pages rebuilt in GHL, matched to the current design or refreshed, and checked on mobile." },
      { title: "Forms and bookings", body: "Every form and booking connected to GHL contacts, pipelines and workflows." },
      { title: "SEO preservation", body: "Page titles, descriptions and URLs carried over, with 301 redirects for anything that changes." },
      { title: "Contacts", body: "Wix contacts exported and imported with fields and tags mapped." },
    ],
    moves: [
      { item: "Pages", how: "Rebuilt in the GHL site builder" },
      { item: "Blog posts", how: "Moved into GHL blogs, with URLs redirected where they change" },
      { item: "Contacts", how: "CSV export and import with mapped fields" },
      { item: "Bookings", how: "Rebuilt as GHL calendars with reminders" },
      { item: "Search rankings", how: "Kept with matching metadata and 301 redirects" },
    ],
    process: commonProcess("Rebuild and test"),
    timeline: "",
    questions: [
      { q: "Will I lose my Google rankings?", a: "Rankings are protected by keeping URLs where possible, carrying over titles and descriptions, and redirecting every changed URL. We give you the redirect list." },
      { q: "Can my site look the same?", a: "Yes. We can match the current design, or refresh it during the rebuild if you prefer." },
    ],
    faqs: [
      { q: "Can GoHighLevel import a Wix website?", a: "No direct import exists, so we rebuild the pages in GHL. That also lets us connect every form to the CRM properly." },
      { q: "Do you move Wix blog posts?", a: "Yes. We move posts into GHL blogs and redirect old URLs where they change." },
    ],
    relatedGuides: ["ghl-workflow-not-triggering"],
    related: ["migrations", "funnels-websites", "ghl-setup"],
  },
  {
    slug: "kajabi-to-ghl",
    path: "/services/migrations/kajabi-to-ghl",
    parent: "migrations",
    name: "Kajabi to GHL",
    symptom: "Moving from Kajabi",
    h1: "Kajabi to GoHighLevel migration",
    metaTitle: "Kajabi to GoHighLevel Migration | FixGHL",
    metaDescription:
      "Move courses, members, offers and email sequences from Kajabi to GoHighLevel without locking students out. Planned and tested by FixGHL.",
    answer:
      "A Kajabi to GoHighLevel migration moves your courses, members, offers and email sequences into GHL memberships and workflows. We rebuild course structure, re-create member access so students keep what they paid for, connect payments, and switch over on a planned date with members told in advance.",
    fragment: "pipeline",
    problems: [
      "You run courses in Kajabi but your sales follow-up lives elsewhere.",
      "Moving students feels risky because they paid for access.",
      "Kajabi email sequences and pipelines need equivalents in GHL.",
    ],
    included: [
      { title: "Courses and memberships", body: "Course structure, lessons and media moved into GHL memberships." },
      { title: "Member access", body: "Members imported with the right offers granted, and a welcome email with new login steps." },
      { title: "Offers and payments", body: "Offers rebuilt with your payment provider connected, tested with real transactions." },
      { title: "Email and automations", body: "Sequences and automations rebuilt as GHL workflows." },
    ],
    moves: [
      { item: "Courses and lessons", how: "Rebuilt in GHL memberships, with video re-hosted or re-linked" },
      { item: "Members", how: "Imported with offer access granted" },
      { item: "Offers and checkout", how: "Rebuilt and connected to your payment provider" },
      { item: "Email sequences", how: "Rebuilt as GHL workflows" },
      { item: "Active subscriptions", how: "Planned case by case, depending on your payment provider" },
    ],
    process: commonProcess("Migrate and test"),
    timeline: "",
    questions: [
      { q: "Will my students lose access?", a: "No. We grant access in GHL before the switch and send members their new login steps on the date you choose." },
      { q: "What about recurring payments?", a: "That depends on your payment provider and how subscriptions were set up in Kajabi. We check it on the call and plan around it." },
    ],
    faqs: [
      { q: "Can GoHighLevel host online courses like Kajabi?", a: "Yes. GHL memberships support courses, lessons, drip content and member logins." },
      { q: "Do you move course videos?", a: "Yes. We re-host or re-link videos depending on where they are stored today." },
    ],
    relatedGuides: ["migrate-clickfunnels-to-gohighlevel"],
    related: ["migrations", "funnels-websites", "automation"],
  },
  {
    slug: "hubspot-to-ghl",
    path: "/services/migrations/hubspot-to-ghl",
    parent: "migrations",
    name: "HubSpot to GHL",
    symptom: "Moving from HubSpot",
    h1: "HubSpot to GoHighLevel Migration Service",
    metaTitle: "HubSpot to GoHighLevel Migration | From $997 | FixGHL",
    metaDescription:
      "HubSpot to GoHighLevel migration from $997: up to 5,000 contacts, 2 pipelines and 5 workflows rebuilt and tested. Fixed price, live in 2–3 weeks.",
    answer:
      "A HubSpot to GoHighLevel migration moves your contacts, companies, deals, pipelines and notes into GHL and rebuilds your workflows there. From $997, ours covers up to 5,000 contacts, 2 pipelines and 5 workflows. HubSpot stays live until everything is tested, and most moves take 2 to 3 weeks.",
    guarantee: "50% to start, 50% once it's live and you've approved it. 14 days of free changes after launch, then a 90-day build guarantee.",
    minPrice: 997,
    fragment: "pipeline",
    problems: [
      "Your HubSpot bill has grown, and your team uses a small part of what you pay for.",
      "Your HubSpot renewal is coming up and you don't want to pay for another term.",
      "Your workflows live in HubSpot, and HighLevel's importer does not bring them across.",
      "Deals need to arrive in the right stage, with their value and contact attached.",
    ],
    included: [
      { title: "Up to 5,000 contacts", body: "Imported with their tags and custom fields. We map each HubSpot property you use to a GHL custom field and leave out the ones you don't." },
      { title: "Up to 2 pipelines", body: "Your deal pipelines and stages set up in GHL, with each deal imported as an opportunity in the matching stage." },
      { title: "Up to 5 standard workflows", body: "Each one rebuilt in GHL and tested with test contacts. A standard workflow is one automation with one job, such as a new lead follow-up or a deal stage reminder." },
      { title: "Data checks and testing", body: "We compare record counts and sample records with HubSpot, then run test contacts through your forms, workflows and pipelines before you switch." },
      { title: "Support after launch", body: "You get 14 days of free changes, then a 90-day build guarantee: if something we built breaks, we repair it free." },
      { title: "What costs more", body: "More contacts, pipelines or workflows than this, landing pages, funnels, and A2P 10DLC registration for US texting. We price them on the call and put them in your quote." },
    ],
    moves: [
      { item: "Contacts", how: "Brought in with HighLevel's HubSpot importer or a CSV, then checked against the HubSpot counts. [HighLevel: import HubSpot data](https://help.gohighlevel.com/support/solutions/articles/155000007947-import-data-from-hubspot)" },
      { item: "Properties", how: "Mapped to GHL custom fields. HubSpot calculated fields arrive as plain text, so we rebuild the ones you still need. [HighLevel: import HubSpot data](https://help.gohighlevel.com/support/solutions/articles/155000007947-import-data-from-hubspot)" },
      { item: "Companies", how: "Imported as GHL companies, with the links to their contacts checked after the import." },
      { item: "Deals", how: "Imported as opportunities with their pipeline and stage. The importer skips any deal without a contact, so we find and fix those first." },
      { item: "Notes and tasks", how: "Imported with the record they belong to. Recurring tasks are not supported, so we set those up again in GHL." },
      { item: "Past emails", how: "Imported as read-only, so your team can still see the conversation." },
      { item: "Record owners", how: "Matched to your GHL users and checked after the import." },
      { item: "Files", how: "Attached files can stop a record from importing, so we list them first and move the ones you need by hand." },
      { item: "Workflows and sequences", how: "Rebuilt as GHL workflows, because HubSpot workflows cannot be imported. We write out each trigger, wait and message before we build." },
      { item: "Forms and meeting links", how: "Rebuilt as GHL forms and calendars where your quote includes them, then swapped on your website." },
      { item: "Reports and custom objects", how: "Not covered by the importer. We record what you use on the call and tell you what GHL can do instead." },
    ],
    process: commonProcess("Migrate and test"),
    weeks: [
      { stage: "Week 1", body: "We list every property, pipeline, workflow and form you still use, set up the custom fields and pipelines in GHL, and run a small test import." },
      { stage: "Week 2", body: "We run the full import, check counts and sample records against HubSpot, and rebuild your workflows in GHL." },
      { stage: "Week 3", body: "We test everything with test contacts, bring over records that changed since the first import, and move your team across. HubSpot stays live until you approve the switch." },
    ],
    youSend: [
      "A user login to your HubSpot account that can export data",
      "A user on your GoHighLevel sub-account",
      "A list of the pipelines, workflows and forms you still use",
      "Your HubSpot renewal date",
    ],
    youGet: [
      "Contacts, companies, deals, notes and tasks in GHL, with counts checked",
      "Your pipelines and custom fields set up and in use",
      "Up to 5 workflows rebuilt, tested and named clearly",
      "A list of anything that did not move, and why",
      "A recorded walkthrough of your new setup",
      "14 days of free changes after launch, then a 90-day build guarantee",
    ],
    realAccounts:
      "One business we worked with moved from HubSpot to cut its software bill and run everything from one place. Contacts and pipelines could be imported, but every HubSpot workflow had to be rebuilt from scratch. What helped most was learning how the business actually ran before we built anything, instead of copying everything across as it was.",
    timeline: "",
    questions: [
      { q: "Can deal history come across?", a: "Deals keep their pipeline and stage, and their notes and tasks can be imported. Past emails arrive as read-only. We tell you on the call about anything in your account that can't move." },
      { q: "Will my team need training?", a: "You get a recorded walkthrough of the new account that your team can watch again whenever they need it." },
    ],
    faqs: [
      { q: "How much does a HubSpot to GoHighLevel migration cost?", a: "Ours starts at $997. That covers up to 5,000 contacts, 2 pipelines and 5 standard workflows, with testing. Bigger accounts cost more, and you get the full fixed price in writing after the call. [See our full pricing page](/pricing)" },
      { q: "Do you work with businesses in the United States?", a: "Yes. We work remotely with businesses in the US, as well as the UK, the EU and the Middle East. Calls are online, and the work is done inside your own GoHighLevel account." },
      { q: "How long does a HubSpot to GoHighLevel migration take?", a: "Most go live in 2 to 3 weeks. The number of workflows and the state of your data set the timeline, and your written quote confirms it." },
      { q: "Do HubSpot workflows transfer to GoHighLevel?", a: "No. HighLevel's HubSpot importer covers records such as contacts, deals and notes, and workflows are not on its list. We rebuild each one in GHL and test it." },
      { q: "Will I lose any contacts or deals?", a: "We check for that before you switch. We compare the counts in GHL with HubSpot, look at sample records, and fix anything missing while HubSpot is still live." },
      { q: "When should I start if my HubSpot renewal is coming up?", a: "Start at least 6 weeks before the renewal date. That leaves time for the move, a few days of running both, and HubSpot's notice period, which you should check in your contract." },
      { q: "Can I move from HubSpot to GoHighLevel myself?", a: "Yes, if your account is simple. HighLevel's importer is built in and handles the records. The slower part is rebuilding the workflows and checking the data, and that is the part we take on for you." },
      { q: "Is GoHighLevel a replacement for HubSpot?", a: "For many small teams, yes: GHL covers CRM, pipelines, email, SMS, calendars and funnels. Teams that depend on HubSpot's reporting or enterprise features should check fit first." },
    ],
    relatedGuides: ["is-gohighlevel-a-good-crm"],
    related: ["migrations", "automation", "integrations"],
  },
  {
    slug: "automation",
    path: "/services/automation",
    name: "Workflows & automation",
    symptom: "Follow-up and workflows that run on their own",
    h1: "GoHighLevel workflows and automation",
    metaTitle: "GoHighLevel Workflow Automation Service | FixGHL",
    metaDescription:
      "Lead follow-up, booking reminders, no-show recovery and pipeline automation built in GoHighLevel workflows, tested and documented. Free 30-minute call.",
    answer:
      "GHL automation is our service for designing and building GoHighLevel workflows that follow up with leads, confirm and remind bookings, recover no-shows and move opportunities through your pipeline. We map the logic with you first, build it with clean naming, and test every branch with real contacts before it goes live.",
    fragment: "workflow",
    problems: [
      "New leads wait hours for a reply because follow-up is manual.",
      "Booked calls do not show up, and nobody follows up with them.",
      "Workflows have grown into a tangle that nobody wants to touch.",
      "Opportunities sit in the wrong stage because moves are manual.",
    ],
    included: [
      { title: "Logic mapping", body: "Each automation written out as trigger, conditions and actions before we build, so you approve what it will do." },
      { title: "Workflow build", body: "Workflows built with clear names, folders and notes, using If/Else, waits and goal events where they fit." },
      { title: "Testing", body: "Every branch tested with test contacts, including the edge cases: missing phone, duplicate contact, reschedules." },
      { title: "Clean-up", body: "Old or duplicate workflows found, documented and retired, if you want the account tidied." },
    ],
    process: commonProcess("Build and test"),
    timeline: "",
    questions: [
      { q: "Will I be able to edit the workflows myself?", a: "Yes. We name and document every workflow so your team can change copy, timings and branches safely." },
      { q: "Do you use AI features?", a: "Where they fit. We can set up Conversation AI for replies and qualification, with guardrails and a handoff to a person." },
    ],
    faqs: [
      { q: "What can GoHighLevel workflows automate?", a: "Lead follow-up by SMS and email, booking confirmations and reminders, pipeline moves, task creation, tagging, internal notifications and webhooks to other tools." },
      { q: "Can you clean up an existing mess of workflows?", a: "Yes. We audit what is running, find duplicates and conflicts, and consolidate them into a smaller set that is documented." },
    ],
    relatedGuides: ["ghl-workflow-not-triggering"],
    related: ["ghl-fixes", "integrations", "ghl-setup"],
  },
  {
    slug: "funnels-websites",
    path: "/services/funnels-websites",
    name: "Funnels & websites",
    symptom: "A funnel or website built in GHL",
    h1: "Funnels and websites in GoHighLevel",
    metaTitle: "GoHighLevel Funnels & Website Builds | FixGHL",
    metaDescription:
      "Fast, mobile-first funnels and websites built in GoHighLevel, connected to your CRM, calendar and payments from the first form. Free 30-minute call.",
    answer:
      "Our funnels and websites service builds sales funnels, landing pages and full websites inside GoHighLevel. Every page is designed for phones first, loads quickly, and connects to your CRM so each form, booking and purchase creates a contact and starts the right workflow.",
    fragment: "funnel",
    problems: [
      "Your funnel looks fine on desktop and breaks on a phone.",
      "Form submissions do not create contacts or trigger follow-up.",
      "Pages load slowly because of oversized images and scripts.",
      "Your checkout is on a separate tool from your CRM.",
    ],
    included: [
      { title: "Page design and build", body: "Pages designed for phones first and built in the GHL funnel or website builder." },
      { title: "CRM connection", body: "Every form, survey, calendar and order form mapped to contacts, tags and workflows." },
      { title: "Checkout", body: "Order forms, bumps and upsells connected to your payment provider and tested." },
      { title: "Speed and tracking", body: "Compressed images, minimal scripts, and analytics events on the actions that matter." },
    ],
    process: commonProcess("Design and build"),
    timeline: "",
    questions: [
      { q: "Do you write the copy?", a: "We can write it or work from yours. The quote states which." },
      { q: "Will the pages be fast on mobile?", a: "We build for phones first and check every page on a phone before handover." },
    ],
    faqs: [
      { q: "Is GoHighLevel good for websites, or only funnels?", a: "GHL has both a funnel builder and a website builder with blogs. For most service businesses, it can host the whole site." },
      { q: "Can you connect my funnel to Stripe?", a: "Yes. We connect Stripe to GHL and test the checkout with real transactions before launch." },
    ],
    relatedGuides: ["migrate-clickfunnels-to-gohighlevel"],
    related: ["ghl-setup", "migrations", "integrations"],
  },
  {
    slug: "saas-white-label",
    path: "/services/saas-white-label",
    name: "SaaS mode & white-label",
    symptom: "Reselling GHL under your own brand",
    h1: "GoHighLevel SaaS mode and white-label setup",
    metaTitle: "GoHighLevel SaaS Mode & White-Label Setup | FixGHL",
    metaDescription:
      "Set up GoHighLevel SaaS mode: plans, Stripe rebilling, snapshots, a white-label app domain and client onboarding. Built by FixGHL. Free 30-minute call.",
    answer:
      "SaaS mode lets a GoHighLevel agency sell sub-accounts under its own brand, with plans, pricing and Stripe billing handled automatically. We configure SaaS plans and rebilling, build the snapshot each plan loads, white-label the app domain and set up the onboarding a new client goes through.",
    fragment: "saas",
    problems: [
      "You are on the Founder (formerly Agency Pro) plan but SaaS mode is still switched off.",
      "Plans, trials and rebilling settings are confusing to set up.",
      "New clients get an empty sub-account instead of a ready-built one.",
      "Your clients see the HighLevel brand where you want yours.",
    ],
    included: [
      { title: "SaaS configuration", body: "Plans, prices, trials and feature access set up and connected to your Stripe account." },
      { title: "Rebilling", body: "Phone, email and AI usage rebilling configured with the markup you choose." },
      { title: "Snapshots", body: "The snapshot each plan loads, built with custom values so it adapts to every client." },
      { title: "White-label and onboarding", body: "Your app domain and branding, plus the signup flow and welcome workflow for new clients." },
    ],
    process: commonProcess("Configure and test"),
    timeline: "",
    questions: [
      { q: "Which GHL plan do I need for SaaS mode?", a: "SaaS mode is part of the Founder plan, as listed in October 2026. Check HighLevel's pricing page for current plans before you upgrade." },
      { q: "Will you build the snapshot too?", a: "Yes, if you want one. A SaaS plan works best when every new sub-account starts with a working build." },
    ],
    faqs: [
      { q: "What is GoHighLevel SaaS mode?", a: "SaaS mode lets an agency sell GHL sub-accounts as its own software, with plans, Stripe billing and usage rebilling managed inside GHL." },
      { q: "Can my clients see that it is GoHighLevel?", a: "With white-labeling, clients log in on your domain with your branding. Some system emails and links may still need configuring." },
    ],
    relatedGuides: ["gohighlevel-saas-mode", "ghl-emails-going-to-spam"], // the SaaS mode guide shows once it is published
    related: ["ghl-setup", "automation", "integrations"],
  },
  {
    slug: "integrations",
    path: "/services/integrations",
    name: "Integrations",
    symptom: "GHL connected to the rest of your tools",
    h1: "GoHighLevel integrations",
    metaTitle: "GoHighLevel Integrations: Stripe, Zapier, Make, n8n | FixGHL",
    metaDescription:
      "Connect GoHighLevel to Stripe, Zapier, Make, n8n, ManyChat and custom APIs with tested, logged webhooks. Book a free 30-minute call with FixGHL.",
    answer:
      "Our integrations service connects GoHighLevel to the rest of your stack: Stripe, Zapier, Make, n8n, ManyChat, webhooks and custom APIs. We choose the simplest reliable connection, map the data both ways, add error handling so failures are visible, and document every connection.",
    fragment: "integrations",
    problems: [
      "Payments in Stripe do not update the contact or opportunity in GHL.",
      "A Zapier or Make scenario fails silently and leads go missing.",
      "ManyChat leads never reach your GHL pipeline.",
      "You need data from GHL in another system through the API.",
    ],
    included: [
      { title: "Connection design", body: "The simplest reliable route for each connection: native integration, webhook, automation platform or API." },
      { title: "Field mapping", body: "Data mapped field by field, with duplicate handling and a test record for each path." },
      { title: "Error handling", body: "Failures logged and alerted, so a broken connection gets noticed the same day." },
      { title: "Documentation", body: "Each connection written up: what triggers it, what it sends and where to check it." },
    ],
    process: commonProcess("Connect and test"),
    timeline: "",
    questions: [
      { q: "Should I use Zapier, Make or n8n?", a: "It depends on volume, budget and who maintains it. We recommend one on the call and explain the trade-off." },
      { q: "Can you build against the GHL API directly?", a: "Yes, when a native integration or webhook is not enough, and our guide to the [GoHighLevel API key](/guides/gohighlevel-api-key) explains what replaced it." },
    ],
    faqs: [
      { q: "Can GoHighLevel connect to Stripe?", a: "Yes. GHL has a native Stripe integration for payments, and we can add webhooks for events it does not cover." },
      { q: "Does GoHighLevel work with ManyChat?", a: "Yes, through webhooks or an automation platform. We map ManyChat subscribers to GHL contacts and tags." },
    ],
    relatedGuides: ["gohighlevel-api-key", "ghl-workflow-not-triggering"],
    related: ["automation", "ghl-fixes", "saas-white-label"],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug)!;
export const topServices = services.filter((s) => !s.parent);
export const migrationServices = services.filter((s) => s.parent === "migrations");
