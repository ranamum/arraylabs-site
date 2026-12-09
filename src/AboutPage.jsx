import { Header, Footer, Section, skills } from "./App.jsx";

const caseStudies = [
  {
    category: "AI product strategy",
    company: "InSite Intelligence",
    title: "AI product strategy for a late-stage SaaS company in the facilities data and insights space",
    featured: true,
    metrics: [["<3 months", "From assessment to execution"], ["Board-aligned", "AI strategy backed by the CEO, CMO and board"], ["Kickstarted execution", "Hired head of engineering"]],
    body: [
      "InSite Intelligence is a PE-backed SaaS company that has provided facilities data and insights to management teams in real estate, hospitality and healthcare for more than 20 years. Its customers were highly engaged and loyal, but they were facing AI disruption and customer needs were changing. InSite wanted to build AI-powered products that let their users engage by simply chatting with them.",
      "I assessed the business by speaking with internal stakeholders and customers to understand the state of the company and their business goals. I then mapped the competition and where the market was heading. From that, I built a product strategy with a clear vision, ideal customer profile and target vertical, focused on customers' hardest pain points. I defined what to build in terms of jobs to be done, prioritized them into an MVP, phase 1 and phase 2, and turned that into an AI product roadmap. I worked with the CEO and CMO to align the board around the strategy, and helped hire their head of engineering to lead execution. In under three months, the company went from talking about AI products to actually executing on them with a clear AI strategy.",
    ],
  },
  {
    category: "AI product, 0 to 1",
    company: "Stealth startup",
    title: "Outbound AI voice agents for home care staffing, from idea to market",
    featured: true,
    metrics: [["<3 months", "From idea to MVP and selling in market"], ["0 to 1", "Strategy, pricing, GTM, roadmap and stack"], ["Principal Engineer", "Hired to build the MVP"]],
    body: [
      "Home care agencies send caregivers to help older adults with daily needs in their own homes. Staffing those visits is manual, slow and stressful, and open shifts are often filled in a last-minute scramble. An early-stage founder set out to fix this with outbound AI voice agents that fill open care slots for staffers.",
      "I worked with the founder to define the core customer needs and the vision. From there, I shaped a high-level strategy, pricing and go-to-market plan, and turned it into a clear roadmap. I helped hire a principal engineer, choose the tech stack and build the MVP. In under three months, the company went from idea to selling in market.",
    ],
  },
  {
    category: "AI enablement",
    company: "DocuSign",
    title: "Hands-on agentic development workshop for product managers",
    featured: true,
    metrics: [["60", "Product managers in the room"], ["1 day", "From setup to a finished first project"], ["Hands-on", "Each PM built a tool for a problem from their own work"]],
    body: [
      "Alongside other product and engineering leaders, I co-facilitated a one-day agentic development workshop with Claude for about 60 DocuSign product managers.",
      "We started with the basics: setting up the command line and getting Claude running. Then each PM picked a problem they face in their daily work and built a simple product to solve it. We worked side by side with them at every step until their project was finished. By the end of the day, PMs who had started with setup were building with AI agents on their own.",
    ],
  },
  {
    category: "Growth",
    company: "GoDaddy",
    title: "Website Builder conversion and retention",
    metrics: [["50%", "Higher conversion in 3 quarters"], ["2X", "Conversion vs. competitors"], ["$20M", "Additional ARR"]],
    body: [
      "As a Growth Product Leader at GoDaddy, I improved conversion and retention for the GoCentral Website Builder, a product generating millions of dollars in revenue.",
      "By bringing a user-first, data-driven, hypothesis-testing approach, I improved conversion rates by 50% in 3 quarters, 2X our competition. This yielded $20M in additional ARR for the business.",
    ],
  },
  {
    category: "Growth",
    company: "Spin Scooters",
    title: "Rides per scooter and unit economics",
    metrics: [["Double-digit", "Growth in rides per scooter"], ["80%", "Net revenue growth"], ["$30M", "Revenue"]],
    body: [
      "At Spin (the 3rd largest scooter rental company in the US), I improved rides per scooter by double digits. We got there by understanding customer pain points and building features that lowered friction in starting, paying for and ending a ride, and by making the post-ride experience painless.",
      "We also expanded our reach by building a platform that let us acquire users on Google Maps and the Lyft app. My team improved unit economics by closing product gaps that were causing revenue leakage, which grew net revenue by 80% ($30M in revenue).",
    ],
  },
];


const background = [
  {
    when: "2023–Now",
    org: "Array Labs",
    role: "Fractional CPO and product advisor",
    text: "",
    bullets: [
      ["Yahoo Mail", "Interim product leader, building an agentic assistant that helps users get through their inbox with ease, and launching subscription products in 5 international markets"],
      ["InSite Intelligence", "Fractional CPO at a B2B SaaS company providing building data and insights"],
      ["Stealth startup", "Fractional CPO at an agentic AI startup automating complex federal budgeting workflows"],
      ["Stealth startup", "Fractional CPO building outbound AI voice agents that fill open caregiver shifts"],
      ["Late-stage SaaS", "Interim head of product growth, with double-digit gains in trial-to-paid conversion, a 10X improvement in adoption and 80% higher monetization"],
      ["Revi", "Product advisor on an agentic AI consumer product for busy professionals' everyday food needs"],
      ["Prontopia", "Product advisor on product-market fit and go-to-market"],
    ],
  },
  {
    when: "2021–2025",
    org: "Advising and teaching",
    role: "",
    text: "",
    bullets: [
      ["Section", "Guest lecturer on product-market fit and product ideation (2024–2025)"],
      ["First Round Capital", "Fast Track mentor to product managers and early-stage founders (2021–2022)"],
    ],
  },
  {
    when: "2022–2023",
    org: "Delphia",
    role: "Head of Product",
    text: "Hired by the CPO to own the full product portfolio: a retail investing app, an AI/ML data platform, a Web3 token and a sweepstakes product. Refocused the company on product-market fit before growth spend, cutting $2M a year in marketing and extending runway by 6–12 months. Launched the Delphia 500, a portfolio built to beat the S&P 500, and grew the PM team from 1 to 4 while leading more than 50 people across product, engineering and UX.",
  },
  {
    when: "2019–2022",
    org: "Spin (Ford Mobility)",
    role: "Head of Product, Monetization, Payments, Risk, PaaS & MaaS",
    text: "Hired by the CEO to stop payments fraud, which I curtailed in under 6 weeks, avoiding a shutdown by the Visa network. Raised revenue yield from 54% to 93% ($30M revenue impact) and cut payment transaction costs by $15M. Built payments-as-a-service and mobility-as-a-service platforms from 0 to 1, launching Spin on Google Maps and the Lyft app and raising rides per scooter by 10%.",
  },
  {
    when: "2017–2019",
    org: "GoDaddy",
    role: "Growth Product Leader",
    text: "Increased conversion by 50% for the website builder for small businesses, and led its move from a 30-day trial to freemium. Redesigned onboarding to lift engagement by 80%, and ran hundreds of A/B experiments with product marketing and product leaders across business units.",
  },
];

const education = [["The Wharton School", "MBA"], ["Drexel University", "MS in Engineering"], ["Reforge", "Partner"]];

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
      <Section tight id="case-studies" label="Case studies" title="Selected work.">
        <div className="grid gap-6 md:grid-cols-2">
          {caseStudies.map((c) => (
            <article key={c.company} className={`flex flex-col rounded-lg border bg-card p-8 ${c.featured ? "md:col-span-2" : ""}`}>
              <p className="label">{c.category} · {c.company}</p>
              <h3 className={`mt-4 text-3xl leading-tight ${c.featured ? "max-w-3xl" : ""}`}>{c.title}</h3>
              <ul className="mt-6 grid grid-cols-1 gap-3 border-y py-5 sm:grid-cols-3 sm:gap-4">
                {c.metrics.map(([v, l]) => (
                  <li key={l} className="flex items-baseline gap-3 sm:block">
                    <p className="w-32 shrink-0 font-serif text-2xl leading-none sm:w-auto md:text-3xl">{v}</p>
                    <p className="text-xs leading-snug text-muted-foreground sm:mt-2">{l}</p>
                  </li>
                ))}
              </ul>
              <div className={`mt-6 space-y-4 text-sm leading-relaxed text-muted-foreground ${c.featured ? "md:columns-2 md:gap-10 md:space-y-0 [&>p]:md:mb-4 [&>p]:break-inside-avoid-column" : ""}`}>
                {c.body.map((t) => <p key={t}>{t}</p>)}
              </div>
            </article>
          ))}
        </div>
      </Section>
      <Section tight id="background" label="Background" title="Experience.">
        <ol className="max-w-4xl">
          {background.map((b) => (
            <li key={b.org} className="grid gap-2 border-t py-6 md:grid-cols-[9rem_1fr] md:gap-8">
              <p className="label pt-1">{b.when}</p>
              <div>
                <p className="leading-relaxed text-muted-foreground">
                  <strong className="font-semibold text-foreground">{b.org}</strong>
                  <span className="text-foreground">{b.role ? ` — ${b.role}.` : ""}</span> {b.text}
                </p>
                {b.bullets && (
                  <ul className="mt-3 space-y-2 leading-relaxed text-muted-foreground">
                    {b.bullets.map(([name, what]) => (
                      <li key={what} className="flex gap-3"><span className="text-primary" aria-hidden="true">→</span><span><strong className="font-semibold text-foreground">{name}</strong> — {what}</span></li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
          <li className="grid gap-2 border-y py-6 md:grid-cols-[9rem_1fr] md:gap-8">
            <p className="label pt-1">Education</p>
            <ul className="space-y-2 leading-relaxed text-muted-foreground">
              {education.map(([school, what]) => (
                <li key={school} className="flex gap-3"><span className="text-primary" aria-hidden="true">→</span><span><strong className="font-semibold text-foreground">{school}</strong> — {what}</span></li>
              ))}
            </ul>
          </li>
        </ol>
      </Section>
      <Footer />
    </main>
  );
}
