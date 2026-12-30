// JSON-LD builders. Organization is the only author and publisher: no individuals anywhere.
import { site, absoluteUrl } from "./site";
import type { QA } from "@/content/services";

const orgId = `${site.url}/#organization`;
const webId = `${site.url}/#website`;
const personId = `${site.url}/#founder`;

export const organization = ({ withFounder = true }: { withFounder?: boolean } = {}) => ({
  "@type": "Organization",
  "@id": orgId,
  name: site.name,
  alternateName: "Fix GHL",
  url: site.url,
  logo: { "@type": "ImageObject", url: absoluteUrl("/logo.png"), width: 512, height: 512 },
  description: site.oneLine,
  email: site.email,
  contactPoint: { "@type": "ContactPoint", contactType: "customer support", email: site.email, availableLanguage: ["English"] },
  foundingDate: String(site.proof.since),
  hasCredential: {
    "@type": "EducationalOccupationalCredential",
    name: site.certification.name,
    credentialCategory: "certification",
    url: site.certification.url,
    recognizedBy: { "@type": "Organization", name: "HighLevel" },
    expires: site.certification.validUntil,
  },
  areaServed: site.areaServed.map((name) => ({ "@type": "Place", name })),
  knowsAbout: ["GoHighLevel", "HighLevel CRM", "Marketing automation", "Email deliverability", "Sales funnels", "CRM migration"],
  ...(site.sameAs.length ? { sameAs: site.sameAs } : {}),
  ...(withFounder ? { founder: { "@id": personId } } : {}),
});

export const founder = () => ({
  "@type": "Person",
  "@id": personId,
  name: site.founder.name,
  worksFor: { "@id": orgId },
  url: absoluteUrl(site.founder.path),
  image: absoluteUrl(site.founder.image),
});

// The page a guide or comparison lives on, reviewed by the founder.
export const reviewedPage = (p: { title: string; description: string; path: string; updated: string }) => ({
  "@type": "WebPage",
  "@id": `${absoluteUrl(p.path)}#webpage`,
  url: absoluteUrl(p.path),
  name: p.title,
  description: p.description,
  isPartOf: { "@id": webId },
  dateModified: p.updated,
  reviewedBy: { "@id": personId },
  lastReviewed: p.updated,
});

export const website = () => ({
  "@type": "WebSite",
  "@id": webId,
  url: site.url,
  name: site.name,
  description: site.oneLine,
  publisher: { "@id": orgId },
  inLanguage: "en",
});

export const breadcrumbs = (items: { name: string; path: string }[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: absoluteUrl(it.path) })),
});

// Answers may hold [label](/path) links for the page; schema gets the plain text.
const plain = (s: string) => s.replace(/\s*\[\[VERIFY[^\]]*\]\]/g, "").replace(/\[([^\]]+)\]\([^)\s]+\)/g, "$1");

export const faqPage = (faqs: QA[]) => ({
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: plain(f.a) } })),
});

// A priced service on /pricing. Starting prices use minPrice; a monthly plan uses a unit price per month.
export const pricedService = (p: { id: string; name: string; description: string; minPrice?: number; monthly?: number }) => {
  const url = absoluteUrl("/pricing");
  const priceSpecification = p.monthly
    ? { "@type": "UnitPriceSpecification", price: p.monthly, priceCurrency: "USD", billingDuration: 1, unitCode: "MON" }
    : { "@type": "PriceSpecification", minPrice: p.minPrice, priceCurrency: "USD" };
  return {
    "@type": "Service",
    "@id": `${url}#${p.id}`,
    name: p.name,
    description: p.description,
    url,
    provider: { "@id": orgId },
    areaServed: site.areaServed.map((name) => ({ "@type": "Place", name })),
    offers: { "@type": "Offer", url, priceCurrency: "USD", ...(p.monthly ? { price: p.monthly } : {}), priceSpecification },
  };
};

export const service = (s: { name: string; description: string; path: string; serviceType: string; minPrice?: number }) => ({
  "@type": "Service",
  "@id": `${absoluteUrl(s.path)}#service`,
  name: s.name,
  serviceType: s.serviceType,
  description: s.description,
  url: absoluteUrl(s.path),
  provider: { "@id": orgId },
  areaServed: site.areaServed.map((name) => ({ "@type": "Place", name })),
  audience: { "@type": "BusinessAudience", audienceType: "Coaches, agencies and local businesses" },
  // The visible "From $X" starting price, as on /pricing.
  ...(s.minPrice
    ? { offers: { "@type": "Offer", url: absoluteUrl("/pricing"), priceSpecification: { "@type": "PriceSpecification", minPrice: s.minPrice, priceCurrency: "USD" } } }
    : {}),
});

// inlineOrg: name the author and publisher in full (name, url, logo) so the Article validates on its own.
const orgRef = (inline?: boolean) =>
  inline
    ? { "@type": "Organization", "@id": orgId, name: site.name, url: site.url, logo: { "@type": "ImageObject", url: absoluteUrl("/logo.png") } }
    : { "@id": orgId };

export const article = (a: { title: string; description: string; path: string; published: string; updated: string; type?: "Article" | "TechArticle"; inlineOrg?: boolean }) => ({
  "@type": a.type ?? "Article",
  headline: a.title,
  description: a.description,
  url: absoluteUrl(a.path),
  mainEntityOfPage: absoluteUrl(a.path),
  datePublished: a.published,
  dateModified: a.updated,
  author: orgRef(a.inlineOrg),
  publisher: orgRef(a.inlineOrg),
  image: absoluteUrl(`/og${a.path}`),
  inLanguage: "en",
});

export const definedTerm = (t: { term: string; definition: string; path: string }) => ({
  "@type": "DefinedTerm",
  name: t.term,
  description: t.definition.replace(/\s*\[\[VERIFY[^\]]*\]\]/g, ""),
  url: absoluteUrl(t.path),
  inDefinedTermSet: { "@type": "DefinedTermSet", "@id": absoluteUrl("/glossary#set"), name: "FixGHL GoHighLevel glossary", url: absoluteUrl("/glossary") },
});

export function JsonLd({ data }: { data: object | object[] }) {
  const graph = { "@context": "https://schema.org", "@graph": Array.isArray(data) ? data : [data] };
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }} />
  );
}
