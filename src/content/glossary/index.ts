import type { TermMeta } from "../types";

const u = "2026-10-26";

export const terms: TermMeta[] = [
  {
    slug: "sub-account",
    term: "Sub-account",
    metaTitle: "What Is a Sub-Account in GoHighLevel? | FixGHL",
    description: "A GoHighLevel sub-account is the workspace for one business: its contacts, calendars, workflows, funnels and settings. Definition and examples.",
    definition: "A sub-account is the GoHighLevel workspace for a single business. It holds that business's contacts, conversations, calendars, pipelines, workflows, funnels and settings. Agencies create one sub-account per client.",
    updated: u,
    related: [{ href: "/guides/what-is-gohighlevel", label: "What is GoHighLevel? A plain-English guide", note: "Guide" }, { href: "/services/ghl-setup", label: "GHL account setup", note: "Service" }, { href: "/glossary/agency-vs-location", label: "Agency vs location", note: "Term" }, { href: "/glossary/snapshot", label: "Snapshot", note: "Term" }],
  },
  {
    slug: "snapshot",
    term: "Snapshot",
    metaTitle: "What Is a GoHighLevel Snapshot? | FixGHL",
    description: "A GoHighLevel snapshot copies a sub-account's build (workflows, funnels, calendars, custom values) so it can be loaded into other sub-accounts.",
    definition: "A snapshot is a saved copy of a sub-account's build that can be loaded into other sub-accounts. It carries assets such as workflows, funnels, calendars, forms, custom fields and custom values, but not contacts, conversations or appointments.",
    updated: u,
    related: [{ href: "/guides/gohighlevel-snapshots", label: "GoHighLevel snapshots: what they are and how to import one", note: "Guide" }, { href: "/services/saas-white-label", label: "SaaS mode and white-label setup", note: "Service" }, { href: "/glossary/custom-values", label: "Custom values", note: "Term" }, { href: "/guides/gohighlevel-saas-mode", label: "GoHighLevel SaaS mode explained", note: "Guide" }],
  },
  {
    slug: "workflow",
    term: "Workflow",
    metaTitle: "What Is a Workflow in GoHighLevel? | FixGHL",
    description: "A GoHighLevel workflow is an automation: a trigger starts it, then actions such as emails, SMS, waits and pipeline moves run in order.",
    definition: "A workflow is GoHighLevel's automation builder. One or more triggers start it, and a sequence of actions runs for each contact who enters: sending email or SMS, waiting, branching with If/Else, updating fields or moving an opportunity.",
    updated: u,
    related: [{ href: "/guides/ghl-workflow-not-triggering", label: "GoHighLevel workflow not triggering: how to fix it", note: "Guide" }, { href: "/services/automation", label: "Workflows and automation", note: "Service" }, { href: "/glossary/trigger", label: "Trigger", note: "Term" }],
  },
  {
    slug: "trigger",
    term: "Trigger",
    metaTitle: "What Is a Trigger in GoHighLevel Workflows? | FixGHL",
    description: "A trigger is the event that enrolls a contact into a GoHighLevel workflow, such as a form submission, a booking or a tag being added. Filters narrow it.",
    definition: "A trigger is the event that enrolls a contact into a GoHighLevel workflow, for example a form submitted, an appointment booked, a tag added or an opportunity changing stage. Trigger filters narrow which events count.",
    updated: u,
    related: [{ href: "/guides/ghl-workflow-not-triggering", label: "GoHighLevel workflow not triggering: how to fix it", note: "Guide" }, { href: "/services/ghl-fixes", label: "GHL fixes and troubleshooting", note: "Service" }, { href: "/glossary/workflow", label: "Workflow", note: "Term" }],
  },
  {
    slug: "lc-email",
    term: "LC Email",
    metaTitle: "What Is LC Email in GoHighLevel? | FixGHL",
    description: "LC Email (LeadConnector Email) is GoHighLevel's built-in email sending service. How it works with dedicated sending domains, SPF and DKIM.",
    definition: "LC Email is LeadConnector Email, the built-in email sending service in GoHighLevel. Accounts can send from a shared domain or set up a dedicated sending domain with their own SPF and DKIM records for better deliverability.",
    updated: u,
    related: [{ href: "/guides/ghl-emails-going-to-spam", label: "GoHighLevel emails going to spam: causes and fixes", note: "Guide" }, { href: "/services/ghl-fixes", label: "GHL fixes and troubleshooting", note: "Service" }, { href: "/glossary/sub-account", label: "Sub-account", note: "Term" }],
  },
  {
    slug: "opportunity-pipeline",
    term: "Opportunity and pipeline",
    metaTitle: "Opportunities and Pipelines in GoHighLevel | FixGHL",
    description: "In GoHighLevel, an opportunity is a potential sale for a contact and a pipeline is the set of stages it moves through. Definitions and how to use them.",
    definition: "An opportunity is a potential sale linked to a contact, with a value and a status. A pipeline is the ordered set of stages an opportunity moves through, such as New lead, Booked, Won. Workflows can create and move opportunities automatically.",
    updated: u,
    related: [{ href: "/guides/ghl-workflow-not-triggering", label: "GoHighLevel workflow not triggering: how to fix it", note: "Guide" }, { href: "/services/automation", label: "Workflows and automation", note: "Service" }, { href: "/glossary/workflow", label: "Workflow", note: "Term" }],
  },
  {
    slug: "custom-values",
    term: "Custom values",
    metaTitle: "What Are Custom Values in GoHighLevel? | FixGHL",
    description: "Custom values are account-level variables in GoHighLevel, like business name or booking link, reused in emails, pages and workflows via merge fields.",
    definition: "Custom values are account-level variables in a GoHighLevel sub-account, such as the business name, phone number or booking link. They are inserted into emails, SMS, pages and workflows with merge fields, so one change updates every place they appear.",
    updated: u,
    related: [{ href: "/guides/what-is-gohighlevel", label: "What is GoHighLevel? A plain-English guide", note: "Guide" }, { href: "/services/ghl-setup", label: "GHL account setup", note: "Service" }, { href: "/glossary/snapshot", label: "Snapshot", note: "Term" }, { href: "/glossary/sub-account", label: "Sub-account", note: "Term" }],
  },
  {
    slug: "conversation-ai",
    term: "Conversation AI",
    metaTitle: "What Is Conversation AI in GoHighLevel? | FixGHL",
    description: "Conversation AI is GoHighLevel's AI agent that replies to messages on SMS, chat and social channels, and can book appointments or hand off.",
    definition: "Conversation AI is GoHighLevel's AI agent for replying to inbound messages on channels such as SMS, web chat and social DMs. It can answer questions from a knowledge base, qualify leads and book appointments, and can hand the conversation to a person.",
    updated: u,
    related: [{ href: "/guides/how-much-does-gohighlevel-cost", label: "How much does GoHighLevel cost per month?", note: "Guide" }, { href: "/services/automation", label: "Workflows and automation", note: "Service" }, { href: "/glossary/workflow", label: "Workflow", note: "Term" }, { href: "/glossary/snapshot", label: "Snapshot", note: "Term" }],
  },
  {
    slug: "agency-vs-location",
    term: "Agency vs location",
    metaTitle: "Agency vs Location (Sub-Account) in GoHighLevel | FixGHL",
    description: "In GoHighLevel, the agency account manages billing, snapshots and sub-accounts; a location is an older name for a sub-account. The difference explained.",
    definition: "The agency account is the top level of GoHighLevel, where billing, snapshots, SaaS settings and sub-accounts are managed. A location is the older name for a sub-account and still appears in the API and some settings.",
    updated: u,
    related: [{ href: "/guides/what-is-gohighlevel", label: "What is GoHighLevel? A plain-English guide", note: "Guide" }, { href: "/services/integrations", label: "GHL integrations", note: "Service" }, { href: "/glossary/sub-account", label: "Sub-account", note: "Term" }, { href: "/guides/gohighlevel-saas-mode", label: "GoHighLevel SaaS mode explained", note: "Guide" }],
  },
];

export const getTerm = (slug: string) => terms.find((t) => t.slug === slug);
