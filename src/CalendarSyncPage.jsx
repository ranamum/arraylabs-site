import { useEffect, useState } from "react";
import { Header, Footer } from "./App.jsx";
import { BOOKING, checkEmail, suggestEmail, logLead } from "./leads.js";
import SCRIPT from "./calendar-sync/calendar-sync.gs?raw";

const STORE = "arraylabs-calendar-sync-email";
// Made by scripts/make-calendar-sync-pdf.mjs from this page; rerun it after editing the guide.
const PDF = "/downloads/two-calendar-fix.pdf";

// ---------- Diagram ----------
const H = 300, START = 9, END = 15;
const y = (h) => ((h - START) / (END - START)) * (H - 20) + 10;
const HOURS = [9, 10, 11, 12, 13, 14];
const hourLabel = (h) => (h > 12 ? h - 12 : h) + (h < 12 ? "am" : "pm");
const OWN = "own", OUT = "out", BLOCK = "block";
const PERSONAL = [
  { t: "Client kickoff", s: 9.5, e: 10.25, k: OWN },
  { t: "Board prep (outside invite)", s: 11, e: 12, k: OUT },
  { t: "[Work] Team standup", s: 13, e: 14, k: BLOCK },
];
const WORK = [
  { t: "Client kickoff", s: 9.5, e: 10.25, k: OWN },
  { t: "[Personal] Board prep", s: 11, e: 12, k: BLOCK },
  { t: "Team standup (outside invite)", s: 13, e: 14, k: OUT },
];
const evClass = {
  [OWN]: "bg-ink text-ink-foreground",
  [OUT]: "bg-primary text-primary-foreground",
  [BLOCK]: "border-2 border-dashed border-primary bg-background text-primary",
};

function Day({ events }) {
  return (
    <div className="relative rounded-md border bg-background" style={{ height: H }}>
      {HOURS.map((h) => (
        <div key={h} className="absolute inset-x-0 border-t border-dashed pl-1.5 font-mono text-[10px] text-muted-foreground sm:text-[11px]" style={{ top: y(h) }}>{hourLabel(h)}</div>
      ))}
      {events.map((v) => (
        <div key={v.t} className={`absolute left-2 right-1 rounded px-2 py-1 text-[11px] font-medium leading-tight sm:left-11 sm:right-2 sm:text-xs ${evClass[v.k]}`}
          style={{ top: y(v.s), height: y(v.e) - y(v.s) }}>{v.t}</div>
      ))}
    </div>
  );
}

function Diagram() {
  return (
    <figure className="break-inside-avoid rounded-lg border bg-card p-4 sm:p-6" aria-label="Diagram: a meeting on one calendar appears on the other as a real invite or a linked block">
      <div className="grid grid-cols-[minmax(0,1fr)_28px_minmax(0,1fr)] sm:grid-cols-[minmax(0,1fr)_48px_minmax(0,1fr)]">
        <p className="pb-3 text-sm font-semibold">Personal <span className="block font-mono text-[11px] font-normal text-muted-foreground">you@gmail.com</span></p>
        <span />
        <p className="pb-3 text-sm font-semibold">Work <span className="block font-mono text-[11px] font-normal text-muted-foreground">you@company.com</span></p>
        <Day events={PERSONAL} />
        <svg aria-hidden="true" width="100%" height={H} className="overflow-visible">
          {PERSONAL.map((v) => {
            const yy = y((v.s + v.e) / 2);
            const c = v.k === OWN ? "#151515" : "#c8501e";
            return (
              <g key={v.t}>
                <line x1="0" x2="100%" y1={yy} y2={yy} stroke={c} strokeWidth="4" strokeLinecap="round" />
                <circle cx="50%" cy={yy} r="6" fill="#fbfaf7" stroke={c} strokeWidth="3" />
              </g>
            );
          })}
        </svg>
        <Day events={WORK} />
      </div>
      <figcaption className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted-foreground">
        <span className="flex items-center gap-2"><i className="inline-block h-3 w-3 rounded-sm bg-ink" />Your meeting, invited on both</span>
        <span className="flex items-center gap-2"><i className="inline-block h-3 w-3 rounded-sm bg-primary" />Outside meeting</span>
        <span className="flex items-center gap-2"><i className="inline-block h-3 w-3 rounded-sm border-2 border-dashed border-primary" />Linked block</span>
      </figcaption>
    </figure>
  );
}

// ---------- Gate ----------
function Gate({ onUnlock }) {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [error, setError] = useState("");
  const [touched, setTouched] = useState(false);
  const [trap, setTrap] = useState("");
  const suggestion = suggestEmail(email);
  const field = "w-full rounded-md border bg-card px-4 py-3 text-base outline-none focus:border-foreground";

  function submit(e) {
    e.preventDefault();
    setTouched(true);
    const msg = checkEmail(email);
    setError(msg);
    if (msg) return;
    const clean = email.trim();
    if (!trap) logLead({ email: clean, name: name.trim(), company: company.trim(), source: "Calendar sync guide" });
    onUnlock(clean);
  }

  return (
    <form onSubmit={submit} noValidate className="mt-8 max-w-md space-y-3">
      <div>
        <label htmlFor="email" className="label">Work email</label>
        <input id="email" type="email" inputMode="email" autoComplete="email" spellCheck="false" placeholder="you@company.com" value={email}
          aria-invalid={!!error} aria-describedby="email-msg"
          onChange={(e) => { setEmail(e.target.value); if (touched) setError(checkEmail(e.target.value)); }}
          onBlur={() => { if (email.trim()) { setTouched(true); setError(checkEmail(email)); } }}
          className={`mt-2 ${field} ${error ? "border-primary" : "border-foreground/20"}`} />
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="label">First name</label>
          <input id="name" type="text" autoComplete="given-name" value={name} onChange={(e) => setName(e.target.value)} className={`mt-2 ${field} border-foreground/20`} />
        </div>
        <div>
          <label htmlFor="company" className="label">Company</label>
          <input id="company" type="text" autoComplete="organization" value={company} onChange={(e) => setCompany(e.target.value)} className={`mt-2 ${field} border-foreground/20`} />
        </div>
      </div>
      <input tabIndex={-1} autoComplete="off" aria-hidden="true" value={trap} onChange={(e) => setTrap(e.target.value)} name="website" className="absolute -left-[9999px] h-0 w-0 opacity-0" />
      <p id="email-msg" role="status" className="min-h-5 text-sm text-primary">
        {error}
        {!error && suggestion && (
          <>Did you mean <button type="button" onClick={() => { setEmail(suggestion); setError(""); }} className="underline underline-offset-4">{suggestion}</button>?</>
        )}
      </p>
      <button type="submit" className="w-full rounded-md bg-ink px-6 py-3.5 text-sm font-medium text-ink-foreground transition hover:bg-primary sm:w-auto">Get the guide and script</button>
      <p className="text-xs text-muted-foreground">We send occasional notes on practical AI automation. Unsubscribe any time.</p>
    </form>
  );
}

// ---------- Guide ----------
function CopyButton() {
  const [label, setLabel] = useState("Copy script");
  async function copy() {
    try { await navigator.clipboard.writeText(SCRIPT); setLabel("Copied"); }
    catch { setLabel("Select and copy"); }
    setTimeout(() => setLabel("Copy script"), 2000);
  }
  function download() {
    const url = URL.createObjectURL(new Blob([SCRIPT], { type: "text/plain;charset=utf-8" }));
    const a = Object.assign(document.createElement("a"), { href: url, download: "calendar-sync.gs" });
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  return (
    <div className="absolute right-3 top-3 flex gap-2 print:hidden">
      <button type="button" onClick={download} className="rounded-md border border-ink-foreground/30 px-4 py-2 text-sm font-medium text-ink-foreground transition hover:border-ink-foreground">Download script</button>
      <button type="button" onClick={copy} className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition hover:opacity-90">{label}</button>
    </div>
  );
}

const RULES = [
  ["A meeting you organized, with at least one other guest", "Your other address is added as a guest and accepts automatically. Both calendars show the real meeting with the same video link."],
  ["An outside invite you have not declined", "A private block titled like \"[Personal] Board prep\", with the join link and a link back to the original. It moves with the meeting and disappears if it is cancelled or declined."],
  ["An outside meeting that already invites both addresses", "Nothing. Both calendars have it already."],
  [<>A solo event, an all-day event, or a title in <code>SKIP_TITLES</code></>, "Nothing. Add these by hand if you want them on both."],
];

function H2({ id, children }) {
  return <h2 id={id} className="mt-14 scroll-mt-6 break-after-avoid text-3xl leading-tight first:mt-0 md:text-4xl print:mt-10">{children}</h2>;
}

function Guide() {
  return (
    <div className="guide max-w-3xl text-lg leading-relaxed [&_code]:rounded [&_code]:bg-accent [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[0.85em] [&_li]:mb-2 [&_ol]:mt-4 [&_ol]:list-decimal [&_ol]:pl-6 [&_p]:mt-4 [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-6">
      <nav className="mb-4 flex gap-5 overflow-x-auto border-b pb-3 print:hidden font-mono text-xs uppercase tracking-[0.12em]">
        {[["why", "Why"], ["share", "Share"], ["allow", "Allow"], ["install", "Install"], ["rules", "Rules"], ["limits", "Limits"]].map(([id, t]) => (
          <a key={id} href={`#${id}`} className="shrink-0 text-muted-foreground hover:text-foreground">{t}</a>
        ))}
      </nav>

      <H2 id="why">Why two calendars drift apart</H2>
      <p>I run my consultancy from a Google Workspace account and my life from a personal Gmail account. Meetings landed on one calendar and people booked over them on the other. The fix took an afternoon: share the two calendars with each other, then run a small Google Apps Script in each account.</p>
      <p>Now every real meeting blocks both calendars. I join any call from whichever browser I have open. In this guide, <b>you@gmail.com</b> is the personal account and <b>you@company.com</b> is the Workspace account. Swap in your own.</p>

      <H2 id="share">Step 1: Share each calendar with the other account</H2>
      <p>Sharing gives each account a view of the other calendar. It also gives the script permission to write blocks there. Do this on a computer, in Google Calendar on the web.</p>
      <ol>
        <li>Sign in to calendar.google.com as you@gmail.com.</li>
        <li>Click the gear icon, then <b>Settings</b>.</li>
        <li>Under <b>Settings for my calendars</b>, click your calendar.</li>
        <li>Under <b>Share with specific people or groups</b>, click <b>Add people and groups</b>.</li>
        <li>Enter you@company.com. Set the permission to <b>Make changes to events</b>. Click <b>Send</b>.</li>
        <li>Open the email Google sends to you@company.com and add the calendar. If it never arrives, go to Google Calendar as you@company.com, click <b>+</b> next to <b>Other calendars</b>, choose <b>Subscribe to calendar</b> and enter you@gmail.com.</li>
        <li>Repeat the other way: sign in as you@company.com and share with you@gmail.com.</li>
      </ol>
      <p>If the Workspace account only offers <b>See only free/busy</b>, the admin setting in Step 2 is blocking full sharing.</p>

      <H2 id="allow">Step 2: Allow full sharing in Google Workspace</H2>
      <p>Google treats a personal Gmail address as outside your Workspace domain, and Workspace limits what outsiders can see by default. As the admin, raise that limit once.</p>
      <ol>
        <li>Go to admin.google.com as your Workspace admin.</li>
        <li>Open <b>Apps</b>, then <b>Google Workspace</b>, then <b>Calendar</b>.</li>
        <li>Click <b>Sharing settings</b>, then <b>External sharing options for primary calendars</b>. Use the external option, not the internal one.</li>
        <li>Choose <b>Share all information, and outsiders can change calendars</b>. Click <b>Save</b>.</li>
        <li>Go back to Step 1 and set you@gmail.com to <b>Make changes to events</b>.</li>
      </ol>
      <p>This sets a ceiling, not a default. Nobody outside gets access unless you add them by name. The change can take up to 24 hours to apply.</p>

      <H2 id="install">Step 3: Install the script in both accounts</H2>
      <p>The same script runs in each account. It detects which account it is in and treats the other as its partner. Google runs it on a calendar-change trigger, so there is nothing to deploy.</p>
      <ol>
        <li>Sign in to script.google.com as you@gmail.com and click <b>New project</b>. Name it "Calendar Sync".</li>
        <li>Delete the sample code and paste the script below. Change the two addresses in <code>ACCOUNTS</code> and <code>LABELS</code> to yours.</li>
        <li>In the left sidebar, click <b>+</b> next to <b>Services</b>. Pick <b>Google Calendar API</b> and click <b>Add</b>. Keep the identifier as <code>Calendar</code>.</li>
        <li>Click <b>Save</b>. Pick <b>setup</b> in the function dropdown and click <b>Run</b>.</li>
        <li>Approve the permissions. Google warns that the app is unverified because it is your own script. Click <b>Advanced</b>, then <b>Go to Calendar Sync</b>.</li>
        <li>Repeat steps 1 to 5 as you@company.com.</li>
      </ol>
      <p>To confirm it worked, click the clock icon (<b>Triggers</b>). You should see two entries for <b>sync</b>: one "From calendar" and one "Time-driven". Skip the <b>Deploy</b> button.</p>
      <div className="relative mt-6">
        <CopyButton />
        <pre className="max-h-[520px] overflow-auto rounded-lg bg-ink p-4 pt-16 font-mono text-[13px] leading-normal text-ink-foreground [font-variant-ligatures:none] print:max-h-none print:text-[9.5px] print:leading-[1.35] print:overflow-visible print:whitespace-pre-wrap print:border print:bg-card print:pt-4 print:text-foreground"><code className="!bg-transparent !p-0 !text-[13px] print:!text-[9.5px]">{SCRIPT}</code></pre>
      </div>

      <H2 id="rules">What the script does with each event</H2>
      <p>The script sorts every event in the next 60 days into one of four cases. It never emails anyone and never edits a meeting someone else organized.</p>
      <div className="mt-6 border-t text-base">
        <div className="hidden grid-cols-2 gap-6 border-b py-3 font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground md:grid print:grid">
          <span>Event on one calendar</span><span>What happens on the other</span>
        </div>
        {RULES.map(([a, b], i) => (
          <div key={i} className="grid break-inside-avoid gap-1 border-b py-4 md:grid-cols-2 md:gap-6 print:grid-cols-2 print:gap-6">
            <p className="!mt-0 font-medium">{a}</p>
            <p className="!mt-0 text-muted-foreground">{b}</p>
          </div>
        ))}
      </div>
      <p>Why invite yourself instead of copying the event: a real guest copy lets you join from either signed-in browser. The account that created the meeting stays the host. People who check your free time see only "busy" for the blocks.</p>

      <H2 id="limits">Tuning, limits and how to turn it off</H2>
      <p><b>Protect your booking link.</b> If you take bookings through a Google appointment schedule, open it, find <b>Booked appointment settings</b>, and add your other calendar to the calendars checked for availability.</p>
      <ul>
        <li><code>SKIP_TITLES</code> ignores events by title, for example <code>[/gym/i]</code>.</li>
        <li><code>DAYS_AHEAD</code> sets how far ahead it looks. The default is 60 days.</li>
        <li><code>MAX_WRITES</code> is a safety stop. If one run needs more than 40 changes, it changes nothing and lists them in the log.</li>
        <li><code>DRY_RUN = true</code> logs what it would do without touching either calendar.</li>
      </ul>
      <p>You can only add guests to meetings you organized; outside meetings get a linked block instead. Guests on your meetings see both of your addresses. For a recurring meeting, the script updates the whole series, so a single changed occurrence may be missed.</p>
      <p>To turn it off, open the project at script.google.com in each account, click <b>Triggers</b>, and delete both triggers.</p>
    </div>
  );
}

const STEPS = [
  ["Share", "Each calendar with the other account, with edit rights", "border-primary"],
  ["Allow", "Full external sharing in the Workspace admin console", "border-ink"],
  ["Install", "The same script in both accounts, then run setup once", "border-muted-foreground"],
];

export default function CalendarSyncPage() {
  const [unlocked, setUnlocked] = useState(false);
  useEffect(() => {
    const saved = localStorage.getItem(STORE);
    if (saved && !checkEmail(saved)) setUnlocked(true);
  }, []);

  function onUnlock(email) {
    localStorage.setItem(STORE, email);
    setUnlocked(true);
    requestAnimationFrame(() => document.getElementById("why")?.scrollIntoView({ behavior: "smooth", block: "start" }));
  }

  return (
    <main className="flex min-h-screen flex-col">
      <Header />
      <section className="mx-auto w-full max-w-6xl flex-1 px-6 pb-24 pt-4 md:pt-10">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-14">
          <div>
            <p className="label">Tool · Calendar sync</p>
            <h1 className="mt-4 text-5xl leading-[1.05] md:text-6xl">The two-calendar <em className="text-primary">fix</em></h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">Keep a personal Gmail calendar and a Google Workspace calendar in sync. Every real meeting blocks both, and you can join any call from either browser. One free script, about 10 minutes to set up.</p>
            <p className="mt-4 text-sm text-muted-foreground">A practitioner guide by Rana Mumtaz, ArrayLabs</p>
            {!unlocked && <Gate onUnlock={onUnlock} />}
            {unlocked && (
              <div className="mt-8 flex flex-wrap gap-3 print:hidden">
                <a href="#why" className="rounded-md bg-ink px-6 py-3.5 text-sm font-medium text-ink-foreground transition hover:bg-primary">Read the guide ↓</a>
                <a href={PDF} download="ArrayLabs - The two-calendar fix.pdf" className="rounded-md border border-foreground/20 px-6 py-3.5 text-sm font-medium transition hover:border-foreground">Download the guide (PDF)</a>
              </div>
            )}
          </div>
          <Diagram />
        </div>

        <div className="mt-14 grid break-inside-avoid gap-6 md:grid-cols-3 print:mt-10 print:grid-cols-3">
          {STEPS.map(([t, d, c]) => (
            <div key={t} className={`border-t-4 pt-4 ${c}`}>
              <p className="text-lg font-semibold">{t}</p>
              <p className="mt-1 text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>

        <div className="relative mt-16 border-t pt-12 print:mt-10 print:pt-0">
          <div className={unlocked ? "" : "pointer-events-none max-h-[560px] select-none overflow-hidden blur-[6px]"} aria-hidden={!unlocked} inert={unlocked ? undefined : ""}>
            <Guide />
          </div>
          {!unlocked && (
            <a href="#email" onClick={(e) => { e.preventDefault(); const el = document.getElementById("email"); el?.scrollIntoView({ behavior: "smooth", block: "center" }); el?.focus({ preventScroll: true }); }}
              className="absolute left-1/2 top-48 -translate-x-1/2 rounded-md bg-ink px-5 py-3 text-center text-sm font-medium text-ink-foreground shadow-lg">
              Enter your email above to read the full guide
            </a>
          )}
        </div>

        <div className="mt-16 flex break-inside-avoid flex-col items-start gap-6 rounded-lg border border-primary bg-card p-8 md:flex-row md:items-center md:justify-between md:p-10">
          <div className="max-w-2xl">
            <h2 className="text-3xl leading-tight md:text-4xl">This is one workflow. Your team has dozens.</h2>
            <p className="mt-3 text-lg leading-relaxed text-muted-foreground">ArrayLabs helps mid-market teams find the repetitive work an agent or a script can own, then builds it with them. Bring one workflow to a 30-minute call and leave with a plan.</p>
          </div>
          <a href={BOOKING} target="_blank" rel="noopener noreferrer" className="shrink-0 rounded-md bg-primary px-7 py-4 font-medium text-primary-foreground transition hover:opacity-90">Book a discovery call</a>
        </div>
      </section>
      <Footer />
    </main>
  );
}
