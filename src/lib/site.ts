// Single source of truth for entity facts. Keep every description of FixGHL identical across the site.
export const site = {
  name: "FixGHL",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://fixghl.com").replace(/\/$/, ""),
  tagline: "GoHighLevel, fixed and built right.",
  oneLine:
    "FixGHL is a specialist GoHighLevel (GHL) studio. We fix, set up, migrate and automate GHL accounts for coaches, agencies and local businesses.",
  areaServed: ["United States", "United Kingdom", "European Union", "Middle East"],
  proof: {
    years: "7+ years in GHL",
    since: 2019,
    projects: "100+ GHL projects",
    clients: "Coaches, agencies and local businesses",
    regions: "US, UK, EU and the Middle East",
  },
  callLength: "30-minute",
  email: "hello@fixghl.com",
  sameAs: [
    "https://www.crunchbase.com/organization/fixghl",
    "https://www.instagram.com/fixghlstudio/",
    "https://www.pinterest.com/fixghl/",
    "https://www.linkedin.com/company/fixghl/",
    "https://www.trustpilot.com/review/fixghl.com",
    "https://www.facebook.com/fixghl/",
    "https://www.reddit.com/user/FixGHL",
    "https://www.g2.com/products/fixghl/reviews",
    "https://zapier.com/partnerdirectory/partner/fixghl",
    "https://dev.to/fixghl",
  ] as string[], // Profiles that represent FixGHL elsewhere
  // The founder is named on /about and in guide and comparison bylines only; the rest of the site speaks as "we".
  founder: {
    name: "Faysal Husaain",
    path: "/about#founder",
    image: "/brand/founder.jpg",
    photo: "/brand/founder.webp", // 800px, used on /about
    photoSmall: "/brand/founder-128.webp", // guide and comparison bylines
    alt: "Faysal Husaain of FixGHL",
  },
  // HighLevel Admin Certification: certificate issued to FixGHL. Remove or renew by 31 December 2027.
  certification: {
    name: "HighLevel Admin Certification",
    url: "https://my-certificates.com/certificates/6b356583961d7c7a9fa46415",
    validUntil: "2027-12-31",
  },
  legalEntity: "FixGHL",
  calendarUrl: process.env.NEXT_PUBLIC_GHL_CALENDAR_URL || "",
  gaId: "G-7MHF0P2H0Z",
} as const;

// The homepage is https://fixghl.com/ (with the slash), matching internal links, the sitemap and the canonical.
export const absoluteUrl = (path = "/") => `${site.url}${path === "/" ? "/" : path}`;

export const mainNav = [
  { href: "/services", label: "Services" },
  { href: "/services/migrations", label: "Migrations" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/guides", label: "Guides" },
  { href: "/pricing", label: "Pricing" },
];
