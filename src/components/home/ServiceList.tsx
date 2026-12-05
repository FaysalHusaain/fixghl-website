import Link from "next/link";
import { Icon } from "@/components/ui/Icon";

export type ServiceItem = { href: string; name: string; symptom: string };

// Services as dark product tiles (Apple's #1d1d1f look). The whole tile is the link. Phones: two columns, a gold
// chevron beside the name. From md up: a gold "See what's included" line at the foot; four columns from lg up.
// "&" stays with the word after it, so no title ends on one word.
export function ServiceList({ items }: { items: ServiceItem[] }) {
  return (
    <ul aria-label="GHL services" className="grid grid-cols-2 gap-2.5 md:gap-4 lg:grid-cols-4 lg:gap-5">
      {items.map((it, i) => (
        <li key={it.href} data-reveal style={{ ["--i" as string]: i % 4 }}>
          <Link
            href={it.href}
            className="group flex h-full min-h-11 flex-col rounded-[1.25rem] bg-ink-900 p-4 transition-[background-color,transform] duration-300 ease-[var(--ease-out-soft)] hover:scale-[1.012] hover:bg-ink-800 focus-visible:bg-ink-800 motion-reduce:hover:scale-100 md:min-h-[13rem] md:rounded-[1.75rem] md:p-7"
          >
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-display text-balance text-[1.0625rem] font-semibold leading-[1.2] tracking-[-0.015em] text-ink-50 md:text-[1.5rem] md:leading-[1.15] md:tracking-[-0.025em]">
                {it.name.replace("& ", "&\u00a0").replace(" for ", " for\u00a0")}
              </h3>
              <Icon name="chevron" className="mt-px size-5 shrink-0 text-gold-500 md:hidden" />
            </div>
            <p className="mt-1 text-pretty text-[0.9375rem] leading-snug text-ink-400 md:mt-2 md:text-[1.0625rem] md:leading-normal">{it.symptom}</p>
            <span className="mt-auto hidden items-center gap-0.5 pt-5 font-medium text-gold-500 group-hover:underline group-hover:underline-offset-4 md:inline-flex">
              See what&apos;s included <Icon name="chevron" className="size-4" />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
