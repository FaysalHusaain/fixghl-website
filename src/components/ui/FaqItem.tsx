"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Icon } from "./Icon";

// One FAQ item: the question is a real <h3> with the toggle button inside it, so screen reader users can move between
// questions by heading (JAWS and TalkBack drop headings placed inside <summary>). The closed answer uses
// hidden="until-found": it stays in the HTML for search and AI crawlers, and find-in-page or a #fragment link opens it.
// Where until-found is unsupported (Safari), it acts as plain hidden and the item still toggles.
export function FaqItem({ q, id, defaultOpen = false, compact = false, children }: { q: string; id?: string; defaultOpen?: boolean; compact?: boolean; children: ReactNode }) {
  const [open, setOpen] = useState(defaultOpen);
  const panel = useRef<HTMLDivElement>(null);

  // Find-in-page (and fragment links into the answer) reveal it natively; mirror that into state.
  useEffect(() => {
    const el = panel.current;
    if (!el) return;
    const reveal = () => setOpen(true);
    el.addEventListener("beforematch", reveal);
    return () => el.removeEventListener("beforematch", reveal);
  }, []);

  // React renders hidden="until-found" as plain hidden, so the attribute is set here. Before this runs, globals.css
  // hides a closed panel that has no hidden attribute yet.
  useEffect(() => {
    const el = panel.current;
    if (!el) return;
    if (open) el.removeAttribute("hidden");
    else el.setAttribute("hidden", "until-found");
  }, [open]);

  // A link to the item itself (e.g. /pricing#care-plan) opens it.
  useEffect(() => {
    if (!id) return;
    const sync = () => window.location.hash === `#${id}` && setOpen(true);
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [id]);

  return (
    <div id={id} className={`scroll-mt-28 ${compact ? "bg-ink-50 px-5 md:px-7" : "border-t border-ink-200 last:border-b"}`}>
      <h3 className={`font-display ${compact ? "text-[1.0625rem] md:text-[1.25rem]" : "text-[1.25rem] md:text-[1.5rem]"} font-semibold leading-snug tracking-[-0.02em]`}>
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className={`group flex w-full cursor-pointer justify-between text-left ${compact ? "min-h-11 items-center gap-4 py-4 md:gap-6 md:py-6" : "items-start gap-6 py-6 md:py-7"}`}
        >
          <span>{q}</span>
          <span className={`grid shrink-0 place-items-center rounded-full transition-transform duration-200 group-aria-expanded:rotate-45 ${compact ? "size-8 bg-ink-100 group-hover:bg-ink-200" : "mt-0.5 size-9 bg-ink-100"}`}>
            <Icon name="plus" className="size-4" />
          </span>
        </button>
      </h3>
      {/* Padding lives on the child: styles on the until-found element itself would show while it is hidden. */}
      <div ref={panel} data-faq-panel data-open={open}>
        <p className={`measure -mt-1 pr-12 text-ink-700 ${compact ? "pb-5 max-md:text-base md:pb-7" : "pb-7"}`}>{children}</p>
      </div>
    </div>
  );
}
