import { useEffect, useRef, useState } from "react";
import { Header, Footer } from "./App.jsx";
import enc from "./diagnostic/content.enc.json";

const CALENDLY = "https://calendly.com/ranamum/30min";
const STORE = "arraylabs-diagnostic-code";
const ANCHOR_POINTS = [1, 3, 5];

const fromB64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));

async function unlock(raw) {
  const code = raw.trim().toUpperCase();
  const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(code), "PBKDF2", false, ["deriveKey"]);
  const key = await crypto.subtle.deriveKey({ name: "PBKDF2", salt: fromB64(enc.salt), iterations: 250000, hash: "SHA-256" }, base, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
  const plain = await crypto.subtle.decrypt({ name: "AES-GCM", iv: fromB64(enc.iv) }, key, fromB64(enc.data));
  return JSON.parse(new TextDecoder().decode(plain));
}

function Gate({ onUnlock }) {
  const [code, setCode] = useState("");
  const [state, setState] = useState("idle");

  async function submit(e) {
    e.preventDefault();
    if (!code.trim()) return;
    setState("checking");
    try {
      onUnlock(await unlock(code), code);
    } catch {
      setState("wrong");
    }
  }

  return (
    <div className="max-w-xl">
      <p className="mt-8 text-lg leading-relaxed text-muted-foreground">This diagnostic is shared with an access code. Enter yours below to begin.</p>
      <form onSubmit={submit} className="mt-8 flex flex-col gap-3 sm:flex-row">
        <label htmlFor="code" className="sr-only">Access code</label>
        <input id="code" value={code} onChange={(e) => { setCode(e.target.value); setState("idle"); }} autoComplete="off" autoCapitalize="characters" spellCheck="false" placeholder="Access code"
          className="flex-1 rounded-md border border-foreground/20 bg-card px-4 py-3 font-mono text-sm uppercase tracking-[0.12em] outline-none focus:border-foreground" />
        <button type="submit" disabled={state === "checking"} className="rounded-md bg-ink px-6 py-3 text-sm font-medium text-ink-foreground transition hover:bg-primary disabled:opacity-60">
          {state === "checking" ? "Checking…" : "Unlock"}
        </button>
      </form>
      <p role="status" className="mt-3 h-5 text-sm text-primary">{state === "wrong" ? "That code didn't work. Check it and try again." : ""}</p>
      <p className="mt-6 text-sm text-muted-foreground">Don't have a code? <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-foreground">Book a free 30-minute discovery call</a>.</p>
    </div>
  );
}

function Scorecard({ c }) {
  const [scores, setScores] = useState(() => c.tests.map(() => null));
  const answered = scores.filter((s) => s !== null).length;
  const total = scores.reduce((a, s) => a + (s ?? 0), 0);
  const done = answered === c.tests.length;
  const result = done ? c.results.find((r) => total >= r.min && total <= r.max) : null;
  const set = (i, v) => setScores((s) => s.map((x, j) => (j === i ? v : x)));
  const resultsRef = useRef(null);
  const revealed = useRef(false);
  useEffect(() => {
    if (done && !revealed.current) {
      revealed.current = true;
      requestAnimationFrame(() => resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
    }
  }, [done]);
  const booking = result ? `${CALENDLY}?a1=${encodeURIComponent(`Litmus test: ${total}/25, ${result.title.replace(/\.$/, "")}`)}` : CALENDLY;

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
            <li key={t.name} className="rounded-lg border bg-card p-6 md:p-8">
              <p className="label">{String(i + 1).padStart(2, "0")} · {t.area}</p>
              <h2 className="mt-3 text-2xl leading-tight md:text-3xl">{t.name}</h2>
              <p className="mt-3 max-w-3xl leading-relaxed">{t.q}</p>
              <div role="radiogroup" aria-label={t.name} className="mt-6 grid gap-3 md:grid-cols-3">
                {t.anchors.map((a, k) => {
                  const on = scores[i] === ANCHOR_POINTS[k];
                  return (
                    <button key={k} type="button" role="radio" aria-checked={on} onClick={() => set(i, ANCHOR_POINTS[k])}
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
      </div>

      {result && (
        <div ref={resultsRef} className="mt-12 scroll-mt-6 border-t pt-12 animate-rise" aria-live="polite">
          <p className="label">{c.partTwo}</p>
          <div className="mt-6 rounded-lg bg-ink p-8 text-ink-foreground md:p-10">
            <p className="font-mono text-xs uppercase tracking-[0.12em] opacity-60">Your score</p>
            <p className="mt-2 font-serif text-6xl leading-none md:text-7xl">{total}<span className="text-3xl opacity-50"> / 25</span></p>
            <h2 className="mt-8 text-3xl leading-tight md:text-4xl">{result.title}</h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed opacity-80">{result.body}</p>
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
            <a href={booking} target="_blank" rel="noopener noreferrer" className="shrink-0 rounded-md bg-primary px-7 py-4 font-medium text-primary-foreground transition hover:opacity-90">Book a free 30-minute discovery call</a>
          </div>
        </div>
      )}
    </>
  );
}

export default function DiagnosticPage() {
  const [content, setContent] = useState(null);

  useEffect(() => {
    const fromUrl = new URLSearchParams(location.search).get("code");
    const saved = fromUrl || localStorage.getItem(STORE);
    if (!saved) return;
    unlock(saved).then((c) => { setContent(c); localStorage.setItem(STORE, saved); }).catch(() => localStorage.removeItem(STORE));
    if (fromUrl) history.replaceState(null, "", location.pathname);
  }, []);

  return (
    <main className="flex min-h-screen flex-col">
      <Header />
      <section className="mx-auto w-full max-w-6xl flex-1 px-6 pb-24 pt-4 md:pt-10">
        <p className="label">Diagnostic</p>
        <h1 className="mt-4 max-w-4xl text-4xl leading-[1.05] md:text-6xl">The AI Transformation <em className="text-primary">"What-to-Build"</em> Litmus Test</h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">A 5-minute diagnostic by Arraylabs.ai to prevent your team from shipping fast in the wrong direction.</p>
        {content ? <Scorecard c={content} /> : <Gate onUnlock={(c, code) => { setContent(c); localStorage.setItem(STORE, code); }} />}
      </section>
      <Footer />
    </main>
  );
}
