import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { ServiceTabs } from "./ServiceTabs";

export type ServiceItem = { href: string; name: string; symptom: string; group?: string };

// Services. Phones: a segmented control (ServiceTabs). From md up: dark product tiles (Apple's #1d1d1f look), the whole
// tile is the link, a gold "See what's included" line at the foot; two columns on tablets, four from lg up.
// "&" stays with the word after it, so no title ends on one word.
export function ServiceList({ items }: { items: ServiceItem[] }) {
  return (
    <>
    <div className="md:hidden">
      <ServiceTabs items={items} />
    </div>
    <ul aria-label="GHL services" className="hidden grid-cols-2 gap-4 md:grid lg:grid-cols-4 lg:gap-5">
      {items.map((it, i) => (
        <li key={it.href} data-reveal style={{ ["--i" as string]: i % 4 }}>
          <Link
            href={it.href}
            className="group flex h-full min-h-11 flex-col rounded-[1.75rem] bg-ink-900 p-7 transition-[background-color,transform] duration-300 ease-[var(--ease-out-soft)] hover:scale-[1.012] hover:bg-ink-800 focus-visible:bg-ink-800 motion-reduce:hover:scale-100 md:min-h-[13rem]"
          >
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-display text-balance text-[1.5rem] font-semibold leading-[1.15] tracking-[-0.025em] text-ink-50">
                {it.name.replace("& ", "&\u00a0").replace(" for ", " for\u00a0")}
              </h3>
            </div>
            <p className="mt-2 text-pretty text-[1.0625rem] text-ink-400">{it.symptom}</p>
            <span className="mt-auto inline-flex items-center gap-0.5 pt-5 font-medium text-gold-500 group-hover:underline group-hover:underline-offset-4">
              See what&apos;s included <Icon name="chevron" className="size-4" />
            </span>
          </Link>
        </li>
      ))}
    </ul>
    </>
  );
}
