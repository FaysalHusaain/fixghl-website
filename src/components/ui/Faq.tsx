import type { QA } from "@/content/services";
import { Txt } from "./Txt";
import { FaqItem } from "./FaqItem";
import { JsonLd, faqPage } from "@/lib/schema";

// compact (homepage): an inset group, rows on a lighter tone separated by a 2px gap, no rules. FAQ accordion with a heading per question (see FaqItem). Answers render on the server and stay in the HTML for search
// and AI crawlers.
export function Faq({ items, schema = true, openFirst = false, compact = false }: { items: (QA & { id?: string })[]; schema?: boolean; openFirst?: boolean; compact?: boolean }) {
  return (
    <>
      <div className={compact ? "flex flex-col gap-0.5 overflow-hidden rounded-[1.5rem] md:rounded-[1.75rem]" : "flex flex-col"}>
        {items.map((f, i) => (
          <FaqItem key={f.q} q={f.q} id={f.id} defaultOpen={openFirst && i === 0} compact={compact}>
            <Txt>{f.a}</Txt>
          </FaqItem>
        ))}
      </div>
      {schema && <JsonLd data={faqPage(items)} />}
    </>
  );
}
