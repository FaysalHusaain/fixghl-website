import Link from "next/link";
import { CertBadge } from "@/components/ui/CertBadge";
import { Icon } from "@/components/ui/Icon";

// One message, one action. Everything else about us has its own section further down.

export function Hero() {
  return (
    <section data-hero className="on-dark relative overflow-hidden bg-ink-950 text-ink-50" aria-labelledby="hero-title">
      <div className="frame hero-pad md:flex md:flex-col md:items-center md:text-center">
        <h1 id="hero-title" className="h-hero">
          <span className="block">GoHighLevel, fixed</span> <span className="block">and built right.</span>
        </h1>
        <p className="t-lead mt-6 max-w-[52ch] text-balance text-ink-300 md:mt-8">
          FixGHL sets up, fixes and migrates GoHighLevel accounts for coaches, agencies and local businesses.
        </p>
        <div className="mt-8 flex flex-col items-start gap-x-7 gap-y-3 sm:flex-row sm:items-center md:mt-10">
          <Link href="/book" data-track="book_call_click" data-track-location="hero" className="btn btn-gold max-sm:w-full">
            Book a free 30-minute call <Icon name="arrow" className="size-4" />
          </Link>
          <Link href="/book#describe" className="inline-flex min-h-11 items-center gap-1 font-medium text-ink-200 hover:text-ink-50 max-sm:self-center">
            Describe your project <Icon name="chevron" className="size-4" />
          </Link>
        </div>
        <CertBadge location="hero" onDark className="mt-8 max-md:mx-auto max-md:flex md:mt-12" />
      </div>
    </section>
  );
}
