"use client";

import Link from "next/link";
import { useRef, useState, type KeyboardEvent } from "react";
import { Icon } from "@/components/ui/Icon";

// Phones only (rendered inside md:hidden on the homepage): an Apple-style segmented control over the services. A highlight slides to the chosen tab and the panel
// fades up with two or three rows, so the section stays short. Arrow keys move between tabs. Every service link is
// also in the desktop grid, which search engines read whatever tab is open here.
export type ServiceTabItem = { href: string; name: string; symptom: string; group: string };

export function ServiceTabs({ items }: { items: ServiceTabItem[] }) {
  const groups = [...new Set(items.map((it) => it.group))];
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (active + step + groups.length) % groups.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div>
      <div
        role="tablist"
        aria-label="Service groups"
        onKeyDown={onKey}
        className="relative grid rounded-full bg-ink-900 p-1"
        style={{ gridTemplateColumns: `repeat(${groups.length}, minmax(0, 1fr))` }}
      >
        <span
          aria-hidden="true"
          className="absolute inset-y-1 left-1 rounded-full bg-ink-50 transition-transform duration-300 ease-[var(--ease-out-soft)] motion-reduce:transition-none"
          style={{ width: `calc((100% - 0.5rem) / ${groups.length})`, transform: `translateX(${active * 100}%)` }}
        />
        {groups.map((g, i) => (
          <button
            key={g}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`svc-tab-${i}`}
            aria-selected={active === i}
            aria-controls={`svc-panel-${i}`}
            tabIndex={active === i ? 0 : -1}
            onClick={() => setActive(i)}
            className={`relative z-10 min-h-11 rounded-full px-2 text-[0.9375rem] font-semibold transition-colors duration-300 active:scale-[0.97] ${
              active === i ? "text-ink-950" : "text-ink-300"
            }`}
          >
            {g}
          </button>
        ))}
      </div>

      {/* All panels share one grid cell, so the section keeps the height of the tallest and nothing below jumps. */}
      <div className="mt-3 grid">
        {groups.map((g, i) => (
          <div
            key={g}
            role="tabpanel"
            id={`svc-panel-${i}`}
            aria-labelledby={`svc-tab-${i}`}
            className={`[grid-area:1/1] ${active === i ? "" : "invisible"}`}
          >
            <ul key={active === i ? "on" : "off"} className={`flex flex-col gap-0.5 overflow-hidden rounded-[1.25rem] ${active === i ? "svc-panel-in" : ""}`}>
              {items
                .filter((it) => (it.group) === g)
                .map((it) => (
                  <li key={it.href}>
                    <Link
                      href={it.href}
                      tabIndex={active === i ? undefined : -1}
                      className="flex min-h-16 items-center justify-between gap-4 bg-ink-900 px-4 py-3.5 transition-[background-color,transform] duration-200 active:scale-[0.985] active:bg-ink-800"
                    >
                      <span className="min-w-0">
                        <span className="font-display block text-[1.0625rem] font-semibold leading-tight tracking-[-0.015em] text-ink-50">{it.name}</span>
                        <span className="mt-0.5 block text-pretty text-[0.9375rem] leading-snug text-ink-400">{it.symptom}</span>
                      </span>
                      <Icon name="chevron" className="size-5 shrink-0 text-gold-500" />
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
