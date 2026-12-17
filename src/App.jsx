import { useEffect, useRef, useState } from "react";

const CALENDLY = "https://calendly.com/ranamum/30min";
const YEAR = new Date().getFullYear();

const moments = [
  { tag: "Established tech", title: "AI is changing your market.", sub: "Compete with AI-native products.", body: "Your customers are comparing you with products built on AI from day one. I help you close that gap and turn AI into revenue.", items: ["Building new AI-powered products", "GTM strategy including pricing and packaging", "Moving teams to fast, iterative cycles that ship AI products and drive adoption"], format: "AI product sprint", length: "8–12 weeks", short: "AI is changing our market" },
  { tag: "Series A–D", title: "You just raised.", sub: "Build momentum after a fresh round of funding.", body: "In 8–12 weeks, I turn a fresh round into a product strategy your board believes in and a team that is already executing on it.", items: ["Product strategy and roadmap tied to the raise", "Product org design, from first hires to scaling teams", "OKRs the team owns that can be measured and reported"], format: "Post-raise sprint", length: "8–12 weeks", short: "We just raised" },
  { tag: "Any stage", title: "Growth has stalled.", sub: "Find out why, then fix it.", body: "When growth stalls, the cause is usually strategy, not tactics. In 1–3 weeks, I find out where growth broke down (acquisition, activation, engagement or retention) and which levers will restart it.", items: ["Funnel, cohort and competitor review", "A clear account of why growth stalled", "Three bets to restart growth, with the evidence behind each"], format: "Growth diagnostic", length: "1–3 weeks", short: "Growth has stalled" },
];
const steps = [
  { when: "Weeks 1–3", name: "Diagnose", body: "I find out what's really holding the product back. Often the stalled metric, the stuck AI plan and the unclear roadmap are the same problem." },
  { when: "Weeks 4–6", name: "Strategize", body: "A product strategy, org plan and OKRs your team can run with. For AI, that includes which workflows to rebuild and how to charge for them." },
  { when: "Weeks 7–12", name: "Implement", body: "I work with the team to turn the plan into shipped work, and set up the planning, reviews and OKR check-ins that keep it on track." },
  { when: "Ongoing", name: "Advise", body: "I stay on as your advisor while the plan takes hold, and help you hire the full-time leader who takes it from there." },
];
const principles = [
  { t: "Business, product and technology in the same conversation", b: "Most product problems sit between business goals and product features. I work on both sides, so every feature the team builds ties back to a goal the business needs to hit." },
  { t: "Clarity before activity", b: "Teams under pressure tend to take on more. I help them focus on fewer, higher-leverage things and ship those faster." },
  { t: "Strategic and hands-on", b: "I can present the vision to your board in the morning and build an MVP prototype with your team in the afternoon." },
  { t: "Impact driven", b: "Every recommendation I make comes with the outcome it should drive and how we'll know if it worked." },
];
const logos = [
  { name: "Yahoo", src: "/logos/yahoo.svg", h: "h-5 md:h-6" },
  { name: "Ask.com", src: "/logos/ask.svg", h: "h-7 md:h-8" },
  { name: "NYSE", src: "/logos/nyse.svg", h: "h-8 md:h-9" },
  { name: "GoDaddy", src: "/logos/godaddy.svg", h: "h-5 md:h-6" },
  { name: "Spin", src: "/logos/spin.png", h: "h-5 md:h-6" },
  { name: "Pendo", src: "/logos/pendo.svg", h: "h-5 md:h-6" },
  { name: "Perforce", src: "/logos/perforce.svg", h: "h-5 md:h-6" },
  { name: "Tempo Software", src: "/logos/tempo.svg", h: "h-5 md:h-6" },
  { name: "Delphia", src: "/logos/delphia.svg", h: "h-6 md:h-7" },
  { name: "DocuSign", src: "/logos/docusign.svg", h: "h-5 md:h-6" },
];
const stats = [
  { value: "20+", label: "Years building products" },
  { value: "100M+", label: "Users impacted" },
  { value: "50+", label: "Product launches" },
  { value: "$100M+", label: "Revenue impact" },
];
export const skills = ["Fractional CPO", "Product strategy", "AI product", "Org design", "OKRs", "Growth diagnostics"];
function bookingUrl(picked) {
  return picked === null ? CALENDLY : `${CALENDLY}?a1=${encodeURIComponent(moments[picked].short)}`;
}

function LogoGrid() {
  return (
    <>
      <h2 className="sr-only">Companies I have worked with</h2>
      <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-5 lg:flex-nowrap lg:justify-between lg:gap-x-6">
        {logos.map((l) => (
          <li key={l.name} className="flex h-9 items-center">
            <img src={l.src} alt={l.name} className={`${l.h} w-auto max-w-full object-contain opacity-60 grayscale brightness-0`} loading="lazy" decoding="async" />
          </li>
        ))}
      </ul>
    </>
  );
}

const LOGO_CELLS = [[1, 0], [2, 0], [3, 0], [0, 1], [4, 1], [0, 2], [1, 2], [3, 2], [4, 2], [0, 3], [4, 3], [0, 4], [4, 4]];

export function LogoMark({ className }) {
  return (
    <svg viewBox="0 0 830 830" className={className} aria-hidden="true">
      {LOGO_CELLS.map(([c, r]) => <rect key={`${c}-${r}`} x={c * 170} y={r * 170} width="150" height="150" rx="28" fill="currentColor" />)}
      <rect x="340" y="340" width="150" height="150" rx="28" fill="#ff4d2e" />
    </svg>
  );
}

export function Logo({ wordmarkClass = "" }) {
  return (
    <span className="flex items-center gap-2">
      <LogoMark className="h-7 w-7" />
      <span className={`font-['Montserrat'] text-lg font-bold tracking-tight ${wordmarkClass}`}>ArrayLabs<span className="text-[#ff4d2e]">.ai</span></span>
    </span>
  );
}

function ToolsMenu() {
  const ref = useRef(null);
  useEffect(() => {
    const close = (e) => { if (ref.current && !ref.current.contains(e.target)) ref.current.open = false; };
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, []);
  return (
    <details ref={ref} className="relative">
      <summary className="label cursor-pointer list-none hover:text-foreground [&::-webkit-details-marker]:hidden">Tools ▾</summary>
      <div className="absolute left-1/2 z-50 mt-3 w-64 -translate-x-1/2 rounded-lg border bg-background p-2 shadow-lg">
        <a href="/diagnostic/" className="block rounded-md px-3 py-2 text-sm hover:bg-foreground/5">
          <span className="font-medium">AI What-to-Build Diagnostic</span>
          <span className="mt-0.5 block text-xs text-muted-foreground">Score your AI initiative in 5 questions</span>
        </a>
        <a href="/calendar-sync/" className="block rounded-md px-3 py-2 text-sm hover:bg-foreground/5">
          <span className="font-medium">The two-calendar fix</span>
          <span className="mt-0.5 block text-xs text-muted-foreground">Sync your Gmail and Workspace calendars</span>
        </a>
      </div>
    </details>
  );
}

export function Header() {
  return (
    <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-6 py-6">
      <a href="/" aria-label="ArrayLabs.ai home" className="text-[#0f1b2d]"><Logo wordmarkClass="hidden sm:inline" /></a>
      <nav className="flex items-center gap-3 whitespace-nowrap print:hidden [&_.label]:tracking-[0.02em] sm:gap-4 sm:[&_.label]:tracking-[0.12em] md:gap-6">
        <a href="/" className="label hidden hover:text-foreground min-[400px]:inline">Home</a>
        <a href="/about/" className="label hover:text-foreground">About</a>
        <ToolsMenu />
        <a href="https://ranamumtaz.substack.com/" target="_blank" rel="noopener noreferrer" className="label hover:text-foreground">Substack ↗</a>
        <a href="/#contact" className="label hover:text-foreground">Contact →</a>
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-ink pb-10 text-ink-foreground print:hidden">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-ink-foreground/15 px-6 pt-6 font-mono text-xs">
        <span className="text-ink-foreground"><Logo /></span>
        <span className="flex gap-6 opacity-60">
          <a href="https://www.linkedin.com/in/ranamumtaz" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">LinkedIn</a>
          <span>© {YEAR} Array Labs</span>
        </span>
      </div>
    </footer>
  );
}

export function Section({ id, label, title, intro, tight, children }) {
  return (
    <section id={id} className={`border-t ${tight ? "py-14 md:py-16" : "py-24 md:py-32"}`}>
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-6 md:grid-cols-12">
          <p className="label md:col-span-3">{label}</p>
          <div className="md:col-span-9">
            <h2 className="text-4xl md:text-6xl leading-[1.05]">{title}</h2>
            {intro && <p className="mt-6 max-w-2xl text-lg text-muted-foreground">{intro}</p>}
          </div>
        </div>
        <div className={tight ? "mt-10" : "mt-16"}>{children}</div>
      </div>
    </section>
  );
}

export default function App() {
  const [picked, setPicked] = useState(null);
  const booking = bookingUrl(picked);
  return (
    <main>
      <Header />
      <section className="mx-auto max-w-6xl px-6 pb-12 pt-4 md:pb-14 md:pt-6">
        <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-[1fr_auto] md:items-center md:gap-16">
          <div className="flex flex-col">
            <p className="label animate-rise order-1">Fractional Chief Product Officer</p>
            <h1 className="animate-rise order-2 mt-4 max-w-3xl text-4xl leading-[1.05] md:text-5xl lg:text-6xl" style={{ animationDelay: "80ms" }}>
              While building has become easy, <em className="text-primary">building the right product hasn't.</em>
            </h1>
            <p className="animate-rise order-2 mt-5 max-w-3xl border-l-2 border-primary pl-4 font-serif text-xl leading-snug md:text-2xl" style={{ animationDelay: "120ms" }}>Strategic product leadership that accelerates time to market, drives adoption and revenue.</p>
            <div className="animate-rise order-4 mt-8 max-w-2xl space-y-4 text-base leading-relaxed text-muted-foreground md:order-3 md:mt-6" style={{ animationDelay: "160ms" }}>
              <p>In the face of AI disruption, companies are racing to win new AI-native users and build AI-powered products that solve their existing customers' problems. While building has become easy, building the right product hasn't.</p>
              <p>That's where I come in. I help create a clear vision, product strategy and roadmap, align stakeholders and kickstart execution. I then stay on as an advisor to see the plan through.</p>
              <p>I help companies at three moments: established tech companies facing AI-driven disruption, startups that have just raised and need to scale, and businesses at any stage whose growth has stalled.</p>
            </div>
            <div className="animate-rise order-3 mt-6 flex flex-wrap gap-3 md:order-4 md:mt-8" style={{ animationDelay: "240ms" }}>
              <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className="rounded-md bg-ink px-6 py-3 text-sm font-medium text-ink-foreground transition hover:bg-primary">Book a 30 min free discovery call</a>
              <a href="#moments" className="rounded-md border border-foreground/20 px-6 py-3 text-sm font-medium transition hover:border-foreground">See the three moments</a>
            </div>
          </div>
          <div className="animate-rise order-first shrink-0 md:order-last" style={{ animationDelay: "160ms" }}>
            <div className="mx-auto aspect-[4/5] w-32 overflow-hidden rounded-2xl md:mx-0 md:w-60 lg:w-72">
              <img src="/images/rana-portrait.jpg" alt="Portrait of Rana Mumtaz" width="750" height="1003"
                className="h-full w-full object-cover object-top" />
            </div>
          </div>
        </div>
        <div className="animate-rise mt-10 border-t pt-6" style={{ animationDelay: "320ms" }}>
          <LogoGrid />
        </div>
        <div className="mt-10 border-t pt-6">
          <p className="label text-center">Accomplishments</p>
          <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-8 text-center md:grid-cols-4">
            {stats.map((s) => (
              <li key={s.label}>
                <p className="font-serif text-5xl leading-none md:text-6xl">{s.value}</p>
                <p className="mt-3 text-sm text-muted-foreground">{s.label}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Section id="moments" tight label="Where I can help" title="Three moments. One kind of problem." intro="They look different from the inside, but each one comes down to the same question: is the product strategy strong enough for what the company is about to do?">
        <div className="grid gap-px overflow-hidden rounded-lg border bg-border md:grid-cols-3">
          {moments.map((m) => (
            <article key={m.short} className="flex flex-col bg-card p-8 transition hover:bg-accent/40">
              <p className="label mt-1">{m.tag}</p>
              <h3 className="mt-6 text-3xl leading-tight">{m.title}</h3>
              <p className="mt-2 font-medium">{m.sub}</p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{m.body}</p>
              <ul className="mt-6 mb-8 space-y-2 text-sm">
                {m.items.map((it) => <li key={it} className="flex gap-3"><span className="font-mono text-primary">→</span>{it}</li>)}
              </ul>
              <dl className="mt-auto grid grid-cols-2 gap-4 border-t pt-6">
                <div><dt className="label">Format</dt><dd className="mt-1 text-sm">{m.format}</dd></div>
                <div><dt className="label">Length</dt><dd className="mt-1 text-sm">{m.length}</dd></div>
              </dl>
            </article>
          ))}
        </div>
      </Section>
      <Section tight label="How it works" title="Start where you are. Go as far as you need." intro="Most engagements follow the same path. The growth diagnostic is a focused version of the first two steps. You can start at any step and stop at any step.">
        <ol className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.name} className="border-t-2 border-foreground pt-6" style={{ borderTopColor: "#151515" }}>
              <p className="label">{String(i + 1).padStart(2, "0")} · {s.when}</p>
              <h3 className="mt-4 text-4xl">{s.name}</h3>
              <p className="mt-4 text-muted-foreground leading-relaxed">{s.body}</p>
            </li>
          ))}
        </ol>
      </Section>
      <Section tight label="How I work" title="What you can expect.">
        <div className="grid gap-x-16 gap-y-12 md:grid-cols-2">
          {principles.map((p) => (
            <div key={p.t}><h3 className="text-2xl">{p.t}</h3><p className="mt-3 text-muted-foreground leading-relaxed">{p.b}</p></div>
          ))}
        </div>
      </Section>
      <section id="contact" className="bg-ink py-24 text-ink-foreground md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-5xl md:text-7xl">Which moment are you in?</h2>
          <p className="mt-6 max-w-2xl text-lg opacity-75">Pick one, then book a free 30-minute discovery call and tell me where things stand. If I can't help, I'll tell you who can.</p>
          <div className="mt-12 flex flex-col gap-3 md:flex-row">
            {moments.map((m, i) => (
              <button key={m.short} type="button" onClick={() => setPicked(picked === i ? null : i)} aria-pressed={picked === i}
                className={`rounded-md border px-5 py-4 text-left font-mono text-sm transition ${picked === i ? "border-primary bg-primary text-primary-foreground" : "border-ink-foreground/25 hover:border-ink-foreground"}`}>
                {m.short}
              </button>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap items-center gap-6">
            <a href={booking} target="_blank" rel="noopener noreferrer" className="rounded-md bg-primary px-7 py-4 font-medium text-primary-foreground transition hover:opacity-90">Book a free 30-minute discovery call</a>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
