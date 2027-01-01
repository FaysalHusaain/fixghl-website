import Link from "next/link";
import { topServices, migrationServices } from "@/content/services";
import { site } from "@/lib/site";
import { Logo } from "@/components/brand/Logo";
import { ScrollTopLink } from "@/components/layout/ScrollTopLink";

const copyrightYear = new Date().getFullYear();

const groups = [
  { title: "Services", links: topServices.filter((s) => s.slug !== "migrations").map((s) => ({ href: s.path, label: s.name })) },
  { title: "Migrations", links: [{ href: "/services/migrations", label: "All migrations" }, ...migrationServices.map((s) => ({ href: s.path, label: s.name }))] },
  {
    title: "Learn",
    links: [
      { href: "/guides", label: "Guides" },
      { href: "/resources/gohighlevel-cost-calculator", label: "GHL cost calculator" },
      { href: "/resources/a2p-10dlc-checklist", label: "Free A2P checklist" },
      { href: "/compare", label: "Comparisons" },
      { href: "/glossary", label: "Glossary" },
      { href: "/faq", label: "FAQ" },
    ],
  },
  {
    title: "Studio",
    links: [
      { href: "/how-it-works", label: "How it works" },
      { href: "/pricing", label: "Pricing" },
      { href: "/about", label: "About" },
      { href: "/reviews", label: "Reviews" },
      { href: "/book", label: "Book a call" },
      { href: "/try-ghl", label: "Try GoHighLevel" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="on-dark overflow-hidden bg-ink-950 pb-24 text-ink-300 md:pb-0">
      <div className="frame pt-16 md:pt-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <ScrollTopLink always label="FixGHL home" className="inline-flex min-h-11 items-center text-ink-50">
              <Logo className="w-[10.25rem]" title={null} />
            </ScrollTopLink>
            <p className="mt-8 max-w-[30ch] text-lead leading-snug text-ink-100">{site.oneLine}</p>
            <p className="mt-6">
              <a href={`mailto:${site.email}`} data-track="email_click" data-track-location="footer" className="font-display text-[1.375rem] font-semibold tracking-[-0.02em] text-ink-50 transition-colors hover:text-gold-500">
                {site.email}
              </a>
            </p>
            <p className="mt-4 text-small">{site.proof.years} · {site.proof.projects} · {site.proof.regions}</p>
            <a href={site.certification.url} target="_blank" rel="noopener" data-track="certificate_click" data-track-location="footer" className="inline-flex min-h-11 items-center text-small transition-colors hover:text-ink-50">
              HighLevel Admin Certification
            </a>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4 md:col-span-8">
            {groups.map((g) => (
              <div key={g.title}>
                <p className="text-small font-semibold text-ink-50">{g.title}</p>
                <ul className="mt-3 flex flex-col text-small">
                  {g.links.map((l) =>
                    l.href === "/try-ghl" ? (
                      <li key={l.href}>
                        <a href="/try-ghl" rel="sponsored nofollow" data-track="affiliate_click" data-track-location="footer" className="inline-flex min-h-11 min-w-11 items-center transition-colors hover:text-ink-50">
                          {l.label}
                        </a>
                        <span className="block max-w-[24ch] text-[0.8125rem] leading-snug text-ink-400">
                          We may earn a commission if you sign up through our link.
                        </span>
                      </li>
                    ) : (
                      <li key={l.href}>
                        <Link href={l.href} className="inline-flex min-h-11 min-w-11 items-center transition-colors hover:text-ink-50">{l.label}</Link>
                      </li>
                    )
                  )}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-3 text-small text-ink-400 md:mt-16 md:flex-row md:items-center md:justify-between">
          <p>
            © {copyrightYear} {site.name}. FixGHL is an independent studio and is not affiliated with or endorsed by HighLevel Inc.
          </p>
          <ul className="flex gap-6">
            <li><Link href="/privacy" className="inline-flex min-h-11 min-w-11 items-center hover:text-ink-50">Privacy</Link></li>
            <li><Link href="/terms" className="inline-flex min-h-11 min-w-11 items-center hover:text-ink-50">Terms</Link></li>
            <li><Link href="/affiliate-disclosure" className="inline-flex min-h-11 min-w-11 items-center hover:text-ink-50">Affiliate disclosure</Link></li>
            <li><ScrollTopLink always label="Back to top" className="inline-flex min-h-11 min-w-11 items-center hover:text-ink-50">Back to top</ScrollTopLink></li>
          </ul>
        </div>
      </div>
      <div className="frame mt-10 select-none md:mt-14">
        <ScrollTopLink always label="Back to top" className="group block text-ink-900 transition-colors duration-300 hover:text-ink-800">
          <Logo className="w-full" title={null} quiet />
        </ScrollTopLink>
      </div>
    </footer>
  );
}
