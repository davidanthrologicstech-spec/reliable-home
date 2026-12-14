import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Menu, X, Phone, MessageSquare, CalendarCheck, Hammer, Ruler, Check, ArrowRight, MapPin, Star } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import hero from "@/assets/hero.jpg.asset.json";
import fence from "@/assets/fence.jpg.asset.json";
import kitchen from "@/assets/kitchen.jpg.asset.json";
import floor from "@/assets/floor.jpg.asset.json";
import roof from "@/assets/roof.jpg.asset.json";
import repairs from "@/assets/repairs.jpg.asset.json";
import pergola from "@/assets/pergola.jpg.asset.json";
import bath from "@/assets/bath.jpg.asset.json";

const TITLE = "H&M Handyman, LLC | Decks, Fencing & Home Repairs in Macon, GA";
const DESC = "Deck construction, fencing, remodeling, flooring, roofing and home repairs from H&M Handyman in Lizella, serving the Macon, Georgia area.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const PHONE = "(478) 957-9908";
const TEL = "tel:+14789579908";
const GOOGLE =
  "https://www.google.com/maps/place/H%26M+Handyman,+LLC/@32.7656874,-83.832892,17z/data=!3m1!4b1!4m6!3m5!1s0x88f3fdce18a7e527:0xcf36dab2b6a35985!8m2!3d32.7656829!4d-83.8303171!16s%2Fg%2F11jcfg2tly?hl=en";

const NAV = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Services", "#services"],
  ["Our Work", "#work"],
  ["Reviews", "#reviews"],
  ["Contact", "#contact"],
] as const;

const SERVICES = [
  { title: "Deck Construction & Rebuilding", img: hero.url, items: ["Deck construction", "Deck expansion", "Deck repairs"], text: "New decks built to fit your home, and tired old decks rebuilt or expanded into outdoor spaces you'll actually use." },
  { title: "Fencing", img: fence.url, items: ["Privacy fencing", "Fence replacement", "Fence installation"], text: "Solid, straight fence lines for privacy, pets and curb appeal — from a new install to a full replacement." },
  { title: "Home Remodeling", img: kitchen.url, items: ["Kitchen improvements", "Bathroom improvements", "General remodeling"], text: "Thoughtful updates to kitchens, bathrooms and living spaces, handled with care for the rest of your home." },
  { title: "Flooring", img: floor.url, items: ["Flooring replacement", "Residential flooring projects"], text: "From a single room to the whole house, we replace flooring cleanly and finish it right." },
  { title: "Roofing & Exterior Work", img: roof.url, items: ["Metal roofing", "Exterior improvements"], text: "Metal roofing and exterior work that protects your home and keeps it looking sharp." },
  { title: "General Home Repairs", img: repairs.url, items: ["Appliance installation", "Faucet replacement", "Painting", "General maintenance", "Small and medium home repair projects"], text: "The to-do list you keep meaning to get to — handled by people who show up and finish." },
];

const WORK = [
  { title: "Deck Rebuild & Expansion", cat: "Decks", img: hero.url, text: "Replacing worn boards and framing, then extending the footprint for more room outdoors.", span: "md:col-span-2 md:row-span-2" },
  { title: "Privacy Fence Replacement", cat: "Fencing", img: fence.url, text: "Removing an aging fence line and installing new privacy fencing.", span: "" },
  { title: "Pergola Construction", cat: "Outdoor Living", img: pergola.url, text: "A timber pergola that adds shade and structure to a patio.", span: "" },
  { title: "Metal Roofing", cat: "Roofing & Exterior", img: roof.url, text: "Standing-seam metal roofing for a durable, clean exterior.", span: "" },
  { title: "Flooring Improvements", cat: "Flooring", img: floor.url, text: "Wide-plank flooring laid throughout main living areas.", span: "" },
  { title: "Bathroom Remodel", cat: "Home Remodeling", img: bath.url, text: "Updated vanity, fixtures and tile for a fresh, functional bathroom.", span: "md:col-span-2" },
];

const REVIEWS = [
  { name: "Dan Perkins", topic: "Punctuality & professionalism", text: "They showed exactly when they said they would for an estimate and then for the job. They were very friendly, professional and easy to get along with." },
  { name: "David Hardy", topic: "Quality & attention to detail", text: "Hunter's team members were professional, on time and paid attention to the details I requested. Great job!" },
  { name: "Pam Lindsey", topic: "Multiple home improvement services", text: "I have used this company for every job I needed done including building a new deck, replacing all my flooring throughout house, bathroom, kitchen faucet and installing appliances, roof work, painting, general maintenance..." },
  { name: "Mark Montgomery", topic: "Decks, fencing & project completion", text: "They removed and replaced 475 feet of privacy fencing and were finished by noon on Thursday. We are very satisfied and would recommend their services." },
];

function Eyebrow({ children }: { children: string }) {
  return <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-accent">{children}</p>;
}

function Btn({ href, children, variant = "primary" }: { href: string; children: React.ReactNode; variant?: "primary" | "outline" | "light" }) {
  const styles = {
    primary: "bg-primary text-primary-foreground hover:bg-accent",
    outline: "border border-primary text-primary hover:bg-primary hover:text-primary-foreground",
    light: "border border-primary-foreground/60 text-primary-foreground hover:bg-primary-foreground hover:text-primary",
  }[variant];
  const ext = href.startsWith("http");
  return (
    <a href={href} {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})} className={`inline-flex items-center gap-2 rounded-sm px-6 py-3 text-sm font-medium transition-colors duration-300 ${styles}`}>
      {children}
    </a>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-primary-foreground/10 bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4">
        <a href="#home" className="flex items-baseline gap-2">
          <span className="font-serif text-2xl">H&amp;M</span>
          <span className="text-xs uppercase tracking-[0.2em] text-secondary">Handyman, LLC</span>
        </a>
        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {NAV.map(([l, h]) => (
            <a key={h} href={h} className="relative text-sm text-primary-foreground/85 transition-colors after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-accent after:transition-all hover:text-primary-foreground hover:after:w-full">{l}</a>
          ))}
        </nav>
        <div className="hidden items-center gap-5 lg:flex">
          <a href={TEL} className="flex items-center gap-2 text-sm"><Phone className="h-4 w-4 text-secondary" />{PHONE}</a>
          <a href="#contact" className="rounded-sm bg-accent px-5 py-2.5 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90">Request an Estimate</a>
        </div>
        <button className="lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>
      {open && (
        <nav aria-label="Mobile" className="border-t border-primary-foreground/10 px-6 pb-6 lg:hidden">
          {NAV.map(([l, h]) => (
            <a key={h} href={h} onClick={() => setOpen(false)} className="block border-b border-primary-foreground/10 py-3">{l}</a>
          ))}
          <a href={TEL} className="mt-4 flex items-center gap-2"><Phone className="h-4 w-4" />{PHONE}</a>
          <a href="#contact" onClick={() => setOpen(false)} className="mt-4 block rounded-sm bg-accent py-3 text-center font-medium text-accent-foreground">Request an Estimate</a>
        </nav>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="relative min-h-[88vh] overflow-hidden">
      <img src={hero.url} alt="A finished wooden deck on a cream farmhouse-style home" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-primary/55" />
      <div className="relative mx-auto flex min-h-[88vh] max-w-7xl flex-col justify-end px-6 pb-20 pt-32 text-primary-foreground">
        <p className="fade-up mb-6 text-xs font-semibold uppercase tracking-[0.25em] text-secondary">Lizella, Georgia · Serving the Macon area</p>
        <h1 className="fade-up max-w-4xl font-serif text-5xl leading-[1.05] md:text-7xl">Quality Home Improvements. <em className="text-secondary">Work You Can Count On.</em></h1>
        <p className="fade-up mt-6 max-w-2xl text-lg text-primary-foreground/90">From deck construction and home repairs to flooring, fencing, and remodeling, H&amp;M Handyman is here to help bring your home improvement projects to life.</p>
        <div className="fade-up mt-10 flex flex-wrap gap-4">
          <a href="#contact" className="inline-flex items-center gap-2 rounded-sm bg-accent px-7 py-3.5 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90">Request an Estimate <ArrowRight className="h-4 w-4" /></a>
          <Btn href="#work" variant="light">Explore Our Work</Btn>
        </div>
        <p className="mt-14 border-t border-primary-foreground/25 pt-6 text-sm tracking-wide text-primary-foreground/80">Reliable Service. Quality Workmanship. Attention to Detail.</p>
      </div>
    </section>
  );
}

function Trust() {
  const items = [
    { icon: MessageSquare, t: "Clear Communication", d: "You'll know what's happening on your project, every step of the way." },
    { icon: CalendarCheck, t: "Dependable Scheduling", d: "We show up when we say we will — for the estimate and for the job." },
    { icon: Hammer, t: "Quality Workmanship", d: "Solid, careful work that holds up and looks right." },
    { icon: Ruler, t: "Attention to Detail", d: "Your requests matter, down to the finishing touches." },
  ];
  return (
    <section className="border-b border-border">
      <div className="mx-auto grid max-w-7xl gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
        {items.map(({ icon: I, t, d }) => (
          <div key={t} className="bg-background px-8 py-12">
            <I className="h-6 w-6 text-accent" strokeWidth={1.5} />
            <h2 className="mt-5 font-serif text-2xl text-primary">{t}</h2>
            <p className="mt-2 text-sm leading-relaxed">{d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="scroll-mt-20 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-8 md:grid-cols-2 md:items-end">
          <div><Eyebrow>Services</Eyebrow><h2 className="font-serif text-4xl text-primary md:text-5xl">Big projects and everyday repairs.</h2></div>
          <p className="max-w-md md:justify-self-end">Whether it's a new deck or a dripping faucet, we bring the same care and communication to every job.</p>
        </div>
        <div className="mt-16 space-y-20">
          {SERVICES.map((s, i) => (
            <article key={s.title} className="grid gap-10 md:grid-cols-12 md:items-center">
              <div className={`group overflow-hidden md:col-span-7 ${i % 2 ? "md:order-2" : ""}`}>
                <img src={s.img} alt={s.title} loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
              </div>
              <div className="md:col-span-5">
                <p className="font-serif text-lg text-accent">0{i + 1}</p>
                <h3 className="mt-2 font-serif text-3xl text-primary">{s.title}</h3>
                <p className="mt-4 leading-relaxed">{s.text}</p>
                <ul className="mt-6 space-y-2 border-t border-border pt-6">
                  {s.items.map((it) => <li key={it} className="flex items-center gap-3 text-sm"><Check className="h-4 w-4 shrink-0 text-secondary" />{it}</li>)}
                </ul>
                <div className="mt-8"><Btn href="#contact" variant="outline">Ask about this service <ArrowRight className="h-4 w-4" /></Btn></div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Work() {
  return (
    <section id="work" className="scroll-mt-20 bg-primary py-24 text-primary-foreground md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-secondary">Our Work</p>
        <h2 className="max-w-2xl font-serif text-4xl md:text-5xl">The kinds of projects we take on.</h2>
        <p className="mt-4 max-w-xl text-sm text-primary-foreground/70">Photos shown are representative of the types of work we do.</p>
        <div className="mt-14 grid auto-rows-[300px] gap-5 md:grid-cols-3">
          {WORK.map((w) => (
            <figure key={w.title} className={`group relative overflow-hidden ${w.span}`}>
              <img src={w.img} alt={w.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-primary/95 to-transparent p-6 pt-20">
                <span className="text-xs uppercase tracking-[0.18em] text-secondary">{w.cat}</span>
                <h3 className="mt-1 font-serif text-2xl">{w.title}</h3>
                <p className="mt-1 text-sm text-primary-foreground/80">{w.text}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="scroll-mt-20 py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-6 md:grid-cols-2 md:items-center">
        <div className="relative">
          <img src={pergola.url} alt="Timber pergola over a backyard patio" loading="lazy" className="aspect-[4/5] w-full object-cover" />
          <div className="absolute -bottom-6 -right-6 hidden h-40 w-40 bg-secondary md:block" aria-hidden />
        </div>
        <div>
          <Eyebrow>About H&M Handyman</Eyebrow>
          <h2 className="font-serif text-4xl text-primary md:text-5xl">Built Around Good Work and Good Relationships.</h2>
          <p className="mt-6 text-lg leading-relaxed">At H&amp;M Handyman, we believe every home improvement project deserves care, attention, and clear communication. From larger projects like deck construction and fencing to everyday home repairs, our goal is to make the process straightforward and deliver work customers feel good about.</p>
          <ul className="mt-10 grid gap-x-8 gap-y-5 sm:grid-cols-2">
            {["Friendly and professional service", "Clear communication throughout projects", "Attention to customer requests", "Clean and thorough project completion"].map((t) => (
              <li key={t} className="border-l-2 border-accent pl-4 text-sm font-medium text-primary">{t}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Reviews() {
  return (
    <section id="reviews" className="scroll-mt-20 bg-muted py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div><Eyebrow>Customer Reviews</Eyebrow><h2 className="font-serif text-4xl text-primary md:text-5xl">In our customers' words.</h2></div>
          <Btn href={GOOGLE} variant="outline"><Star className="h-4 w-4" />Read our reviews on Google</Btn>
        </div>
        <figure className="mt-14 border-y border-primary/20 py-12">
          <p className="text-xs uppercase tracking-[0.18em] text-accent">Featured · Communication &amp; project updates</p>
          <blockquote className="mt-5 max-w-4xl font-serif text-3xl leading-snug text-primary md:text-4xl">"Great communication. I had them rebuild an old deck and expand it. Contact was made with me every step of the way. Great job on the deck. I will use them again for future needs."</blockquote>
          <figcaption className="mt-6 text-sm font-medium">— John Branan</figcaption>
        </figure>
        <div className="mt-12 grid gap-10 md:grid-cols-2">
          {REVIEWS.map((r) => (
            <figure key={r.name} className="border-t border-border pt-6">
              <p className="text-xs uppercase tracking-[0.18em] text-accent">{r.topic}</p>
              <blockquote className="mt-4 leading-relaxed">"{r.text}"</blockquote>
              <figcaption className="mt-4 font-serif text-lg text-primary">— {r.name}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

const SERVICE_OPTIONS = ["Deck Construction & Rebuilding", "Fencing", "Home Remodeling", "Flooring", "Roofing & Exterior Work", "General Home Repairs", "Other / Not sure"];

function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) ?? "").trim();
    setStatus("sending");
    const { error } = await supabase.from("estimate_requests").insert({
      full_name: v("full_name"), phone: v("phone"), email: v("email"),
      service: v("service"), details: v("details"), contact_method: v("contact_method"),
    });
    setStatus(error ? "error" : "done");
  }
  const field = "mt-2 w-full rounded-sm border border-input bg-card px-4 py-3 text-sm outline-hidden transition-colors focus:border-accent";
  return (
    <section id="contact" className="scroll-mt-20 py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <Eyebrow>Request an Estimate</Eyebrow>
          <h2 className="font-serif text-4xl text-primary md:text-5xl">Let's Talk About Your Next Home Project.</h2>
          <p className="mt-6 leading-relaxed">Have a repair, renovation, or improvement in mind? Get in touch with H&amp;M Handyman to discuss your project and request an estimate.</p>
          <div className="mt-10 space-y-5 border-t border-border pt-8">
            <a href={TEL} className="flex items-center gap-3 font-serif text-2xl text-primary hover:text-accent"><Phone className="h-5 w-5" />{PHONE}</a>
            <p className="flex items-center gap-3 text-sm"><MapPin className="h-5 w-5 text-accent" />Lizella, GA · Serving the Macon area</p>
          </div>
        </div>
        <div className="border border-border bg-card p-8 md:p-10 lg:col-span-3">
          {status === "done" ? (
            <div role="status" className="py-16 text-center">
              <Check className="mx-auto h-10 w-10 text-accent" />
              <h3 className="mt-4 font-serif text-3xl text-primary">Thank you — we've received your request.</h3>
              <p className="mt-3">We'll reach out using your preferred contact method to talk through your project.</p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
              <label className="text-sm font-medium text-primary">Full name<input name="full_name" required maxLength={120} autoComplete="name" className={field} /></label>
              <label className="text-sm font-medium text-primary">Phone number<input name="phone" type="tel" required minLength={7} maxLength={30} autoComplete="tel" className={field} /></label>
              <label className="text-sm font-medium text-primary">Email address<input name="email" type="email" required maxLength={200} autoComplete="email" className={field} /></label>
              <label className="text-sm font-medium text-primary">Service needed
                <select name="service" required defaultValue="" className={field}>
                  <option value="" disabled>Select a service</option>
                  {SERVICE_OPTIONS.map((o) => <option key={o}>{o}</option>)}
                </select>
              </label>
              <label className="text-sm font-medium text-primary sm:col-span-2">Project details<textarea name="details" required maxLength={3000} rows={5} placeholder="Tell us a bit about what you have in mind." className={field} /></label>
              <fieldset className="sm:col-span-2">
                <legend className="text-sm font-medium text-primary">Preferred contact method</legend>
                <div className="mt-3 flex flex-wrap gap-6">
                  {["Phone", "Email", "Text"].map((m, i) => (
                    <label key={m} className="flex items-center gap-2 text-sm"><input type="radio" name="contact_method" value={m} defaultChecked={i === 0} className="accent-accent" />{m}</label>
                  ))}
                </div>
              </fieldset>
              {status === "error" && <p role="alert" className="text-sm text-destructive sm:col-span-2">Something went wrong sending your request. Please try again or call {PHONE}.</p>}
              <div className="sm:col-span-2">
                <button type="submit" disabled={status === "sending"} className="w-full rounded-sm bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-accent disabled:opacity-60 sm:w-auto">
                  {status === "sending" ? "Sending…" : "Send Estimate Request"}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-4">
        <div>
          <p className="font-serif text-3xl">H&amp;M Handyman, LLC</p>
          <p className="mt-3 text-sm text-primary-foreground/75">Reliable Service. Quality Workmanship. Attention to Detail.</p>
        </div>
        <nav aria-label="Footer">
          <p className="text-xs uppercase tracking-[0.2em] text-secondary">Explore</p>
          <ul className="mt-4 space-y-2 text-sm">{NAV.map(([l, h]) => <li key={h}><a href={h} className="hover:text-accent">{l}</a></li>)}</ul>
        </nav>
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-secondary">Services</p>
          <ul className="mt-4 space-y-2 text-sm">{SERVICES.map((s) => <li key={s.title}><a href="#services" className="hover:text-accent">{s.title}</a></li>)}</ul>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-secondary">Contact</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li><a href={TEL} className="hover:text-accent">{PHONE}</a></li>
            <li>Lizella, Georgia</li>
            <li>Serving Macon &amp; surrounding areas</li>
            <li><a href={GOOGLE} target="_blank" rel="noopener noreferrer" className="hover:text-accent">Find us on Google</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10 px-6 py-6 text-center text-xs text-primary-foreground/60">© {new Date().getFullYear()} H&amp;M Handyman, LLC. All rights reserved.</div>
    </footer>
  );
}

function Index() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Trust />
        <Services />
        <Work />
        <About />
        <Reviews />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
