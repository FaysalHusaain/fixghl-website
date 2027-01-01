import { LOGO } from "@/components/brand/logo-data";
import { site } from "@/lib/site";

// Badge rules (from Apple's and Google's published badge guidelines): one per page, flat, upright and still, 44px tall,
// never larger than our logo or the headline, clear space around it, next to an action, always linked to the proof.
// Our own artwork: our mark, a hairline, the credential. Never add HighLevel's logo or copy their badge.

export function CertBadge({ location, onDark = false, className = "" }: { location: string; onDark?: boolean; className?: string }) {
  const { pill, ticks, bubble } = LOGO;
  return (
    <a
      href={site.certification.url}
      target="_blank"
      rel="noopener"
      data-track="certificate_click"
      data-track-location={location}
      aria-label="HighLevel Admin Certification. Opens the certificate in a new tab."
      className={`group inline-flex h-11 w-fit items-center gap-2 text-left md:gap-2.5 ${onDark ? "text-ink-50" : "text-ink-950"} ${className}`}
    >
      <svg viewBox="0 0 82.36 40" className="w-[1.625rem] shrink-0 md:w-[1.875rem]" fill="none" stroke="currentColor" aria-hidden="true">
        <rect x={pill.x} y={pill.y} width={pill.w} height={pill.h} rx={pill.r} strokeWidth={pill.stroke} />
        {ticks.x.map((x) => (
          <line key={x} x1={x} x2={x} y1={ticks.y1} y2={ticks.y2} strokeWidth={ticks.stroke} strokeOpacity="0.4" />
        ))}
        <circle cx={bubble.cx} cy={bubble.cy} r={bubble.r} fill={onDark ? "#FFDE59" : "#E8C33A"} stroke="none" />
      </svg>
      <span className={`h-7 w-px shrink-0 ${onDark ? "bg-ink-700" : "bg-ink-300"}`} aria-hidden="true" />
      <span className="leading-[1.2]">
        <span className={`block text-[0.75rem] md:text-[0.8125rem] ${onDark ? "text-ink-400" : "text-ink-600"}`}>HighLevel</span>
        <span className="block text-[0.875rem] font-semibold tracking-[-0.01em] underline-offset-4 group-hover:underline md:text-[0.9375rem]">
          Admin Certification
        </span>
      </span>
    </a>
  );
}
