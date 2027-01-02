import { site } from "@/lib/site";

// The two credentials, as plain text: company name, then what we hold. Text only: never add HighLevel's or Zapier's logo here.
// Wording is fixed: "Admin Certification" is the certificate's name, "Solution Partner" is the name Zapier asks partners to use.
const items = [
  { company: "HighLevel", credential: "Admin Certification", href: site.certification.url, track: "certificate_click", hint: "Opens the certificate in a new tab." },
  { company: "Zapier", credential: "Solution Partner", href: "https://zapier.com/partnerdirectory/partner/fixghl", track: "zapier_listing_click", hint: "Opens our Zapier listing in a new tab." },
];

export function Credentials({ location, className = "" }: { location: string; className?: string }) {
  return (
    <ul className={`flex items-center text-left ${className}`}>
      {items.map((c, i) => (
        <li key={c.company} className={i ? "ml-5 border-l border-ink-700 pl-5 max-[359px]:ml-3.5 max-[359px]:pl-3.5 md:ml-8 md:pl-8" : ""}>
          <a
            href={c.href}
            target="_blank"
            rel="noopener"
            data-track={c.track}
            data-track-location={location}
            aria-label={`${c.company} ${c.credential}. ${c.hint}`}
            className="group flex min-h-11 flex-col justify-center leading-[1.25]"
          >
            <span className="text-[0.8125rem] text-ink-400 md:text-[0.875rem]">{c.company}</span>
            <span className="whitespace-nowrap text-[0.9375rem] font-semibold tracking-[-0.015em] text-ink-50 underline-offset-4 group-hover:underline md:text-[1.0625rem]">{c.credential}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
