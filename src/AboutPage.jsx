import { Header, Footer, skills } from "./App.jsx";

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
      <Footer />
    </main>
  );
}
