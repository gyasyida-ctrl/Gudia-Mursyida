import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "President University Pekanbaru Dorm — Dormitory Information" },
      { name: "description", content: "Rooms, prices, facilities and house rules at President University Pekanbaru Dorm." },
      { property: "og:title", content: "President University Pekanbaru Dorm — Dormitory Information" },
      { property: "og:description", content: "Rooms, prices, facilities and house rules at President University Pekanbaru Dorm." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const NAV = [
  { id: "rooms", label: "Rooms" },
  { id: "facilities", label: "Facilities" },
  { id: "rules", label: "House rules" },
  { id: "faq", label: "FAQ" },
  { id: "contact", label: "Contact" },
] as const;

const ROOMS = [
  { name: "Single room", price: "Rp 1.500.000", size: "3 × 4 m", items: ["Private desk & wardrobe", "Single bed", "Window with fan"] },
  { name: "Shared room", price: "Rp 950.000", size: "4 × 5 m", items: ["2 beds, 2 desks", "Shared wardrobe", "Air conditioning"] },
  { name: "Ensuite room", price: "Rp 2.100.000", size: "4 × 4 m", items: ["Private bathroom", "Queen bed", "Air conditioning"] },
] as const;

const FACILITIES = [
  ["Wi‑Fi", "Fibre internet across every floor."],
  ["Laundry", "Washers and dryers on the ground floor."],
  ["Study lounge", "Quiet room open 24 hours."],
  ["Shared kitchen", "Fridge, stove and microwave per floor."],
  ["Security", "CCTV and key-card entry, guard at night."],
  ["Parking", "Covered motorbike parking."],
] as const;

const RULES = [
  "Quiet hours run from 22:00 to 06:00.",
  "Guests may visit the lounge until 21:00; no overnight guests.",
  "No smoking anywhere inside the building.",
  "Rent is due by the 5th of each month.",
  "Keep shared kitchens and bathrooms clean after use.",
] as const;

const FAQ = [
  ["Is there a minimum stay?", "Yes, the minimum contract is one semester (6 months)."],
  ["Are utilities included?", "Water and Wi‑Fi are included. Electricity for AC rooms is billed by meter."],
  ["Is a deposit required?", "A deposit of one month's rent, returned when you move out."],
] as const;

function Index() {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-20 border-b bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <a href="#top" className="min-w-0 truncate font-display text-lg md:text-xl font-semibold text-primary">President University Pekanbaru Dorm</a>
          <nav aria-label="Main" className="hidden gap-6 md:flex">
            {NAV.map((n) => (
              <a key={n.id} href={`#${n.id}`} className="text-sm text-muted-foreground transition-colors hover:text-primary">{n.label}</a>
            ))}
          </nav>
          <Button variant="outline" size="sm" className="md:hidden" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen((o) => !o)}>
            {open ? "Close" : "Menu"}
          </Button>
        </div>
        {open && (
          <nav id="mobile-nav" aria-label="Mobile" className="flex flex-col border-t px-4 py-2 md:hidden">
            {NAV.map((n) => (
              <a key={n.id} href={`#${n.id}`} onClick={() => setOpen(false)} className="py-2 text-sm">{n.label}</a>
            ))}
          </nav>
        )}
      </header>

      <main id="top">
        <section className="bg-hero">
          <div className="mx-auto max-w-6xl px-4 py-20 md:py-28">
            <p className="text-sm font-medium uppercase tracking-widest text-accent-foreground">Student dormitory · Pekanbaru</p>
            <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold leading-tight md:text-6xl">A calm, safe place to live while you study.</h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">48 rooms, a 5‑minute walk from campus, with Wi‑Fi, laundry and a 24‑hour study lounge.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg"><a href="#rooms">See rooms & prices</a></Button>
              <Button asChild size="lg" variant="outline"><a href="#contact">Contact us</a></Button>
            </div>
          </div>
        </section>

        <Section id="rooms" title="Rooms & prices" intro="Monthly rent, per person.">
          <div className="grid gap-6 md:grid-cols-3">
            {ROOMS.map((r) => (
              <article key={r.name} className="flex flex-col rounded-xl border bg-card p-6 shadow-soft">
                <h3 className="font-display text-xl font-semibold">{r.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{r.size}</p>
                <p className="mt-4 text-2xl font-semibold text-primary">{r.price}<span className="text-sm font-normal text-muted-foreground"> / month</span></p>
                <ul className="mt-4 space-y-2 text-sm">
                  {r.items.map((i) => <li key={i} className="flex gap-2"><span className="text-primary">•</span>{i}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </Section>

        <Section id="facilities" title="Facilities" muted>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FACILITIES.map(([t, d]) => (
              <div key={t} className="rounded-xl border bg-card p-5">
                <h3 className="font-semibold">{t}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section id="rules" title="House rules">
          <ol className="grid gap-3 md:grid-cols-2">
            {RULES.map((r, i) => (
              <li key={r} className="flex gap-4 rounded-xl border bg-card p-4">
                <span className="font-display text-xl font-semibold text-primary">{i + 1}</span>
                <span className="text-sm leading-relaxed">{r}</span>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="faq" title="Frequently asked questions" muted>
          <Accordion type="single" collapsible className="max-w-3xl rounded-xl border bg-card px-5">
            {FAQ.map(([q, a]) => (
              <AccordionItem key={q} value={q}>
                <AccordionTrigger>{q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Section>

        <Section id="contact" title="Contact & location">
          <div className="grid gap-6 md:grid-cols-3">
            <Info label="Address">Pekanbaru, Riau</Info>
            <Info label="Phone / WhatsApp"><a className="text-primary underline-offset-4 hover:underline" href="tel:+6281234567890">+62 812 3456 7890</a></Info>
            <Info label="Email"><a className="break-all text-primary underline-offset-4 hover:underline" href="mailto:dorm@president.ac.id">dorm@president.ac.id</a></Info>
          </div>
          <p className="mt-6 text-sm text-muted-foreground">Office hours: Monday–Saturday, 08:00–17:00.</p>
        </Section>
      </main>

      <footer className="border-t py-8 text-center text-sm text-muted-foreground">© 2026 President University Pekanbaru Dorm</footer>
    </div>
  );
}

function Section({ id, title, intro, muted, children }: { id: string; title: string; intro?: string; muted?: boolean; children: React.ReactNode }) {
  return (
    <section id={id} className={`scroll-mt-20 ${muted ? "bg-muted" : ""}`}>
      <div className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="font-display text-3xl font-semibold">{title}</h2>
        {intro && <p className="mt-2 text-muted-foreground">{intro}</p>}
        <div className="mt-8">{children}</div>
      </div>
    </section>
  );
}

function Info({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border bg-card p-5">
      <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{label}</p>
      <p className="mt-2">{children}</p>
    </div>
  );
}
