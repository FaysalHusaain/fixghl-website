"use client";

import { useRouter } from "next/navigation";
import { useEffect, useEffectEvent, useId, useRef, useState, type ReactNode } from "react";
import { track } from "@/lib/analytics";

// Live GHL embeds. GHL's embed script (form_embed.js) talks to each widget's built-in resizer, so both iframes
// always match their content. Styling lives in GHL's "Custom code" boxes.
//
// form_embed.js only registers the iframes that exist when it runs, and it tracks them by iframe id. Next keeps the
// previous page mounted (hidden) during client navigation, so the homepage's calendar can still be in the document when
// /book mounts its own. So every iframe (a retry included) gets its own id, and the script runs again each time a GHL
// iframe mounts (it skips iframes it already knows; the browser serves it from cache).
const GHL_HOST = "https://link.codenovahq.com";
const CALENDAR_ID = "EJK8Z8tRUS73r8KUbzFV";
const FORM_ID = "82ZHqKAiWU0WMYKDwZOr";
// Booking and form messages arrive from these hosts.
const GHL_ORIGIN = /(codenovahq\.com|leadconnectorhq\.com|msgsndr\.com|gohighlevel\.com|highlevel\.com)$/i;

declare global {
  interface Window {
    __ghlEarly?: MessageEvent[];
  }
}

type Tab = "call" | "write";

const EMBED_SRC = `${GHL_HOST}/js/form_embed.js`;
function runGhlEmbed() {
  const s = document.createElement("script");
  s.src = EMBED_SRC;
  s.async = true;
  s.dataset.ghlEmbed = "";
  s.onload = s.onerror = () => s.remove();
  document.body.appendChild(s);
}

// Ids for iframes that replace one that failed. The counter lives for the whole visit, so each gets a new id.
let mounts = 0;
const newStamp = () => String(1793230740499 + ++mounts);

// calendar="immediate": the calendar is the page's main job (/book), so its iframe is in the server HTML and downloads
// next to our own JavaScript instead of after it. The text above it has already painted by then. calendar="near": it loads
// only when the module comes within 3000px of the viewport (homepage), so visitors who never scroll that far never download it.
export function BookingModule({
  id = "book",
  headingLevel = 2,
  calendar = "near",
}: {
  id?: string;
  headingLevel?: 2 | 3;
  calendar?: "immediate" | "near";
}) {
  const [tab, setTab] = useState<Tab>("call");
  const router = useRouter();
  const H = headingLevel === 2 ? "h2" : "h3";
  const [nearOn, setNearOn] = useState(false);
  const calendarOn = nearOn || calendar === "immediate";
  const [formOn, setFormOn] = useState(false); // the form loads as the visitor reaches for "Send details"
  const loadForm = () => setFormOn(true);
  // Once the calendar has settled, load the form quietly in the background so "Send details" opens instantly.
  const preloadForm = () => {
    const go = () => setFormOn(true);
    if ("requestIdleCallback" in window) window.requestIdleCallback(go, { timeout: 2500 });
    else setTimeout(go, 1200);
  };
  const openTab = (t: Tab) => {
    setTab(t);
    if (t === "write") loadForm();
  };

  useEffect(() => {
    const sync = () => {
      if (window.location.hash === "#describe") {
        setTab("write");
        setFormOn(true);
        document.getElementById(`${id}-panel-write`)?.scrollIntoView({ block: "start" });
      }
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [id]);

  // Calendar booking completion from the GHL iframe.
  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      let host = "";
      try { host = new URL(e.origin).hostname; } catch { return; }
      if (!GHL_ORIGIN.test(host)) return;
      const raw = typeof e.data === "string" ? e.data : JSON.stringify(e.data ?? "");
      if (/booking|appointment/i.test(raw) && /complete|confirm|booked|success/i.test(raw)) {
        track("calendar_booked", { method: "ghl_calendar" });
        router.push("/book/thanks?via=calendar");
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [router]);

  const tabs: { key: Tab; label: string }[] = [
    { key: "call", label: "Book a call" },
    { key: "write", label: "Prefer to write? Send details" },
  ];

  return (
    <div id={id} data-booking-module className="rounded-[1.75rem] bg-ink-50 p-2 text-ink-950 md:p-3">
      <div role="tablist" aria-label="How would you like to start?" className="grid grid-cols-2 gap-1 rounded-[1.25rem] bg-ink-100 p-1">
        {tabs.map((t) => (
          <button
            key={t.key}
            role="tab"
            type="button"
            id={`${id}-tab-${t.key}`}
            aria-selected={tab === t.key}
            aria-controls={`${id}-panel-${t.key}`}
            tabIndex={tab === t.key ? 0 : -1}
            onClick={() => openTab(t.key)}
            // Start the form while the pointer or focus is on its tab, so it is ready when the tab opens.
            onPointerEnter={t.key === "write" ? loadForm : undefined}
            onFocus={t.key === "write" ? loadForm : undefined}
            onTouchStart={t.key === "write" ? loadForm : undefined}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
                const next = tab === "call" ? "write" : "call";
                openTab(next);
                document.getElementById(`${id}-tab-${next}`)?.focus();
              }
            }}
            className={`min-h-12 rounded-[1rem] px-3 text-small font-semibold leading-tight transition-colors ${
              tab === t.key ? "bg-ink-950 text-ink-50" : "text-ink-700 hover:text-ink-950"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Both panels stay rendered and laid out. Hiding a panel with display:none starves the GHL iframe inside it of a
          size, and on mobile the calendar could come back blank or stuck after switching tabs. The inactive panel is
          taken out of flow, made invisible and inert instead. */}
      <div className="ghl-panels">
      <div id={`${id}-panel-call`} role="tabpanel" aria-labelledby={`${id}-tab-call`} data-active={tab === "call"} inert={tab !== "call"} aria-hidden={tab !== "call"} className="ghl-panel p-3 pt-6 md:p-6">
        <H className="h-sub">Pick a time for a free 30-minute call</H>
        <p className="mt-2 max-w-[60ch] text-ink-700">After you pick a time, we ask your name, email, what you need and a line about your account.</p>
        <GhlFrame kind="calendar" className="-mx-3 mt-6 md:mx-0" show={calendarOn} lazy={calendar === "near"} onNear={() => setNearOn(true)} onSettled={preloadForm}>
          {(stamp) => (
            <iframe
              src={`${GHL_HOST}/widget/booking/${CALENDAR_ID}`}
              id={`${CALENDAR_ID}_${stamp}`}
              title="Book a free 30-minute GHL call with FixGHL"
              allow="payment"
              style={{ width: "100%", border: "none", overflow: "hidden" }}
            />
          )}
        </GhlFrame>
      </div>

      <div id={`${id}-panel-write`} role="tabpanel" aria-labelledby={`${id}-tab-write`} data-active={tab === "write"} inert={tab !== "write"} aria-hidden={tab !== "write"} className="ghl-panel p-3 pt-6 md:p-6">
        <H className="h-sub">Send us the details</H>
        <p className="mt-2 max-w-[60ch] text-ink-700">Tell us what is happening. We reply by email with next steps or a time to talk.</p>
        <GhlFrame kind="form" className="mt-4" show={formOn}>
          {(stamp) => (
            <iframe
              src={`${GHL_HOST}/widget/form/${FORM_ID}`}
              id={`inline-${FORM_ID}-${stamp}`}
              title="Send your project details to FixGHL"
              style={{ width: "100%", height: "100%", border: "none", borderRadius: 8 }}
              data-layout="{'id':'INLINE'}"
              data-trigger-type="alwaysShow"
              data-trigger-value=""
              data-activation-type="alwaysActivated"
              data-activation-value=""
              data-deactivation-type="neverDeactivate"
              data-deactivation-value=""
              data-form-name="fixGHL"
              data-height="532"
              data-layout-iframe-id={`inline-${FORM_ID}-${stamp}`}
              data-form-id={FORM_ID}
              data-cookie-consent="true"
              data-cookie-consent-provider="auto"
            />
          )}
        </GhlFrame>
      </div>
      </div>
    </div>
  );
}

// Timings (ms). SLOW is for a widget whose page has arrived but is still downloading: a restart would only set it back.
const WAIT = 10_000;
const WAIT_SLOW = 15_000;
const WAIT_SIZE = 1_500;

const HELP = {
  calendar: {
    title: "The calendar didn’t load",
    body: "A slow connection or a content blocker in your browser can cause this. Try again, or open the calendar in a new tab.",
    link: "Open the calendar",
    href: `${GHL_HOST}/widget/booking/${CALENDAR_ID}`,
    before: "Or email ",
    after: " and we’ll agree a time.",
  },
  form: {
    title: "The form didn’t load",
    body: "A slow connection or a content blocker in your browser can cause this. Try again, or open the form in a new tab.",
    link: "Open the form",
    href: `${GHL_HOST}/widget/form/${FORM_ID}`,
    before: "Or email your details to ",
    after: ".",
  },
};

// Holds a GHL iframe behind a skeleton the size of the real widget, so there is no blank gap and no jump.
// The skeleton stays until GHL's own app says it has drawn. A reported height alone is not proof: when GHL's code fails
// to load, its empty page still reports 700px. If nothing is drawn in time the iframe is replaced once, then a message
// takes the skeleton's place. The iframe keeps loading behind the message, so a late widget still replaces it.
function GhlFrame({
  kind,
  show,
  lazy = false,
  onNear,
  onSettled,
  className = "",
  children,
}: {
  kind: "calendar" | "form";
  show: boolean;
  lazy?: boolean;
  onNear?: () => void;
  onSettled?: () => void;
  className?: string;
  children: (stamp: string) => ReactNode;
}) {
  const box = useRef<HTMLDivElement>(null);

  // Lazy widgets load only when their placeholder comes within 3000px of the viewport.
  useEffect(() => {
    if (!lazy || show || !onNear || !box.current) return;
    const io = new IntersectionObserver((entries) => entries.some((e) => e.isIntersecting) && onNear(), { rootMargin: "3000px 0px" });
    io.observe(box.current);
    return () => io.disconnect();
  }, [lazy, show, onNear]);

  const [attempt, setAttempt] = useState({ stamp: useId(), last: false }); // last: no automatic retry after it
  const [help, setHelp] = useState(false);
  const [ready, setReady] = useState(false);
  const { stamp, last } = attempt;

  // Register the new iframe with GHL's resizer.
  useEffect(() => {
    if (!show) return;
    const raf = requestAnimationFrame(runGhlEmbed);
    return () => cancelAnimationFrame(raf);
  }, [show, stamp]);

  // Next hides a page it navigates away from and re-runs its effects when the visitor returns, so the time limit counts
  // from the attempt's first run.
  const started = useRef({ stamp: "", at: 0 });
  useEffect(() => {
    const frame = box.current?.querySelector("iframe");
    if (!show || ready || !frame) return;
    if (started.current.stamp !== stamp) started.current = { stamp, at: performance.now() };
    const age = () => performance.now() - started.current.at;
    let arrived = false; // the widget's page has answered
    let loaded = false; // and has finished downloading
    let app = false; // GHL's app is running in it
    let drawnAt = 0;
    let poll = 0;

    const giveUp = () => {
      if (last) return setHelp(true);
      if (arrived && !loaded && age() < WAIT_SLOW) {
        timer = window.setTimeout(giveUp, WAIT_SLOW - age());
        return;
      }
      setAttempt({ stamp: newStamp(), last: true });
    };
    let timer = window.setTimeout(giveUp, Math.max(2000, WAIT - age()));

    // Swap once GHL has sized the iframe and the height has held for two checks. Without a size (form_embed.js blocked)
    // the CSS minimum height shows the widget, and it scrolls inside its own frame.
    const settle = () => {
      if (drawnAt) return;
      window.clearTimeout(timer);
      drawnAt = performance.now();
      let height = -1;
      let steady = 0;
      poll = window.setInterval(() => {
        const h = frame.getBoundingClientRect().height;
        steady = frame.style.visibility === "visible" && h >= 400 && h === height ? steady + 1 : 0;
        height = h;
        if (steady < 2 && performance.now() - drawnAt < WAIT_SIZE) return;
        window.clearInterval(poll);
        setHelp(false);
        setReady(true);
      }, 50);
    };

    const onLoad = () => { loaded = true; };
    const onMessage = (e: MessageEvent) => {
      if (e.source !== frame.contentWindow) return;
      arrived = true;
      if (Array.isArray(e.data)) {
        app = true;
        // The form sends "iframeLoaded" and the calendar its content height once they have rendered.
        if (e.data[0] === "iframeLoaded" || (e.data[0] === "highlevel.setHeight" && Number(e.data[1]?.height) >= 300)) settle();
      } else if (app && typeof e.data === "string") {
        // Backup, should GHL rename those: its app is running and the resizer reports a real height ("init" is its first guess).
        const size = /^\[iFrameSizer\][^:]+:(\d+)[^:]*:[^:]+:(?!init)/.exec(e.data);
        if (size && Number(size[1]) >= 300) settle();
      }
    };
    frame.addEventListener("load", onLoad);
    window.addEventListener("message", onMessage);
    // Messages an iframe in the server HTML sent before this ran (see GhlEarly).
    window.__ghlEarly?.forEach(onMessage);
    window.__ghlEarly = undefined;
    return () => {
      window.clearTimeout(timer);
      window.clearInterval(poll);
      frame.removeEventListener("load", onLoad);
      window.removeEventListener("message", onMessage);
    };
  }, [show, ready, stamp, last]);

  // While Next keeps the page hidden, GHL measures its content as 0 and shrinks the iframe to 5px, and sometimes never
  // corrects it. Put the last real height back when the visitor returns.
  const lastHeight = useRef("");
  useEffect(() => {
    const frame = box.current?.querySelector("iframe");
    if (!ready || !frame) return;
    if (lastHeight.current && parseFloat(frame.style.height) < 100) frame.style.height = lastHeight.current;
    return () => {
      if (parseFloat(frame.style.height) >= 300) lastHeight.current = frame.style.height;
    };
  }, [ready, stamp]);

  const fireSettled = useEffectEvent(() => onSettled?.());
  useEffect(() => {
    if (ready) fireSettled();
  }, [ready]);

  const tryAgain = () => {
    setHelp(false);
    setAttempt({ stamp: newStamp(), last: true });
    box.current?.focus({ preventScroll: true }); // the button is about to go
  };

  const t = HELP[kind];
  return (
    <div ref={box} tabIndex={-1} className={`outline-none ${className}`} data-ghl={kind} data-ready={ready} data-help={help}>
      {show && <div key={stamp} className="ghl-stage" inert={!ready}>{children(stamp)}</div>}
      <div aria-hidden className={`ghl-skeleton ${kind === "calendar" ? "ghl-skeleton--calendar" : "ghl-skeleton--form"}`}>
        {kind === "calendar" ? <CalendarSkeleton /> : <FormSkeleton />}
      </div>
      {help && (
        <div className="ghl-help flex flex-col items-center justify-center rounded-[20px] border border-ink-200 bg-white px-5 py-8 text-center sm:px-8">
          <p className="text-[1.375rem] font-semibold leading-tight tracking-[-0.02em]">{t.title}</p>
          <p className="mt-3 max-w-[38ch] text-balance text-ink-700">{t.body}</p>
          <div className="mt-7 flex w-full max-w-[20rem] flex-col gap-3">
            <button type="button" onClick={tryAgain} className="btn btn-ink w-full">Try again</button>
            <a href={t.href} target="_blank" rel="noopener" className="btn btn-outline-light w-full">
              {t.link}<span className="sr-only"> in a new tab</span>
            </a>
          </div>
          <p className="mt-7 max-w-[34ch] text-balance text-small text-ink-700">
            {t.before}
            <a href="mailto:hello@fixghl.com" data-track="email_click" data-track-location={`book_${kind}_help`} className="link font-medium text-ink-950">hello@fixghl.com</a>
            {t.after}
          </p>
        </div>
      )}
      <span className="sr-only" role="status">
        {ready ? "" : help ? `${t.title}. You can try again, open it in a new tab or email us.` : `Loading the ${kind === "calendar" ? "booking calendar" : "form"}`}
      </span>
    </div>
  );
}

const Bar = ({ className }: { className: string }) => <span className={`ghl-shimmer block ${className}`} />;

function CalendarSkeleton() {
  return (
    <div className="rounded-[20px] border border-ink-200 bg-white px-5 py-6 sm:px-8">
      <div className="flex items-center justify-center gap-6">
        <Bar className="size-10 rounded-full" />
        <Bar className="h-5 w-32 rounded-full" />
        <Bar className="size-10 rounded-full" />
      </div>
      <div className="mt-6 grid grid-cols-7 justify-items-center gap-y-3">
        {Array.from({ length: 35 }).map((_, i) => (
          <Bar key={i} className={`size-8 rounded-full sm:size-10 ${i < 4 ? "opacity-0" : ""}`} />
        ))}
      </div>
      <Bar className="mt-8 h-4 w-20 rounded-full" />
      <Bar className="mt-3 h-10 w-full max-w-[22rem] rounded-[14px]" />
    </div>
  );
}

function FormSkeleton() {
  return (
    <div className="px-1 py-2 sm:px-4">
      {["w-24", "w-16", "w-36"].map((w) => (
        <div key={w} className="mb-6">
          <Bar className={`h-4 rounded-full ${w}`} />
          <Bar className="mt-3 h-[52px] w-full rounded-[14px]" />
        </div>
      ))}
      <Bar className="h-4 w-32 rounded-full" />
      <Bar className="mt-3 h-[110px] w-full rounded-[14px]" />
      <Bar className="mt-8 h-[52px] w-full rounded-full" />
    </div>
  );
}
