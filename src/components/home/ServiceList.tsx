import Link from "next/link";
import { Icon } from "@/components/ui/Icon";

export type ServiceItem = { href: string; name: string; symptom: string };

// Services as inset groups: rows in one rounded panel, separated by a 2px gap of the section ground (no rules).
// Two groups side by side from md up, stacked on phones. Each row is one link to that service's page.
export function ServiceList({ items }: { items: ServiceItem[] }) {
  const half = Math.ceil(items.length / 2);
  const groups = [items.slice(0, half), items.slice(half)];
  return (
    <div className="grid gap-3 md:grid-cols-2 md:gap-4">
      {groups.map((group, g) => (
        <ul key={g} className="flex flex-col gap-0.5 overflow-hidden rounded-[1.5rem] md:rounded-[1.75rem]" data-reveal style={{ ["--i" as string]: g }}>
          {group.map((it) => (
            <li key={it.href} className="flex-1">
              <Link
                href={it.href}
                className="group flex h-full items-center gap-4 bg-ink-900 px-5 py-3.5 outline-none transition-colors duration-200 hover:bg-ink-800 focus-visible:bg-ink-800 md:px-7 md:py-6"
              >
                <span className="min-w-0 flex-1">
                  <span className="font-display block text-[1.1875rem] font-semibold leading-tight tracking-[-0.02em] text-ink-50 transition-colors group-hover:text-gold-500 group-focus-visible:text-gold-500 md:text-[1.5rem]">
                    {it.name}
                  </span>
                  <span className="mt-1 block text-pretty text-base text-ink-400">{it.symptom}</span>
                </span>
                <Icon name="arrow" className="size-5 shrink-0 text-ink-500 transition-all duration-200 group-hover:translate-x-1 group-hover:text-gold-500" />
              </Link>
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}
