import { useState } from "react";

const EMAIL = "rana@arraylabs.ai";
const YEAR = new Date().getFullYear();

const moments = [
  { tag: "Established SaaS", title: "AI is changing your market.", sub: "Compete with AI-native products.", body: "Your customers are comparing you with products built on AI from day one. I help you close that gap and turn AI into revenue.", items: ["Building new AI-powered products", "GTM strategy including pricing and packaging", "Moving teams to fast, iterative cycles that ship AI products and drive adoption"], format: "AI product strategy", length: "8–12 weeks", short: "AI is changing the market" },
  { tag: "Series A–D", title: "You just raised.", sub: "Build momentum after a fresh round of funding.", body: "In 8–12 weeks, I turn a fresh round into a product strategy your board believes in and a team that is already executing on it.", items: ["Product strategy and roadmap tied to the raise", "Product org design, from first hires to scaling teams", "OKRs the team owns that can be measured and reported"], format: "Post-raise sprint", length: "8–12 weeks", short: "We just raised" },
  { tag: "Any stage", title: "Growth has stalled.", sub: "Find out why, then fix it.", body: "When growth stalls, the cause is usually strategy, not tactics. In 4–6 weeks, I find out why users stopped engaging and what levers we can pull to restart growth.", items: ["Funnel, cohort and competitor review", "A clear account of why engagement stalled", "Three bets to restart growth, with the evidence"], format: "Growth diagnostic", length: "4–6 weeks", short: "Growth has stalled" },
];
const steps = [
  { when: "Weeks 1–3", name: "Diagnose", body: "We find out what is really holding the product back. Often the stalled metric, the stuck AI plan and the unclear roadmap are the same problem." },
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
  { name: "Yahoo", src: "/logos/yahoo.svg", h: "h-6 md:h-7" },
  { name: "AOL", src: "/logos/aol.svg", h: "h-7 md:h-8" },
  { name: "NYSE", src: "/logos/nyse.svg", h: "h-9 md:h-10" },
  { name: "GoDaddy", src: "/logos/godaddy.svg", h: "h-6 md:h-7" },
  { name: "Spin", src: "/logos/spin.png", h: "h-6 md:h-7" },
  { name: "Pendo", src: "/logos/pendo.svg", h: "h-6 md:h-7" },
  { name: "Perforce", src: "/logos/perforce.svg", h: "h-6 md:h-7" },
  { name: "Delphia", src: "/logos/delphia.svg", h: "h-7 md:h-8" },
];
const skills = ["Fractional CPO", "Product strategy", "AI product", "Org design", "OKRs", "Growth diagnostics"];
const MAIL_BODY = "Where things stand:\n\n\nWhat I'd like help with:\n";

function buildMailto(picked) {
  const subject = picked === null ? "Booking a 20-minute call" : `20-minute call: ${moments[picked].short}`;
  return `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(MAIL_BODY)}`;
}

function Section({ id, label, title, intro, children }) {
  return (
    <section id={id} className="border-t py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-6 md:grid-cols-12">
          <p className="label md:col-span-3">{label}</p>
          <div className="md:col-span-9">
            <h2 className="text-4xl md:text-6xl leading-[1.05]">{title}</h2>
            {intro && <p className="mt-6 max-w-2xl text-lg text-muted-foreground">{intro}</p>}
          </div>
        </div>
        <div className="mt-16">{children}</div>
      </div>
    </section>
  );
}

export default function App() {
  const [picked, setPicked] = useState(null);
  const mailto = buildMailto(picked);
  const ctaLabel = picked === null ? "Book a 20-minute call" : `Book a call: ${moments[picked].short.toLowerCase()}`;
  return (
    <main>
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <a href="#" className="font-mono text-sm font-medium">array<span className="text-primary">_</span>labs</a>
        <nav className="flex items-center gap-6">
          <a href="https://ranamumtaz.substack.com/" target="_blank" rel="noopener noreferrer" className="label hover:text-foreground">Substack ↗</a>
          <a href="#contact" className="label hover:text-foreground">Contact →</a>
        </nav>
      </header>
      <section className="mx-auto max-w-6xl px-6 pb-24 pt-10 md:pt-16">
        <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-[1fr_auto] md:gap-16">
          <div>
            <p className="label animate-rise">Fractional product leadership</p>
            <h1 className="animate-rise mt-6 max-w-3xl text-4xl leading-[1.05] md:text-5xl lg:text-6xl" style={{ animationDelay: "80ms" }}>
              Product leadership for the moments that <em className="text-primary">decide what's next.</em>
            </h1>
            <div className="animate-rise mt-10 max-w-2xl space-y-4 text-lg leading-relaxed text-muted-foreground" style={{ animationDelay: "160ms" }}>
              <p>AI is changing how products are built. Companies are racing to win new AI-native users and to use AI to solve their existing customers' problems better.</p>
              <p>While building has become easy, building the right product hasn't. Many companies have shipped AI features that users are not engaging with. When barriers to build are low, what sets you apart is effective product leadership.</p>
              <p>That's where I come in. I review your goals, people, product and processes. Then I craft a clear strategy, drive alignment with stakeholders around it and kickstart execution. Once the work is moving, I stay on as an advisor and a coach so the execution goes smoothly and you are achieving your business goals.</p>
              <p>I work with two kinds of companies at this moment:</p>
              <ul className="list-disc space-y-2 pl-6">
                <li>Established SaaS companies with customers and revenue whose growth has stalled. They are building AI-native products (0 to 1) and are struggling to drive adoption, engagement and grow revenue.</li>
                <li>Startups that have raised a significant round and need a clear product strategy so they can scale.</li>
              </ul>
            </div>
            <div className="animate-rise mt-10 flex flex-wrap gap-3" style={{ animationDelay: "240ms" }}>
              <a href="#contact" className="rounded-md bg-ink px-6 py-3 text-sm font-medium text-ink-foreground transition hover:bg-primary">Tell me where you are</a>
              <a href="#moments" className="rounded-md border border-foreground/20 px-6 py-3 text-sm font-medium transition hover:border-foreground">See the three moments</a>
            </div>
          </div>
          <div className="animate-rise order-first shrink-0 md:order-last" style={{ animationDelay: "160ms" }}>
            <div className="mx-auto aspect-[4/5] w-44 overflow-hidden rounded-2xl md:mx-0 md:w-60 lg:w-72">
              <img src="/images/rana-headshot.jpg" alt="Portrait of Rana Mumtaz" width="750" height="1003"
                className="h-full w-full object-cover object-top" />
            </div>
          </div>
        </div>
        <div className="animate-rise mt-20 border-t pt-10" style={{ animationDelay: "320ms" }}>
          <p className="label">Product leadership at</p>
          <ul className="mt-8 flex flex-wrap items-center gap-x-10 gap-y-8 lg:flex-nowrap lg:justify-between lg:gap-x-6">
            {logos.map((l) => (
              <li key={l.name} className="flex items-center">
                <img src={l.src} alt={l.name} className={`${l.h} w-auto opacity-60 grayscale brightness-0`} loading="lazy" decoding="async" />
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Section id="moments" label="Where I can help" title="Three moments. One kind of problem." intro="They look different from the inside, but each one comes down to the same question: is the product strategy strong enough for what the company is about to do?">
        <div className="grid gap-px overflow-hidden rounded-lg border bg-border md:grid-cols-3">
          {moments.map((m) => (
            <article key={m.short} className="flex flex-col bg-card p-8 transition hover:bg-accent/40">
              <p className="label mt-1">{m.tag}</p>
              <h3 className="mt-8 text-3xl leading-tight">{m.title}</h3>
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
      <Section label="How it works" title="Start where you are. Go as far as you need." intro="Most engagements follow the same path, and the growth diagnostic is a focused version of the first step. You can start at any step and stop at any step.">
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
      <Section label="How I work" title="What you can expect.">
        <div className="grid gap-x-16 gap-y-12 md:grid-cols-2">
          {principles.map((p) => (
            <div key={p.t}><h3 className="text-2xl">{p.t}</h3><p className="mt-3 text-muted-foreground leading-relaxed">{p.b}</p></div>
          ))}
        </div>
      </Section>
      <Section label="About" title="Rana Mumtaz">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="space-y-6 text-lg leading-relaxed md:col-span-7 md:col-start-4">
            <p>Array Labs is how I work with a small number of companies at a time, as an interim or fractional CPO, on the problems where senior product leadership changes the outcome.</p>
            <ul className="flex flex-wrap gap-2 pt-2">
              {skills.map((s) => <li key={s} className="rounded-full border px-3 py-1 font-mono text-xs">{s}</li>)}
            </ul>
          </div>
        </div>
      </Section>
      <section id="contact" className="bg-ink py-24 text-ink-foreground md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-5xl md:text-7xl">Which moment are you in?</h2>
          <p className="mt-6 max-w-2xl text-lg opacity-75">Pick one, then tell me where things stand in a few sentences. If I can help, we'll set up a 20-minute call. If I can't, I'll tell you who can.</p>
          <div className="mt-12 flex flex-col gap-3 md:flex-row">
            {moments.map((m, i) => (
              <button key={m.short} type="button" onClick={() => setPicked(picked === i ? null : i)} aria-pressed={picked === i}
                className={`rounded-md border px-5 py-4 text-left font-mono text-sm transition ${picked === i ? "border-primary bg-primary text-primary-foreground" : "border-ink-foreground/25 hover:border-ink-foreground"}`}>
                {m.short}
              </button>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap items-center gap-6">
            <a href={mailto} className="rounded-md bg-primary px-7 py-4 font-medium text-primary-foreground transition hover:opacity-90">{ctaLabel}</a>
          </div>
        </div>
      </section>
      <footer className="bg-ink pb-10 text-ink-foreground">
        <div className="mx-auto flex max-w-6xl justify-between border-t border-ink-foreground/15 px-6 pt-6 font-mono text-xs opacity-60">
          <span>array_labs</span>
          <span className="flex gap-6">
            <a href="https://www.linkedin.com/in/ranamumtaz" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">LinkedIn</a>
            <span>© {YEAR} Array Labs</span>
          </span>
        </div>
      </footer>
    </main>
  );
}
