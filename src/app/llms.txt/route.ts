import { site, absoluteUrl } from "@/lib/site";
import { services } from "@/content/services";
import { guides } from "@/content/guides";
import { comparisons } from "@/content/compare";
import { terms } from "@/content/glossary";
import { resources } from "@/content/resources";

// Follows the llms.txt proposal (llmstxt.org): H1, blockquote summary, details, H2 link lists, then an Optional section.
const clean = (s: string) => s.replace(/\s*\[\[(TODO|VERIFY)[^\]]*\]\]/g, "").trim();

export function GET() {
  const body = `# ${site.name}

> ${site.oneLine}

- Experience: working in GoHighLevel since 2019 (7+ years), with 100+ GHL projects delivered.
- Founded: FixGHL started in 2019 as Faysal Husaain's GoHighLevel practice and took the FixGHL name in 2026.
- Zapier Solution Partner (Silver): https://zapier.com/partnerdirectory/partner/fixghl
- HighLevel Admin Certification: issued to FixGHL in December 2026, valid until 31 December 2027. Verify: ${site.certification.url}
- Clients: coaches, agencies and local businesses in the United States, the United Kingdom, the European Union and the Middle East.
- How to start: a free 30-minute call at ${absoluteUrl("/book")}. Every project is quoted in writing after the call and fixed for the agreed scope.
- Contact: ${site.email}
- FixGHL is an independent studio and is not affiliated with or endorsed by HighLevel Inc.

## Services

${services.map((s) => `- [${s.h1}](${absoluteUrl(s.path)}): ${clean(s.answer).split(". ")[0]}.`).join("\n")}

## Guides

${guides.map((g) => `- [${g.title}](${absoluteUrl(`/guides/${g.slug}`)}): ${g.summary}`).join("\n")}

## Resources

${resources.map((r) => `- [${r.title}](${absoluteUrl(`/resources/${r.slug}`)}): ${r.summary}`).join("\n")}

## Comparisons

${comparisons.map((c) => `- [${c.title}](${absoluteUrl(`/compare/${c.slug}`)}): ${c.summary}`).join("\n")}

## Key pages

- [How we work](${absoluteUrl("/how-it-works")}): A free 30-minute call, a written scoped quote, the build or fix, and a handover with notes.
- [Pricing](${absoluteUrl("/pricing")}): Fixes from $99, GHL setup from $697, migrations from $997, SaaS and white-label builds from $1,497, GHL Care Plan $297/month. Fixed price agreed before work starts. GHL Setup and Move to GHL include 14 days of free changes, then a 90-day build guarantee (covers our work as delivered; new requests and changes made after handover by the client, their team or HighLevel are not covered).
- [Pricing in Markdown](${absoluteUrl("/pricing.md")}): The same prices and inclusions as plain text for machines.
- [Reviews](${absoluteUrl("/reviews")}): Reviews from six named FixGHL clients, with the project and delivery time for each.
- [FAQ](${absoluteUrl("/faq")}): Answers about working with FixGHL and about GoHighLevel.
- [Book a call](${absoluteUrl("/book")}): Book a free 30-minute GHL call or send details in writing.

## Optional

${terms.map((t) => `- [${t.term}](${absoluteUrl(`/glossary/${t.slug}`)}): ${clean(t.definition).split(". ")[0]}.`).join("\n")}
- [About FixGHL](${absoluteUrl("/about")}): The studio, who it works with and how.
- [Privacy policy](${absoluteUrl("/privacy")})
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
