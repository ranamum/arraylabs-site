import { Header, Footer } from "./App.jsx";
import { BOOKING } from "./leads.js";

// Embed version of the Google Calendar appointment schedule behind BOOKING.
const EMBED = "https://calendar.google.com/calendar/appointments/schedules/AcZssZ1b4QlKBsTbwSpzjM11OAt01Hspw4dHcaCZPIXFoldsU2se6lffQXpRXaRGD-pCx-ify0PJGUV9?gv=true";

export default function BookPage() {
  return (
    <main className="flex min-h-screen flex-col">
      <Header />
      <section className="mx-auto w-full max-w-6xl flex-1 px-6 pb-24 pt-4 md:pt-10">
        <p className="label">Book a call</p>
        <h1 className="mt-4 max-w-4xl text-4xl leading-[1.05] md:text-6xl">Book a free 30-minute <em className="text-primary">discovery call</em></h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">Pick a time that works for you. You'll get a calendar invite with a video link.</p>
        <div className="mt-10 overflow-hidden rounded-lg border bg-white">
          <iframe src={EMBED} title="Book a discovery call with Rana Mumtaz" className="block h-[1100px] w-full border-0 md:h-[900px]" />
        </div>
        <p className="mt-4 text-sm text-muted-foreground">
          Calendar not loading? <a href={BOOKING} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-foreground">Open the booking page in Google Calendar</a>.
        </p>
      </section>
      <Footer />
    </main>
  );
}
