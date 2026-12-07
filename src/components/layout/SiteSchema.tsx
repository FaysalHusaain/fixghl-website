"use client";

import { usePathname } from "next/navigation";
import { JsonLd, organization, website, founder } from "@/lib/schema";

// Sitewide JSON-LD. Pages listed here carry only their own types plus the Organization (no WebSite or Person),
// so their structured data stays limited to what the page shows.
const organizationOnly = new Set(["/resources/gohighlevel-cost-calculator"]);

export function SiteSchema() {
  const pathname = usePathname();
  if (organizationOnly.has(pathname)) return <JsonLd data={organization({ withFounder: false })} />;
  return <JsonLd data={[organization(), website(), founder()]} />;
}
