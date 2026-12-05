import type { PromiseItem } from "@/content/promises";

// compact: tighter rows on phones (homepage). "What you can hold us to": one row per promise, name as a large display line, sentence beside it.
export function Promises({ tone, items, compact = false }: { tone: "soft" | "dark"; items: PromiseItem[]; compact?: boolean }) {
  const dark = tone === "dark";
  const nameColor = dark ? "text-gold-500" : "text-ink-950";
  const textColor = dark ? "text-ink-200" : "text-ink-800";

  return (
    <section aria-labelledby="promises-title" className={dark ? "on-dark bg-ink-950 text-ink-50" : "bg-ink-100 text-ink-950"}>
      <div className="frame section">
        <div className={`grid md:grid-cols-12 md:items-end md:gap-6 ${compact ? "gap-2" : "gap-6"}`}>
          <h2 id="promises-title" className="h-title md:col-span-7" data-reveal>What you can hold us to</h2>
          <p className={`t-lead md:col-span-5 ${compact ? "max-sm:text-base" : ""} ${textColor}`} data-reveal style={{ ["--i" as string]: 1 }}>
            Four promises on every job.
          </p>
        </div>
        <ul className={compact ? "mt-5 flex flex-col gap-5 md:mt-14 md:block" : "mt-10 md:mt-14"}>
          {items.map((p, i) => (
            <li
              key={p.name}
              data-reveal
              style={{ ["--i" as string]: i + 1 }}
              className={`grid ${compact ? "gap-1.5 md:gap-2 md:py-5 lg:grid-cols-12 lg:items-baseline lg:gap-10 lg:py-[2.125rem]" : "gap-3 py-6 md:grid-cols-12 md:items-baseline md:gap-10 md:py-[2.125rem]"}`}
            >
              <p className={`font-display ${compact ? "text-[1.625rem] md:text-[clamp(1.875rem,1rem+3.4vw,4.125rem)]" : "text-[clamp(1.875rem,1rem+3.4vw,4.125rem)]"} font-semibold leading-none tracking-[-0.04em] ${compact ? "lg:col-span-5" : "md:col-span-5"} ${nameColor}`}>
                {p.name}
              </p>
              <p className={`t-lead max-w-[46ch] ${compact ? "max-sm:text-base lg:col-span-7" : "md:col-span-7"} ${textColor}`}>{p.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
