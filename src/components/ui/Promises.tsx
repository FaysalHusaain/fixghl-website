import type { PromiseItem } from "@/content/promises";

// "What you can hold us to": one row per promise, name as a large display line, sentence beside it.
// compact (homepage): tighter rows below 768px only; from md up it is identical to the default.
export function Promises({ tone, items, compact = false }: { tone: "soft" | "dark"; items: PromiseItem[]; compact?: boolean }) {
  const m = (cls: string) => (compact ? cls : "");
  const dark = tone === "dark";
  const nameColor = dark ? "text-gold-500" : "text-ink-950";
  const textColor = dark ? "text-ink-200" : "text-ink-800";

  return (
    <section aria-labelledby="promises-title" className={dark ? "on-dark bg-ink-950 text-ink-50" : "bg-ink-100 text-ink-950"}>
      <div className="frame section">
        <div className={`grid gap-6 md:grid-cols-12 md:items-end ${m("max-md:gap-2")}`}>
          <h2 id="promises-title" className="h-title md:col-span-7" data-reveal>What you can hold us to</h2>
          <p className={`t-lead md:col-span-5 ${textColor} ${m("max-md:text-base")}`} data-reveal style={{ ["--i" as string]: 1 }}>
            Four promises on every job.
          </p>
        </div>
        <ul className={`mt-10 md:mt-14 ${m("max-md:mt-5 max-md:flex max-md:flex-col max-md:gap-5")}`}>
          {items.map((p, i) => (
            <li
              key={p.name}
              data-reveal
              style={{ ["--i" as string]: i + 1 }}
              className={`grid gap-3 py-6 md:grid-cols-12 md:items-baseline md:gap-10 md:py-[2.125rem] ${m("max-md:gap-1.5 max-md:py-0")}`}
            >
              <p className={`font-display text-[clamp(1.875rem,1rem+3.4vw,4.125rem)] font-semibold leading-none tracking-[-0.04em] md:col-span-5 ${nameColor} ${m("max-md:text-[1.625rem]")}`}>
                {p.name}
              </p>
              <p className={`t-lead max-w-[46ch] md:col-span-7 ${textColor} ${m("max-md:text-base")}`}>{p.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
