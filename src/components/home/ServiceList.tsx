import Link from "next/link";
import { Icon } from "@/components/ui/Icon";

export type ServiceItem = { href: string; name: string; symptom: string };

// Compact service list: each card is one tap to that service's page (a stretched link), a title and one line.
// One column on phones, two from md up. No prices here: they live on /pricing and each service page.
export function ServiceList({ items }: { items: ServiceItem[] }) {
  return (
    <ul className="grid gap-2.5 md:grid-cols-2 md:gap-3">
      {items.map((it, i) => (
        <li key={it.href} data-reveal style={{ ["--i" as string]: i % 4 }}>
          <div className="group relative flex h-full items-center justify-between gap-4 rounded-2xl bg-ink-900 px-4 py-3 transition-colors hover:bg-gold-500 hover:text-ink-950 has-[a:focus-visible]:bg-gold-500 has-[a:focus-visible]:text-ink-950 md:px-7 md:py-6">
            <div className="min-w-0">
              <h3 className="font-display text-[1.375rem] font-semibold leading-tight tracking-[-0.025em] md:text-[clamp(1.5rem,1rem+1vw,2rem)]">
                <Link href={it.href} className="block outline-none after:absolute after:inset-0 after:rounded-2xl">
                  {it.name}
                </Link>
              </h3>
              <p className="text-base text-ink-300 group-hover:text-ink-800 group-has-[a:focus-visible]:text-ink-800 md:mt-1.5">{it.symptom}</p>
            </div>
            <Icon name="arrow" className="size-5 shrink-0 text-ink-400 transition-transform group-hover:translate-x-1 group-hover:text-ink-950 md:size-6" />
          </div>
        </li>
      ))}
    </ul>
  );
}
