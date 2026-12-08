import { Header, Footer, Section, skills } from "./App.jsx";

const caseStudies = [
  {
    company: "GoDaddy",
    title: "Website Builder conversion and retention",
    metrics: [["70%", "Higher conversion in 3 quarters"], ["2X", "Conversion vs. competitors"], ["~$20M", "Additional revenue"]],
    body: [
      "As a Growth Product Leader at GoDaddy, I improved conversion and retention for the GoCentral Website Builder, a product generating millions of dollars in revenue.",
      "By bringing a user-first, data-driven, hypothesis-testing approach, I improved conversion rates by 70% in 3 quarters, 2X our competition. This yielded about $20M in additional revenue for the business.",
    ],
  },
  {
    company: "Spin Scooters",
    title: "Rides per scooter and unit economics",
    metrics: [["Double-digit", "Growth in rides per scooter"], ["80%", "Net revenue growth"], ["~$30M", "ARR"]],
    body: [
      "At Spin (the 3rd largest scooter rental company in the US), I improved rides per scooter by double digits. We got there by understanding customer pain points and building features that lowered friction in starting, paying for and ending a ride, and by making the post-ride experience painless.",
      "We also expanded our reach by building a platform that let us acquire users on Google Maps and the Lyft app. My team improved unit economics by closing product gaps that were causing revenue leakage, which grew net revenue by 80% (about $30M ARR).",
    ],
  },
];


export default function AboutPage() {
  return (
    <main className="flex min-h-screen flex-col">
      <Header />
      <section className="mx-auto w-full max-w-6xl flex-1 px-6 pb-24 pt-4 md:pt-10">
        <p className="label">About</p>
        <h1 className="mt-4 text-4xl leading-[1.05] md:text-5xl lg:text-6xl">Rana Mumtaz</h1>
        <div className="mt-10 grid grid-cols-1 items-start gap-10 md:grid-cols-[auto_1fr] md:gap-16">
          <div className="aspect-[4/5] w-40 overflow-hidden rounded-2xl md:w-60">
            <img src="/images/rana-headshot.jpg" alt="Portrait of Rana Mumtaz" width="750" height="1003"
              className="h-full w-full object-cover object-top" />
          </div>
          <div className="max-w-2xl space-y-6 text-lg leading-relaxed">
            <p>Array Labs is how I work with a small number of companies at a time, as an interim or fractional CPO, on the problems where senior product leadership changes the outcome.</p>
            <ul className="flex flex-wrap gap-2 pt-2">
              {skills.map((s) => <li key={s} className="rounded-full border px-3 py-1 font-mono text-xs">{s}</li>)}
            </ul>
            <div className="flex flex-wrap gap-3 pt-4">
              <a href="https://calendly.com/ranamum/30min" target="_blank" rel="noopener noreferrer" className="rounded-md bg-ink px-6 py-3 text-sm font-medium text-ink-foreground transition hover:bg-primary">Book a 30 min free discovery call</a>
              <a href="https://www.linkedin.com/in/ranamumtaz" target="_blank" rel="noopener noreferrer" className="rounded-md border border-foreground/20 px-6 py-3 text-sm font-medium transition hover:border-foreground">LinkedIn ↗</a>
            </div>
          </div>
        </div>
      </section>
      <Section tight id="case-studies" label="Case studies" title="Growth">
        <div className="grid gap-6 md:grid-cols-2">
          {caseStudies.map((c) => (
            <article key={c.company} className="flex flex-col rounded-lg border bg-card p-8">
              <p className="label">{c.company}</p>
              <h3 className="mt-4 text-3xl leading-tight">{c.title}</h3>
              <ul className="mt-6 grid grid-cols-1 gap-3 border-y py-5 sm:grid-cols-3 sm:gap-4">
                {c.metrics.map(([v, l]) => (
                  <li key={l} className="flex items-baseline gap-3 sm:block">
                    <p className="w-32 shrink-0 font-serif text-2xl leading-none sm:w-auto md:text-3xl">{v}</p>
                    <p className="text-xs leading-snug text-muted-foreground sm:mt-2">{l}</p>
                  </li>
                ))}
              </ul>
              <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted-foreground">
                {c.body.map((t) => <p key={t}>{t}</p>)}
              </div>
            </article>
          ))}
        </div>
      </Section>
      <Footer />
    </main>
  );
}
