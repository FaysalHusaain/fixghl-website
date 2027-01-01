"use client";

import Link from "next/link";
import { useEffect, useId, useMemo, useRef, useState, type ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";
import { track } from "@/lib/analytics";
import {
  a2p,
  addons,
  aiPlans,
  calculate,
  defaults,
  plans,
  usd,
  voiceAi,
  type A2pId,
  type AddonId,
  type Inputs,
  type PlanId,
} from "@/lib/ghl-pricing";

/* ---------- Plain-English definitions for every term a beginner may not know ---------- */

const terms = {
  a2p: ["A2P 10DLC", "The registration US phone carriers require before a business can send texts from a regular 10-digit number."],
  subAccount: ["sub-account", "A separate GoHighLevel workspace for one business, with its own contacts, phone numbers and settings."],
  rebilling: ["rebilling", "Passing each client's own texting, calling and email costs on to that client, so you don't pay their usage."],
  saas: ["SaaS mode", "A Founder plan feature that lets you sell GoHighLevel to your clients under your own brand and price plans."],
  segment: ["an SMS segment", "One billable piece of a text: up to 160 characters, or 70 with an emoji, so a long text counts as several."],
  mms: ["MMS", "A text message with a picture or file attached, priced separately from plain texts."],
  carrier: ["carrier fees", "Small charges US phone carriers add to each text, passed on to you on top of the SMS price."],
  convAi: ["Conversation AI", "An AI agent that replies to your customers' messages for you, by text, chat or social media."],
  voiceAi: ["Voice AI", "An AI agent that answers and makes phone calls for you."],
  fairUse: ["fair use", "Unlimited means normal business use; HighLevel can limit accounts whose use is excessive or abusive."],
  wallet: ["the wallet", "A prepaid balance in your account that texts, calls, email and AI usage are charged to as you go."],
  dedicatedIp: ["a dedicated IP", "An email-sending address used only by you, so other senders can't affect whether your emails arrive."],
  hipaa: ["HIPAA", "The US law on protecting health information; the add-on turns on the safeguards healthcare businesses need."],
  whiteLabelApp: ["a white-label app", "A mobile app for your clients that carries your name and logo instead of GoHighLevel's."],
} as const;
type Term = keyof typeof terms;

/** A small "i" button that shows a one-sentence definition. Works on tap, click and keyboard; Escape closes it. */
function Info({ term, dark = false }: { term: Term; dark?: boolean }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const [name, text] = terms[term];
  return (
    <>
      <button
        type="button"
        className={`calc-info ${dark ? "calc-info-dark" : ""}`}
        aria-expanded={open}
        aria-controls={id}
        aria-label={`What is ${name}?`}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={(e) => {
          if (e.key === "Escape" && open) { e.stopPropagation(); setOpen(false); }
        }}
      >
        <svg viewBox="0 0 20 20" aria-hidden className="size-[1.125rem]">
          <circle cx="10" cy="10" r="8.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <path d="M10 9v5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="10" cy="6.25" r="1" fill="currentColor" />
        </svg>
      </button>
      <span id={id} hidden={!open} className={`calc-info-text ${dark ? "calc-info-text-dark" : ""}`}>{text}</span>
    </>
  );
}

/* ---------- URL state: every choice lives in the link, so a result can be shared or bookmarked ---------- */

const keys: [keyof Inputs, string][] = [
  ["who", "w"], ["plan", "p"], ["subAccounts", "s"], ["localNumbers", "ln"], ["tollFreeNumbers", "tf"], ["sms", "sms"], ["carrierFees", "cf"],
  ["mms", "mms"], ["callOutMin", "co"], ["callInMin", "ci"], ["recording", "rec"], ["transcription", "tr"], ["a2p", "a2p"],
  ["emails", "em"], ["validations", "ev"], ["aiPlan", "ai"], ["aiSubAccounts", "ais"], ["voiceMin", "vm"], ["voiceRate", "vr"], ["premiumActions", "pa"],
];
const MAX = 10_000_000;

function toQuery(i: Inputs) {
  const q = new URLSearchParams();
  for (const [k, short] of keys) {
    const v = i[k];
    if (v === defaults[k]) continue;
    q.set(short, typeof v === "boolean" ? (v ? "1" : "0") : String(v));
  }
  const ad = Object.entries(i.addons).filter(([, v]) => v && v > 0).map(([k, v]) => `${k}.${v}`).join("-");
  if (ad) q.set("ad", ad);
  return q.toString();
}

function fromQuery(search: string): Inputs {
  const q = new URLSearchParams(search);
  const out: Inputs = { ...defaults, addons: {} };
  const rec = out as unknown as Record<string, unknown>;
  for (const [k, short] of keys) {
    const raw = q.get(short);
    if (raw === null) continue;
    const d = defaults[k];
    if (typeof d === "boolean") rec[k] = raw === "1";
    else if (typeof d === "number") { const num = Math.round(Number(raw)); if (Number.isFinite(num) && num >= 0) rec[k] = Math.min(num, MAX); }
    else rec[k] = raw;
  }
  if (out.who !== "own" && out.who !== "agency") out.who = defaults.who;
  if (!(out.plan in plans)) out.plan = defaults.plan;
  if (!(out.a2p in a2p)) out.a2p = defaults.a2p;
  if (!(out.aiPlan in aiPlans)) out.aiPlan = defaults.aiPlan;
  if (out.voiceRate !== "low" && out.voiceRate !== "high") out.voiceRate = "low";
  out.subAccounts = Math.max(1, out.subAccounts);
  for (const pair of (q.get("ad") ?? "").split("-")) {
    const [k, v] = pair.split(".");
    if (k in addons && Number(v) > 0) out.addons[k as AddonId] = Math.min(Math.round(Number(v)), 999);
  }
  return out;
}

/* ---------- Helpers ---------- */

function useTween(value: number) {
  const [shown, setShown] = useState(value);
  const from = useRef(value);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = performance.now();
    const a = from.current;
    let raf = 0;
    const step = (t: number) => {
      const k = reduce ? 1 : Math.min(1, (t - start) / 380);
      const v = k === 1 ? value : a + (value - a) * (1 - Math.pow(1 - k, 3));
      setShown(v);
      from.current = v;
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [value]);
  return shown;
}

const fmt = (v: number) => v.toLocaleString("en-US");
const listJoin = (xs: string[]) => (xs.length <= 1 ? xs.join("") : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`);

/* ---------- Controls ---------- */

/** A number with a minus/plus stepper. Typing is free; the value is cleaned on every change. */
function Stepper({ label, value, onChange, step = 1, min = 0, max = MAX, id }: { label: string; value: number; onChange: (v: number) => void; step?: number; min?: number; max?: number; id?: string }) {
  const clamp = (v: number) => Math.max(min, Math.min(Number.isFinite(v) ? Math.round(v) : min, max));
  return (
    <div className="calc-stepper">
      <button type="button" aria-label={`Fewer ${label}`} onClick={() => onChange(clamp(value - step))} disabled={value <= min}>
        <svg viewBox="0 0 24 24" className="size-4" aria-hidden><path d="M5 12h14" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" /></svg>
      </button>
      <input
        id={id}
        type="text"
        inputMode="numeric"
        autoComplete="off"
        aria-label={id ? undefined : label}
        value={fmt(value)}
        onChange={(e) => onChange(clamp(Number(e.target.value.replace(/[^\d]/g, "") || 0)))}
        onFocus={(e) => e.target.select()}
      />
      <button type="button" aria-label={`More ${label}`} onClick={() => onChange(clamp(value + step))} disabled={value >= max}>
        <Icon name="plus" className="size-4" />
      </button>
    </div>
  );
}

/** A labelled number row: question on the left, stepper on the right (stacks on narrow screens). */
function NumberRow({ label, noun, hint, value, onChange, step, min, max }: { label: string; noun?: string; hint?: ReactNode; value: number; onChange: (v: number) => void; step?: number; min?: number; max?: number }) {
  const id = useId();
  return (
    <div className="calc-row">
      <div className="min-w-0 flex-1 basis-[12rem]">
        <label htmlFor={id} className="block text-[1rem] font-medium text-ink-950">{label}</label>
        {hint && <p className="mt-0.5 text-small text-ink-600">{hint}</p>}
      </div>
      <Stepper id={id} label={noun ?? label.toLowerCase()} value={value} onChange={onChange} step={step} min={min} max={max} />
    </div>
  );
}

function Switch({ label, checked, onChange, hint }: { label: string; checked: boolean; onChange: (v: boolean) => void; hint?: ReactNode }) {
  const id = useId();
  return (
    <div className="calc-row">
      <div className="min-w-0 flex-1 basis-[12rem]">
        <label htmlFor={id} className="block cursor-pointer text-[1rem] font-medium text-ink-950">{label}</label>
        {hint && <p className="mt-0.5 text-small text-ink-600">{hint}</p>}
      </div>
      <input id={id} type="checkbox" role="switch" className="calc-switch shrink-0" checked={checked} onChange={(e) => onChange(e.target.checked)} />
    </div>
  );
}

/** Large selectable cards built on native radios, so arrow keys, Tab and screen readers work as usual. */
function Cards<T extends string>({ legend, hint, value, options, onChange, cols = 2 }: {
  legend: ReactNode; hint?: ReactNode; value: T; options: { value: T; title: string; line?: string; tag?: string }[]; onChange: (v: T) => void; cols?: 2 | 3 | 4;
}) {
  const name = useId();
  const grid = cols === 4 ? "sm:grid-cols-2 xl:grid-cols-4" : cols === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2";
  return (
    <fieldset className="min-w-0">
      <legend className="calc-legend">{legend}</legend>
      {hint && <p className="mt-1 text-small text-ink-600">{hint}</p>}
      <div className={`mt-4 grid gap-2.5 ${grid}`}>
        {options.map((o) => (
          <label key={o.value} className="calc-card">
            <input type="radio" name={name} value={o.value} checked={value === o.value} onChange={() => onChange(o.value)} className="sr-only" />
            <span className="calc-card-body">
              <span className="flex items-start justify-between gap-3">
                <span className="font-semibold">{o.title}</span>
                {o.tag && <span className="calc-tag">{o.tag}</span>}
              </span>
              {o.line && <span className="calc-card-line mt-1 block text-small leading-snug">{o.line}</span>}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

type LevelOpt = { key: string; title: string; amount: number; line: string; typical?: boolean };

/** None / A little / Regular / A lot / Custom. Custom opens a number field with a numeric keyboard on phones. */
function Level({ legend, hint, note, value, levels, onChange, unit }: { legend: ReactNode; hint?: ReactNode; note?: string; value: number; levels: LevelOpt[]; onChange: (v: number) => void; unit: string }) {
  const name = useId();
  const inputId = useId();
  const [custom, setCustom] = useState(false);
  const match = levels.find((l) => l.amount === value);
  const isCustom = custom || !match;
  return (
    <fieldset className="min-w-0">
      <legend className="calc-legend">{legend}</legend>
      {hint && <p className="mt-1 text-small text-ink-600">{hint}</p>}
      <div className="calc-levels mt-4">
        <div className="calc-level-grid">
          {levels.map((l) => (
            <label key={l.key} className="calc-card calc-level">
              <input type="radio" name={name} checked={!isCustom && value === l.amount} onChange={() => { setCustom(false); onChange(l.amount); }} className="sr-only" />
              <span className="calc-card-body calc-card-compact">
                <span className="calc-level-label">{l.title}</span>
                <span className="calc-card-line calc-level-value">{l.line}</span>
              </span>
              {l.typical && <span className="calc-tag calc-tag-corner" aria-hidden>Typical</span>}
              {l.typical && <span className="sr-only">, typical</span>}
            </label>
          ))}
          <label className="calc-card calc-level calc-level-custom">
            <input type="radio" name={name} checked={isCustom} onChange={() => setCustom(true)} className="sr-only" />
            <span className="calc-card-body calc-card-compact">
              <span className="calc-level-label">Custom</span>
              <span className="calc-card-line calc-level-value">Type a number</span>
            </span>
          </label>
        </div>
      </div>
      {isCustom && (
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <Stepper id={inputId} label={unit} value={value} onChange={onChange} step={unit === "emails" ? 1000 : 100} />
          <label htmlFor={inputId} className="text-small text-ink-700">{unit} a month</label>
        </div>
      )}
      {note && <p className="mt-3 text-small text-ink-600">{note}</p>}
    </fieldset>
  );
}

function Panel({ children, label }: { children: ReactNode; label: string }) {
  return (
    <section aria-label={label} className="rounded-[1.75rem] bg-white p-6 md:p-8">
      {children}
    </section>
  );
}

/* ---------- Plan recommendation ---------- */

function recommend(who: Inputs["who"], subs: number): { plan: PlanId; reason: string } {
  if (who === "own") return { plan: "starter", reason: "Starter fits: one business, no reselling." };
  if (subs <= 3) return { plan: "starter", reason: `Starter fits: it covers up to 3 client accounts. Pick Unlimited if you want to rebill usage to clients.` };
  return { plan: "unlimited", reason: `Unlimited fits: more than 3 client accounts, and you can rebill phone and email at cost.` };
}

const textLevels: LevelOpt[] = [
  { key: "none", title: "None", amount: 0, line: "No texting" },
  { key: "little", title: "A little", amount: 500, line: "About 500" },
  { key: "regular", title: "Regular", amount: 2000, line: "About 2,000", typical: true },
  { key: "lot", title: "A lot", amount: 10000, line: "About 10,000" },
];
const callLevels: LevelOpt[] = [
  { key: "none", title: "None", amount: 0, line: "No calls" },
  { key: "little", title: "A little", amount: 300, line: "About 300 min" },
  { key: "regular", title: "Regular", amount: 600, line: "About 600 min", typical: true },
  { key: "lot", title: "A lot", amount: 2000, line: "About 2,000 min" },
];
const emailLevels: LevelOpt[] = [
  { key: "none", title: "None", amount: 0, line: "No email" },
  { key: "little", title: "A little", amount: 1000, line: "About 1,000" },
  { key: "regular", title: "Regular", amount: 10000, line: "About 10,000", typical: true },
  { key: "lot", title: "A lot", amount: 50000, line: "About 50,000" },
];

/* ---------- The calculator ---------- */

export function CostCalculator() {
  const [i, setI] = useState<Inputs>(defaults);
  const [copied, setCopied] = useState("");
  const [inView, setInView] = useState(false);
  const [announce, setAnnounce] = useState("");
  const planTouched = useRef(false);
  const numbersTouched = useRef(false);
  const lastA2p = useRef<A2pId>(defaults.a2p);
  const used = useRef(false);
  const ready = useRef(false);
  const root = useRef<HTMLDivElement>(null);
  const fineTune = useRef<HTMLDetailsElement>(null);
  const r = useMemo(() => calculate(i), [i]);
  const monthly = useTween(r.monthly);

  // Restore a shared link's choices after hydration (the server renders the defaults).
  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      if (window.location.search) {
        const q = new URLSearchParams(window.location.search);
        setI(fromQuery(window.location.search));
        planTouched.current = q.has("p");
        numbersTouched.current = q.has("ln");
      }
      ready.current = true;
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  // Keep the link in sync with the choices.
  useEffect(() => {
    if (!ready.current) return;
    const t = setTimeout(() => {
      const q = toQuery(i);
      window.history.replaceState(null, "", q ? `?${q}` : window.location.pathname);
    }, 250);
    return () => clearTimeout(t);
  }, [i]);

  // Phones: show the total bar while the questions are on screen, and hide it once the summary itself is visible.
  useEffect(() => {
    const el = root.current;
    const total = document.getElementById("calc-total");
    if (!el || !total) return;
    let calcOn = false;
    let totalOn = false;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.target === el) calcOn = e.isIntersecting;
          else totalOn = e.intersectionRatio >= 0.99;
        }
        setInView(calcOn && !totalOn);
      },
      { threshold: [0, 0.99, 1] },
    );
    io.observe(el);
    io.observe(total);
    return () => io.disconnect();
  }, []);

  const update = (patch: Partial<Inputs>) => {
    setI((prev) => {
      const next = { ...prev, ...patch };
      if ("plan" in patch) planTouched.current = true;
      if ("localNumbers" in patch) numbersTouched.current = true;
      if ("who" in patch && patch.who === "own") next.subAccounts = 1;
      if (("who" in patch || "subAccounts" in patch) && !planTouched.current) next.plan = recommend(next.who, next.subAccounts).plan;
      // One number per business while texting or calling, until set by hand.
      if (!numbersTouched.current && ("who" in patch || "subAccounts" in patch || "sms" in patch || "callOutMin" in patch)) {
        next.localNumbers = next.sms > 0 || next.callOutMin + next.callInMin > 0 ? next.subAccounts : 0;
      }
      // US texting needs A2P registration: on when texting, off when not.
      if ("a2p" in patch && patch.a2p !== "none") lastA2p.current = patch.a2p!;
      if ("sms" in patch) next.a2p = next.sms > 0 ? (prev.a2p === "none" ? lastA2p.current : prev.a2p) : "none";
      if (next.plan !== "founder" && next.aiPlan === "starter") next.aiPlan = "none";
      next.aiSubAccounts = Math.min(Math.max(1, next.aiSubAccounts), next.subAccounts);
      return next;
    });
    if (!used.current) { used.current = true; track("calculator_used", { tool: "ghl_cost" }); }
  };
  const setAddon = (id: AddonId, q: number) => update({ addons: { ...i.addons, [id]: q } });

  const flash = (what: string) => { setCopied(what); setTimeout(() => setCopied(""), 2000); };
  const copyLink = async () => {
    try { await navigator.clipboard.writeText(window.location.href); flash("link"); track("calculator_share", { tool: "ghl_cost" }); } catch { flash("fail"); }
  };
  const copyBreakdown = async () => {
    const lines = [
      "GoHighLevel cost estimate",
      `Monthly: ${usd(r.monthly)}`,
      r.oneTime ? `One-time US texting registration (A2P 10DLC): ${usd(r.oneTime)}` : "",
      `First year: ${usd(r.yearly)}`,
      "",
      ...r.groups.filter((g) => g.lines.length).flatMap((g) => [`${g.name}: ${usd(g.total)}`, ...g.lines.map((l) => `  ${l.label} (${l.detail}): ${usd(l.amount)}`), ""]),
      "HighLevel's published US prices, checked 1 January 2027. Taxes not included.",
      window.location.href,
    ].filter((l, idx, arr) => !(l === "" && arr[idx - 1] === ""));
    try { await navigator.clipboard.writeText(lines.join("\n")); flash("breakdown"); track("calculator_copy", { tool: "ghl_cost" }); } catch { flash("fail"); }
  };
  const reset = () => { planTouched.current = false; numbersTouched.current = false; lastA2p.current = defaults.a2p; setI({ ...defaults, addons: {} }); };
  const openPlans = () => {
    const d = fineTune.current;
    if (!d) return;
    d.open = true;
    requestAnimationFrame(() => document.querySelector<HTMLInputElement>("#calc-plan input:checked")?.focus());
  };

  const agency = i.who === "agency";
  const subs = i.subAccounts;
  const calls = i.callOutMin + i.callInMin;
  const setCalls = (v: number) => update({ callOutMin: Math.ceil(v / 2), callInMin: Math.floor(v / 2) });
  const reco = recommend(i.who, subs);
  const cents = Math.round(monthly * 100);
  const g = (id: string) => r.groups.find((x) => x.id === id)!.total;
  const usage = g("phone") + g("email");
  const extras = g("ai") + g("addons");
  const usageWhat = listJoin([i.sms > 0 && "texts", calls > 0 && "calls", i.emails > 0 && "email"].filter(Boolean) as string[]) || "your phone number";
  const sentence =
    `About ${usd(r.monthly, 0)}/month: ${usd(plans[i.plan].price, 0)} plan` +
    (usage >= 0.5 ? ` + about ${usd(usage, 0)} for ${usageWhat}` : "") +
    (extras >= 0.5 ? ` + about ${usd(extras, 0)} for AI and add-ons` : "");
  const addonOrder: AddonId[] = ["whatsapp", "seo", "listings", "prospecting", "clientPortal", "wordpress", "dedicatedIp", "whiteLabelApp", "hipaa", "premiumSupport"];
  const addonInfo: Partial<Record<AddonId, Term>> = { dedicatedIp: "dedicatedIp", hipaa: "hipaa", whiteLabelApp: "whiteLabelApp" };

  // Announce the total to screen readers once the visitor pauses, not on every keystroke.
  useEffect(() => {
    if (!ready.current) return;
    const t = setTimeout(() => setAnnounce(`${sentence}.`), 700);
    return () => clearTimeout(t);
  }, [sentence]);

  return (
    <div ref={root} className="calc" data-calculator>
      <div className="calc-layout grid items-start gap-5 lg:gap-8">
        <div className="calc-questions flex min-w-0 flex-col gap-4 md:gap-5">
          <div className="px-1 pb-2">
            <h2 className="font-display text-[clamp(1.75rem,1.3rem+1.6vw,2.5rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-ink-950">Your quick estimate</h2>
            <p className="mt-3 max-w-[52ch] text-ink-700">Four questions. We&apos;ve filled in typical answers, so change only what&apos;s different for you.</p>
          </div>

          <Panel label="Who it's for">
            <Cards
              legend="Who is GoHighLevel for?"
              value={i.who}
              onChange={(v) => update({ who: v })}
              options={[
                { value: "own", title: "My business", line: "One business, one account" },
                { value: "agency", title: "My agency's clients", line: "A separate account for each client" },
              ]}
            />
            {agency && (
              <div className="mt-6">
                <NumberRow
                  label="How many clients?"
                  noun="clients"
                  hint={<>Each client gets its own sub-account <Info term="subAccount" /></>}
                  value={subs}
                  onChange={(v) => update({ subAccounts: v })}
                  min={1}
                  max={1000}
                />
              </div>
            )}
          </Panel>

          <Panel label="Texting">
            <Level
              legend="How many text messages a month?"
              hint={<>Sent and received, {agency ? "all clients together" : "all together"}. A long text can count as more than one SMS segment <Info term="segment" /></>}
              value={i.sms}
              levels={textLevels}
              onChange={(v) => update({ sms: v })}
              unit="texts"
            />
          </Panel>

          <Panel label="Calls">
            <Level
              legend="How many call minutes a month, in total?"
              hint={agency ? "Incoming and outgoing, all clients together." : "Incoming and outgoing together."}
              note="We split your minutes 50/50 between incoming and outgoing calls, which are priced slightly differently."
              value={calls}
              levels={callLevels}
              onChange={setCalls}
              unit="minutes"
            />
          </Panel>

          <Panel label="Email">
            <Level
              legend="How many emails a month?"
              hint={agency ? "Newsletters, follow-ups and automated emails, all clients together." : "Newsletters, follow-ups and automated emails."}
              value={i.emails}
              levels={emailLevels}
              onChange={(v) => update({ emails: v })}
              unit="emails"
            />
          </Panel>

          <details ref={fineTune} className="calc-more group rounded-[1.75rem] bg-white">
            <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 rounded-[1.75rem] px-6 py-5 md:px-8 [&::-webkit-details-marker]:hidden">
              <span>
                <span className="block font-display text-[1.25rem] font-semibold tracking-[-0.02em] text-ink-950">Fine-tune your estimate</span>
                <span className="mt-0.5 block text-small text-ink-600">Plan, AI, phone numbers, US texting registration and add-ons</span>
              </span>
              <Icon name="plus" className="size-5 shrink-0 transition-transform duration-200 group-open:rotate-45" />
            </summary>
            <div className="flex flex-col gap-10 px-6 pb-8 pt-2 md:px-8">
              <div id="calc-plan">
                <Cards<PlanId>
                  legend="Plan"
                  hint={<>{reco.reason} Unlimited and Founder can pass usage on to clients (rebilling <Info term="rebilling" />). Founder adds SaaS mode <Info term="saas" /></>}
                  value={i.plan}
                  onChange={(v) => update({ plan: v })}
                  cols={3}
                  options={(Object.keys(plans) as PlanId[]).map((id) => ({
                    value: id,
                    title: `${plans[id].name}, $${plans[id].price}/mo`,
                    line: plans[id].note,
                    tag: id === reco.plan ? "Recommended" : undefined,
                  }))}
                />
              </div>

              <div className="flex flex-col gap-6">
                <Cards
                  legend="AI agents"
                  hint={<>Conversation AI <Info term="convAi" /> replies to messages and Voice AI <Info term="voiceAi" /> answers calls. Content AI writing help is free for agency users and billed per use for sub-account users without an AI plan. Unlimited is subject to fair use <Info term="fairUse" /></>}
                  value={i.aiPlan}
                  onChange={(v) => update({ aiPlan: v })}
                  cols={i.plan === "founder" ? 4 : 3}
                  options={[
                    { value: "none" as const, title: "No AI plan", line: "Pay per use if you try it" },
                    ...(i.plan === "founder" ? [{ value: "starter" as const, title: `AI Starter, $${aiPlans.starter.price}/mo`, line: "AI assistants only. Founder plan only." }] : []),
                    { value: "growth" as const, title: `AI Growth, $${aiPlans.growth.price}/mo`, line: "1,000 replies and 100 call minutes a month" },
                    { value: "unlimited" as const, title: `AI Unlimited, $${aiPlans.unlimited.price}/mo`, line: "Unlimited replies and call minutes" },
                  ]}
                />
                {agency && i.aiPlan !== "none" && (
                  <NumberRow label="How many clients get the AI plan?" noun="clients with the AI plan" hint={`Charged per client, up to ${subs}`} value={i.aiSubAccounts} onChange={(v) => update({ aiSubAccounts: v })} min={1} max={subs} />
                )}
                {(i.aiPlan === "none" || i.aiPlan === "starter") && (
                  <>
                    <NumberRow label="Voice AI minutes, pay per use" noun="Voice AI minutes" hint={`$${voiceAi.low.toFixed(2)} a minute without an AI plan, plus phone minutes`} value={i.voiceMin} onChange={(v) => update({ voiceMin: v })} step={50} />
                    {i.voiceMin > 0 && <Switch label="Use the premium voice model" hint={`$${voiceAi.high.toFixed(2)} a minute (GPT Realtime) instead of $${voiceAi.low.toFixed(2)} (Gemini Live)`} checked={i.voiceRate === "high"} onChange={(v) => update({ voiceRate: v ? "high" : "low" })} />}
                  </>
                )}
              </div>

              <fieldset className="flex min-w-0 flex-col gap-6">
                <legend className="calc-legend mb-2">Phone</legend>
                <NumberRow label="Phone numbers" hint={`$1.15 a month each. We've set one per ${agency ? "client" : "business"}.`} value={i.localNumbers} onChange={(v) => update({ localNumbers: v })} max={1000} />
                <NumberRow label="Toll-free numbers" hint="$2.15 a month each" value={i.tollFreeNumbers} onChange={(v) => update({ tollFreeNumbers: v })} max={1000} />
                <NumberRow label="Picture messages sent" hint={<>MMS <Info term="mms" />, $0.022 each</>} value={i.mms} onChange={(v) => update({ mms: v })} step={100} />
                <Switch label="Record calls" hint="$0.0025 a minute" checked={i.recording} onChange={(v) => update({ recording: v })} />
                <Switch label="Transcribe calls" hint="$0.024 a minute" checked={i.transcription} onChange={(v) => update({ transcription: v })} />
                <Switch label="Include carrier fees" hint={<>Carrier fees <Info term="carrier" /> are about half a cent per text. We use $0.0045 as an average.</>} checked={i.carrierFees} onChange={(v) => update({ carrierFees: v })} />
                {i.sms > 0 && (
                  <SelectRow<A2pId>
                    label="US texting registration type"
                    hint={<>A2P 10DLC <Info term="a2p" />: {usd(a2p[i.a2p].oneTime)} once, then {usd(a2p[i.a2p].monthly)} a month</>}
                    value={i.a2p}
                    onChange={(v) => update({ a2p: v })}
                    options={(["sole", "lowvolume", "standard"] as A2pId[]).map((id) => ({ value: id, label: a2p[id].name }))}
                  />
                )}
              </fieldset>

              <fieldset className="flex min-w-0 flex-col gap-6">
                <legend className="calc-legend mb-2">Email</legend>
                <NumberRow label="Email addresses checked" noun="email checks" hint="Email validation, $2.50 per 1,000" value={i.validations} onChange={(v) => update({ validations: v })} step={1000} />
              </fieldset>

              <fieldset className="flex min-w-0 flex-col gap-2">
                <legend className="calc-legend mb-2">Add-ons</legend>
                <ul className="flex flex-col">
                  {addonOrder.map((id) => {
                    const ad = addons[id];
                    const qty = i.addons[id] ?? 0;
                    const blocked = id === "dedicatedIp" && i.plan === "starter";
                    const info = addonInfo[id];
                    return (
                      <li key={id} className="calc-addon">
                        <Switch
                          label={ad.name}
                          hint={
                            <>
                              {blocked ? "Needs the Unlimited or Founder plan" : `$${ad.price} a month${ad.per === "account" ? "" : ` per ${ad.per}`}${ad.note ? `. ${ad.note}` : ""}`}
                              {info && <> <Info term={info} /></>}
                            </>
                          }
                          checked={qty > 0}
                          onChange={(v) => setAddon(id, v ? (ad.per === "sub-account" ? subs : 1) : 0)}
                        />
                        {qty > 0 && ad.per !== "account" && (
                          <div className="mt-3">
                            <NumberRow label={ad.per === "site" ? "Sites" : ad.per === "IP" ? "IPs" : "Sub-accounts"} value={qty} onChange={(v) => setAddon(id, v)} min={1} max={1000} />
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>
                <div className="mt-4">
                  <NumberRow label="Workflow premium actions" noun="premium actions" hint="$0.01 each, such as AI decision or summary steps" value={i.premiumActions} onChange={(v) => update({ premiumActions: v })} step={500} />
                </div>
              </fieldset>
            </div>
          </details>
        </div>

        {/* Result */}
        <aside id="calc-summary" className="calc-summary" aria-labelledby="calc-total-label">
          <div className="calc-result on-dark rounded-[1.75rem] bg-ink-950 p-6 text-ink-50 md:p-8">
            <h2 id="calc-total-label" className="text-[1rem] font-normal text-ink-300">Your estimated monthly cost</h2>
            <p id="calc-total" className="mt-2 font-display font-semibold leading-none tracking-[-0.045em] tabular-nums text-gold-500" aria-hidden>
              <span className="calc-total-big text-[clamp(3.25rem,2rem+5vw,5rem)]">${fmt(Math.floor(cents / 100))}</span>
              <span className="align-top text-[1.375rem] tracking-[-0.02em]">.{String(cents % 100).padStart(2, "0")}</span>
            </p>
            <p className="sr-only" aria-live="polite">{announce}</p>
            <p className="calc-result-sentence mt-4 text-[1.0625rem] leading-snug text-ink-100">{sentence}.</p>

            <dl className="calc-result-facts mt-6 flex flex-col gap-3 text-[0.9375rem]">
              {r.oneTime > 0 && (
                <div className="calc-fact">
                  <dt className="text-ink-300">
                    One-time fee <Info term="a2p" dark />
                    <span className="calc-fact-note">US texting registration, required by phone carriers.</span>
                  </dt>
                  <dd className="tabular-nums text-ink-50">{usd(r.oneTime)}</dd>
                </div>
              )}
              <div className="calc-fact">
                <dt className="text-ink-300">First-year total</dt>
                <dd className="tabular-nums text-ink-50">{usd(r.yearly)}</dd>
              </div>
              {i.plan !== "starter" && r.rebillable > 0 && (
                <div className="calc-fact">
                  <dt className="text-ink-300">
                    You can rebill <Info term="rebilling" dark />
                  </dt>
                  <dd className="tabular-nums text-ink-50">{usd(r.rebillable)}</dd>
                </div>
              )}
            </dl>

            {r.warnings.length > 0 && (
              <ul className="mt-4 flex flex-col gap-2">
                {r.warnings.map((w) => (
                  <li key={w} className="rounded-2xl bg-ink-900 px-4 py-3 text-small leading-snug text-gold-400">{w}</li>
                ))}
              </ul>
            )}

            <Link href="/book" data-track="book_call_click" data-track-location="calculator_summary" className="calc-result-cta btn btn-gold mt-6 w-full">
              Get it set up for you
              <Icon name="arrow" className="size-4" />
            </Link>

            <details className="calc-breakdown group mt-4">
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 rounded-xl text-[0.9375rem] font-semibold text-ink-100 [&::-webkit-details-marker]:hidden">
                See full breakdown
                <Icon name="plus" className="size-4 shrink-0 transition-transform duration-200 group-open:rotate-45" />
              </summary>
              <div className="flex flex-col pb-2">
                <div className="mt-2 rounded-2xl bg-ink-900 p-4 text-[0.9375rem] leading-snug">
                  <p className="font-semibold text-ink-50">{i.plan === reco.plan ? `Recommended plan: ${plans[i.plan].name}` : `You picked ${plans[i.plan].name}`}</p>
                  <p className="mt-1 text-ink-300">{reco.reason}</p>
                  <button type="button" onClick={openPlans} className="calc-link mt-1">Change plan</button>
                </div>

                {i.plan !== "starter" && r.rebillable > 0 && (
                  <p className="mt-3 text-small text-ink-300">
                    {i.plan === "founder" ? "You can rebill phone, email and AI usage, with a markup you set." : "You can rebill phone and email usage, at cost, to each client."}
                  </p>
                )}
                {agency && subs > 1 && (
                  <p className="mt-3 flex justify-between gap-4 text-[0.9375rem] text-ink-100">
                    <span>Per client</span>
                    <span className="font-semibold tabular-nums">{usd(r.perSubAccount)}</span>
                  </p>
                )}

                {r.groups.map((grp) => (
                  <div key={grp.id} className="calc-group py-3">
                    <p className="flex justify-between gap-4 text-[0.9375rem] font-semibold text-ink-100">
                      <span>{grp.name}</span>
                      <span className="tabular-nums">{usd(grp.total)}</span>
                    </p>
                    {grp.lines.length > 0 ? (
                      <ul className="mt-1 text-small">
                        {grp.lines.map((l) => (
                          <li key={l.label} className="flex justify-between gap-4 py-1">
                            <span className="min-w-0 text-ink-300">{l.label}<span className="block text-ink-400">{l.detail}</span></span>
                            <span className="shrink-0 tabular-nums text-ink-200">{usd(l.amount)}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-1 text-small text-ink-400">Nothing added</p>
                    )}
                  </div>
                ))}

                <div className="mt-3 grid grid-cols-2 gap-2.5">
                  <button type="button" onClick={copyLink} className="btn btn-outline-dark min-h-11 px-3">{copied === "link" ? "Link copied" : "Copy link"}</button>
                  <button type="button" onClick={copyBreakdown} className="btn btn-outline-dark min-h-11 px-3">{copied === "breakdown" ? "Copied" : "Copy breakdown"}</button>
                </div>
                <button type="button" onClick={reset} className="mt-2 min-h-11 w-full text-small text-ink-400 transition-colors hover:text-ink-50">Start again</button>
                <p className="mt-2 text-small leading-relaxed text-ink-400">
                  Usage is charged to the wallet <Info term="wallet" dark /> in your account as you go.
                </p>
              </div>
            </details>
            <span className="sr-only" role="status">{copied === "link" ? "Link copied" : copied === "breakdown" ? "Breakdown copied" : copied === "fail" ? "Copy failed" : ""}</span>

            <p className="mt-3 text-small leading-relaxed text-ink-400">
              HighLevel&apos;s published US and Canada prices, checked 1 January 2027. Taxes not included.
            </p>
          </div>
        </aside>
      </div>

      {/* Phones: the running total, pinned to the bottom while the questions are on screen */}
      <a href="#calc-summary" className="calc-mobile-total on-dark lg:hidden" data-show={inView || undefined} tabIndex={inView ? 0 : -1} aria-hidden={!inView}>
        <span>
          <span className="block text-small text-ink-300">Estimated monthly cost</span>
          <span className="block font-display text-[1.375rem] font-semibold leading-tight tabular-nums text-gold-500">{usd(r.monthly)}</span>
        </span>
        <span className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-ink-800 px-4 text-small font-semibold text-ink-50">
          See details
          <Icon name="arrowDown" className="size-4" />
        </span>
      </a>
    </div>
  );
}

function SelectRow<T extends string>({ label, hint, value, options, onChange }: { label: string; hint?: ReactNode; value: T; options: { value: T; label: string }[]; onChange: (v: T) => void }) {
  const id = useId();
  return (
    <div className="calc-row">
      <div className="min-w-0 flex-1 basis-[12rem]">
        <label htmlFor={id} className="block text-[1rem] font-medium text-ink-950">{label}</label>
        {hint && <p className="mt-0.5 text-small text-ink-600">{hint}</p>}
      </div>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value as T)} className="calc-select">
        {options.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
    </div>
  );
}
