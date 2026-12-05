import Link from "next/link";
import { Icon } from "@/components/ui/Icon";

export type ServiceItem = { href: string; name: string; symptom: string };

// Services as dark product tiles (Apple's #1d1d1f look): name, one line, a gold link at the foot. The whole tile is
// the link. "&" stays with the word after it, so no title ends on one word. A sideways shelf on phones and tablets (see .shelf), a 4 x 2 grid from lg up.
export function ServiceList({ items }: { items: ServiceItem[] }) {
  return (
    <ul aria-label="GHL services" className="shelf lg:grid lg:grid-cols-4 lg:gap-5">
      {items.map((it, i) => (
        <li key={it.href} data-reveal style={{ ["--i" as string]: i % 4 }}>
          <div className="group relative flex h-full flex-col rounded-[1.75rem] bg-ink-900 p-6 transition-[background-color,transform] duration-300 ease-[var(--ease-out-soft)] hover:scale-[1.012] hover:bg-ink-800 has-[a:focus-visible]:bg-ink-800 motion-reduce:hover:scale-100 md:min-h-[13rem] md:p-7">
            <h3 className="font-display text-balance text-[1.375rem] font-semibold leading-[1.15] tracking-[-0.025em] text-ink-50 md:text-[1.5rem]">{it.name.replace("& ", "&\u00a0")}</h3>
            <p className="mt-2 text-pretty text-base text-ink-400 md:text-[1.0625rem]">{it.symptom}</p>
            <Link
              href={it.href}
              className="mt-auto inline-flex min-h-11 items-center gap-0.5 pt-5 font-medium text-gold-500 outline-none after:absolute after:inset-0 after:rounded-[1.75rem] group-hover:underline group-hover:underline-offset-4"
              aria-label={`${it.name}: see what's included`}
            >
              See what&apos;s included <Icon name="chevron" className="size-4" />
            </Link>
          </div>
        </li>
      ))}
    </ul>
  );
}
