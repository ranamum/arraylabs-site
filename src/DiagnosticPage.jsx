import { useEffect, useRef, useState } from "react";
import { Header, Footer } from "./App.jsx";
import enc from "./diagnostic/content.enc.json";

const BOOKING = "https://calendar.app.google/ffDTLP91j4iDKKV98";
const STORE = "arraylabs-diagnostic-email";
const KEY = "BUILDRIGHT";
// Google Apps Script web app that appends rows to the "Array Labs – Diagnostic sign-ups" sheet.
const SHEET_ENDPOINT = "https://script.google.com/macros/s/AKfycbweAiYkB5rFIGmqEGjq523rDnuUSTKZd4XmnENn7wQwtpLjAi49J377z9072_e_Iz-T/exec";
const DEFAULT_POINTS = [1, 3, 5];
const pointsFor = (t) => t.points || DEFAULT_POINTS;

const fromB64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));

async function unlock(raw) {
  const code = raw.trim().toUpperCase();
  const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(code), "PBKDF2", false, ["deriveKey"]);
  const key = await crypto.subtle.deriveKey({ name: "PBKDF2", salt: fromB64(enc.salt), iterations: 250000, hash: "SHA-256" }, base, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
  const plain = await crypto.subtle.decrypt({ name: "AES-GCM", iv: fromB64(enc.iv) }, key, fromB64(enc.data));
  return JSON.parse(new TextDecoder().decode(plain));
}

const COMMON_DOMAINS = ["gmail.com", "yahoo.com", "hotmail.com", "outlook.com", "icloud.com", "aol.com", "live.com", "msn.com", "me.com", "protonmail.com"];
const TYPOS = { "gmial.com": "gmail.com", "gmai.com": "gmail.com", "gamil.com": "gmail.com", "gnail.com": "gmail.com", "gmail.co": "gmail.com", "gmail.con": "gmail.com", "gmaill.com": "gmail.com", "gmal.com": "gmail.com", "yaho.com": "yahoo.com", "yahooo.com": "yahoo.com", "yahoo.co": "yahoo.com", "yahoo.con": "yahoo.com", "hotmial.com": "hotmail.com", "hotmal.com": "hotmail.com", "hotmail.co": "hotmail.com", "hotmail.con": "hotmail.com", "outlok.com": "outlook.com", "outloo.com": "outlook.com", "outlook.co": "outlook.com", "iclod.com": "icloud.com", "icloud.co": "icloud.com" };

// Returns an error message, or "" when the address is well formed.
export function checkEmail(raw) {
  const email = raw.trim();
  if (!email) return "Enter your email address.";
  if (email.length > 254) return "That email address is too long.";
  const at = email.lastIndexOf("@");
  if (at === 0) return "Add the part before the @, like name@company.com.";
  if (at < 0 || email.indexOf("@") !== at) return "An email address needs exactly one @, like name@company.com.";
  const local = email.slice(0, at);
  const domain = email.slice(at + 1).toLowerCase();
  if (local.length > 64 || !/^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+$/.test(local) || local.startsWith(".") || local.endsWith(".") || local.includes(".."))
    return "The part before the @ isn't valid. Check for spaces or stray characters.";
  const labels = domain.split(".");
  if (labels.length < 2 || labels.some((l) => !/^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?$/.test(l)))
    return "The part after the @ isn't a valid domain, like company.com.";
  if (!/^[a-z]{2,}$/.test(labels[labels.length - 1])) return "The domain needs an ending like .com or .ai.";
  return "";
}

function suggestEmail(raw) {
  const email = raw.trim();
  const at = email.lastIndexOf("@");
  if (at < 1) return "";
  const domain = email.slice(at + 1).toLowerCase();
  const fix = TYPOS[domain];
  return fix && !COMMON_DOMAINS.includes(domain) ? `${email.slice(0, at)}@${fix}` : "";
}

function logLead(fields) {
  if (!SHEET_ENDPOINT) return;
  const body = new URLSearchParams({ ...fields, page: location.pathname });
  fetch(SHEET_ENDPOINT, { method: "POST", mode: "no-cors", body }).catch(() => {});
}

function Gate({ onUnlock }) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [touched, setTouched] = useState(false);
  const [busy, setBusy] = useState(false);
  const [trap, setTrap] = useState("");
  const suggestion = suggestEmail(email);

  async function submit(e) {
    e.preventDefault();
    setTouched(true);
    const msg = checkEmail(email);
    setError(msg);
    if (msg) return;
    setBusy(true);
    const clean = email.trim();
    if (!trap) logLead({ email: clean, source: "Started" });
    onUnlock(await unlock(KEY), clean);
  }

  return (
    <div className="max-w-xl">
      <p className="mt-8 text-lg leading-relaxed text-muted-foreground">Enter your email to take the diagnostic. When you finish, you'll see your score and get a PDF of your assessment by email.</p>
      <form onSubmit={submit} noValidate className="mt-8">
        <div className="flex flex-col gap-3 sm:flex-row">
          <label htmlFor="email" className="sr-only">Email address</label>
          <input id="email" type="email" inputMode="email" autoComplete="email" spellCheck="false" placeholder="you@company.com" value={email}
            aria-invalid={!!error} aria-describedby="email-msg"
            onChange={(e) => { setEmail(e.target.value); if (touched) setError(checkEmail(e.target.value)); }}
            onBlur={() => { if (email.trim()) { setTouched(true); setError(checkEmail(email)); } }}
            className={`flex-1 rounded-md border bg-card px-4 py-3 text-base outline-none focus:border-foreground ${error ? "border-primary" : "border-foreground/20"}`} />
          <input tabIndex={-1} autoComplete="off" aria-hidden="true" value={trap} onChange={(e) => setTrap(e.target.value)} name="website" className="absolute -left-[9999px] h-0 w-0 opacity-0" />
          <button type="submit" disabled={busy} className="rounded-md bg-ink px-6 py-3 text-sm font-medium text-ink-foreground transition hover:bg-primary disabled:opacity-60">
            {busy ? "Opening…" : "Start the diagnostic"}
          </button>
        </div>
        <p id="email-msg" role="status" className="mt-3 min-h-5 text-sm text-primary">
          {error}
          {!error && suggestion && (
            <>Did you mean <button type="button" onClick={() => { setEmail(suggestion); setError(""); }} className="underline underline-offset-4">{suggestion}</button>?</>
          )}
        </p>
      </form>
    </div>
  );
}

function Scorecard({ c, email }) {
  const [scores, setScores] = useState(() => c.tests.map(() => null));
  const answered = scores.filter((s) => s !== null).length;
  const total = scores.reduce((a, k, i) => a + (k === null ? 0 : pointsFor(c.tests[i])[k]), 0);
  const done = answered === c.tests.length;
  const [submitted, setSubmitted] = useState(false);
  const [nudge, setNudge] = useState(false);
  const result = submitted && done ? c.results.find((r) => total >= r.min && total <= r.max) : null;
  const set = (i, v) => { setScores((s) => s.map((x, j) => (j === i ? v : x))); setNudge(false); };
  const resultsRef = useRef(null);
  const missing = scores.map((v, i) => (v === null ? i + 1 : null)).filter(Boolean);

  function submit() {
    if (!done) {
      setNudge(true);
      document.getElementById(`test-${missing[0]}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    if (!submitted && email) logLead({ email, source: "Completed", answers: scores.join(",") });
    setSubmitted(true);
  }
  useEffect(() => {
    if (submitted) requestAnimationFrame(() => resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  }, [submitted]);

  return (
    <>
      <div className="mt-12 border-t pt-12">
        <p className="label">{c.problemTitle}</p>
        <div className="mt-5 max-w-3xl space-y-5 text-lg leading-relaxed">
          {c.problem.map((t, i) => <p key={i} className={i === 0 ? "border-l-2 border-primary pl-5 font-serif text-2xl leading-snug md:text-3xl" : "text-muted-foreground"}>{t}</p>)}
        </div>
      </div>

      <div className="mt-12 border-t pt-12">
        <p className="label">{c.partOne}</p>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{c.partOneIntro}</p>
        <ol className="mt-10 space-y-6">
          {c.tests.map((t, i) => (
            <li key={t.name} id={`test-${i + 1}`} className={`rounded-lg border bg-card p-6 md:p-8 ${nudge && scores[i] === null ? "border-primary" : ""}`}>
              <p className="label">{String(i + 1).padStart(2, "0")} · {t.area}</p>
              <h2 className="mt-3 text-2xl leading-tight md:text-3xl">{t.name}</h2>
              <p className="mt-3 max-w-3xl leading-relaxed">{t.q}</p>
              <div role="radiogroup" aria-label={t.name} className="mt-6 grid gap-3 md:grid-cols-3">
                {t.anchors.map((a, k) => {
                  const on = scores[i] === k;
                  return (
                    <button key={k} type="button" role="radio" aria-checked={on} onClick={() => set(i, k)}
                      className={`flex gap-3 rounded-md border p-4 text-left text-sm leading-relaxed transition ${on ? "border-ink bg-ink text-ink-foreground" : "border-foreground/15 text-muted-foreground hover:border-foreground hover:text-foreground"}`}>
                      <span aria-hidden="true" className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${on ? "border-primary" : "border-foreground/30"}`}>
                        {on && <span className="h-2 w-2 rounded-full bg-primary" />}
                      </span>
                      <span>{a}</span>
                    </button>
                  );
                })}
              </div>
            </li>
          ))}
        </ol>
        {!submitted && (
          <div className="mt-10 flex flex-col items-start gap-3">
            <button type="button" onClick={submit} className="rounded-md bg-primary px-7 py-4 font-medium text-primary-foreground transition hover:opacity-90">Submit and see my results</button>
            <p role="status" className="min-h-5 text-sm text-primary">
              {nudge && missing.length > 0 && `Answer ${missing.length === 1 ? "test" : "tests"} ${missing.join(", ").replace(/, (\d+)$/, " and $1")} to see your results.`}
            </p>
          </div>
        )}
      </div>

      {result && (
        <div ref={resultsRef} className="mt-12 scroll-mt-6 border-t pt-12 animate-rise" aria-live="polite">
          <p className="label">{c.partTwo}</p>
          <div className="mt-6 rounded-lg bg-ink p-8 text-ink-foreground md:p-10">
            <p className="font-mono text-xs uppercase tracking-[0.12em] opacity-60">Your score</p>
            <p className="mt-2 font-serif text-6xl leading-none md:text-7xl">{total}<span className="text-3xl opacity-50"> / 25</span></p>
            <h2 className="mt-8 text-3xl leading-tight md:text-4xl">{result.title}</h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed opacity-80">{result.body}</p>
            {email && SHEET_ENDPOINT && <p className="mt-8 border-t border-ink-foreground/15 pt-6 font-mono text-xs uppercase tracking-[0.12em] opacity-60">A PDF of your assessment is on its way to {email}</p>}
          </div>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {c.results.map((r) => (
              <li key={r.min} className={`rounded-lg border p-6 text-sm leading-relaxed transition ${result === r ? "border-primary" : "opacity-50"}`}>
                <p className="font-mono text-xs text-foreground">{r.min}–{r.max} points</p>
                <p className="mt-2 font-semibold text-foreground">{r.title}</p>
                <p className="mt-2 text-muted-foreground">{r.body}</p>
              </li>
            ))}
          </ul>
          <div className="mt-12 flex flex-col items-start gap-6 rounded-lg border border-primary bg-card p-8 md:flex-row md:items-center md:justify-between md:p-10">
            <div className="max-w-2xl">
              <h2 className="text-3xl leading-tight md:text-4xl">Want help deciding what to build next?</h2>
              <p className="mt-3 text-lg leading-relaxed text-muted-foreground">Book a free 30-minute discovery call. We'll walk through your results and the next steps for your initiative.</p>
            </div>
            <a href={BOOKING} target="_blank" rel="noopener noreferrer" className="shrink-0 rounded-md bg-primary px-7 py-4 font-medium text-primary-foreground transition hover:opacity-90">Book a free 30-minute discovery call</a>
          </div>
        </div>
      )}
    </>
  );
}

export default function DiagnosticPage() {
  const [content, setContent] = useState(null);
  const [email, setEmail] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const admin = params.get("code");
    const saved = localStorage.getItem(STORE);
    if (admin && admin.trim().toUpperCase() === KEY) {
      unlock(KEY).then(setContent);
      history.replaceState(null, "", location.pathname);
    } else if (saved && !checkEmail(saved)) {
      unlock(KEY).then((c) => { setEmail(saved); setContent(c); });
    }
  }, []);

  return (
    <main className="flex min-h-screen flex-col">
      <Header />
      <section className="mx-auto w-full max-w-6xl flex-1 px-6 pb-24 pt-4 md:pt-10">
        <p className="label">Diagnostic</p>
        <h1 className="mt-4 max-w-4xl text-4xl leading-[1.05] md:text-6xl">The AI Transformation <em className="text-primary">"What-to-Build"</em> Diagnostic Test</h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">A 5-minute diagnostic by Arraylabs.ai to prevent your team from shipping fast in the wrong direction.</p>
        {content ? <Scorecard c={content} email={email} /> : <Gate onUnlock={(c, e) => { localStorage.setItem(STORE, e); setEmail(e); setContent(c); }} />}
      </section>
      <Footer />
    </main>
  );
}
