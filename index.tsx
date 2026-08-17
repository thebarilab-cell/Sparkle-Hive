import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  Phone, MessageCircle, Star, ShieldCheck, Clock, Sparkles, Home, Building2,
  Truck, HardHat, Leaf, Wallet, BadgeCheck, CalendarCheck, Wand2, Smile,
  MapPin, Mail, ChevronRight, Check,
} from "lucide-react";
import heroImg from "@/assets/hero-clean-home.jpg";

export const Route = createFileRoute("/")({
  component: Index,
});

const PHONE = "+15551234567";
const PHONE_DISPLAY = "+1 (555) 123-4567";
const WHATSAPP = "https://wa.me/15551234567";

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("animate-fade-up");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15 },
    );
    el.querySelectorAll("[data-reveal]").forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);
  return ref;
}

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        const start = performance.now();
        const dur = 1600;
        const tick = (t: number) => {
          const p = Math.min(1, (t - start) / dur);
          setN(Math.floor(to * (1 - Math.pow(1 - p, 3))));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        io.disconnect();
      }
    });
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return <span ref={ref}>{n.toLocaleString()}{suffix}</span>;
}

function Bubbles() {
  const bubbles = Array.from({ length: 14 });
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {bubbles.map((_, i) => {
        const size = 20 + Math.random() * 80;
        return (
          <span
            key={i}
            className="animate-float-bubble absolute rounded-full"
            style={{
              width: size,
              height: size,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              background: "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.6), rgba(46,196,182,0.15) 60%, transparent 70%)",
              animationDelay: `${Math.random() * 6}s`,
              animationDuration: `${6 + Math.random() * 6}s`,
            }}
          />
        );
      })}
    </div>
  );
}

function Index() {
  const rootRef = useReveal();
  return (
    <div ref={rootRef} className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <Header />
      <Hero />
      <TrustBar />
      <Services />
      <WhyUs />
      <Process />
      <Stats />
      <Testimonials />
      <Quote />
      <Contact />
      <FinalCta />
      <Footer />
      <div className="h-20 md:hidden" aria-hidden />
      <FloatingWhatsApp />
      <MobileCta />
    </div>
  );
}

function Header() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-background/85 text-foreground backdrop-blur-xl shadow-card-soft" : "bg-transparent text-white"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-8">
        <a href="#top" className="flex items-center gap-2">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-hero-gradient text-primary-foreground shadow-glow">
            <Sparkles className="h-5 w-5" />
          </div>
          <div className="leading-tight">
            <div className={`font-display text-lg font-extrabold ${scrolled ? "text-primary" : "text-white"}`}>SparkleHive</div>
            <div className={`text-[10px] uppercase tracking-widest ${scrolled ? "text-muted-foreground" : "text-white/70"}`}>Cleaning · Riverside</div>
          </div>
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          {["Services", "Why Us", "Process", "Reviews", "Contact"].map((l) => (
            <a key={l} href={`#${l.toLowerCase().replace(" ", "")}`} className={`text-sm font-medium transition-colors hover:text-accent ${scrolled ? "text-foreground/80" : "text-white/85"}`}>
              {l}
            </a>
          ))}
        </nav>
        <a
          href={`tel:${PHONE}`}
          className={`hidden items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold shadow-card-soft transition-transform hover:scale-105 md:inline-flex ${scrolled ? "bg-primary text-primary-foreground" : "bg-white text-primary"}`}
        >
          <Phone className="h-4 w-4" /> {PHONE_DISPLAY}
        </a>
        <a href={`tel:${PHONE}`} className="rounded-full bg-primary p-2.5 text-primary-foreground md:hidden">
          <Phone className="h-4 w-4" />
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-hero-gradient pb-24 pt-32 md:pb-32 md:pt-40">
      <Bubbles />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 md:grid-cols-2 md:px-8">
        <div data-reveal className="text-primary-foreground">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-white">
            <span className="h-2 w-2 rounded-full bg-accent shadow-glow" />
            Open 24 hours · Riverside, CA
          </div>
          <h1 className="font-display text-[2.25rem] font-black leading-[1.05] sm:text-5xl md:text-6xl">
            Riverside's Most Trusted
            <span className="block bg-gradient-to-r from-white via-accent to-white bg-clip-text text-transparent">
              Cleaning Team.
            </span>
          </h1>
          <p className="mt-6 max-w-lg text-base text-white/85 sm:text-lg md:text-xl">
            Spotless homes and offices, on your schedule. Vetted, insured pros — same‑day slots across the Inland Empire.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#quote"
              className="group inline-flex items-center gap-2 rounded-full bg-cta-gradient px-7 py-4 text-base font-bold text-primary shadow-elegant transition-transform hover:scale-105"
            >
              Book Your Cleaning Today
              <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href={WHATSAPP}
              className="inline-flex items-center gap-2 rounded-full glass px-7 py-4 text-base font-bold text-white transition-transform hover:scale-105"
            >
              <MessageCircle className="h-5 w-5" /> WhatsApp Us
            </a>
          </div>
          <div className="mt-6 flex items-center gap-4 text-sm text-white/80">
            <div className="flex items-center gap-1.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-accent text-accent" />
              ))}
            </div>
            <span>Rated 5.0 by local homeowners & businesses</span>
          </div>
          <p className="mt-3 text-xs font-medium uppercase tracking-widest text-accent">
            ⚡ Same‑day slots available
          </p>
        </div>

        <div data-reveal className="relative">
          <div className="glass overflow-hidden rounded-3xl p-2 shadow-elegant">
            <img
              src={heroImg}
              alt="Spotlessly clean modern living room"
              width={1536}
              height={1152}
              className="h-full w-full rounded-2xl object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -left-6 hidden rounded-2xl bg-white p-4 shadow-elegant md:block">
            <div className="flex items-center gap-3">
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-mint-tint text-primary">
                <BadgeCheck className="h-6 w-6" />
              </div>
              <div>
                <div className="text-2xl font-black text-primary"><Counter to={500} suffix="+" /></div>
                <div className="text-xs text-muted-foreground">Homes cleaned</div>
              </div>
            </div>
          </div>
          <div className="absolute -right-4 -top-4 hidden rounded-2xl bg-white p-4 shadow-elegant md:block">
            <div className="flex items-center gap-3">
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-primary text-primary-foreground">
                <Clock className="h-6 w-6" />
              </div>
              <div>
                <div className="text-2xl font-black text-primary">24/7</div>
                <div className="text-xs text-muted-foreground">Always available</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TrustBar() {
  const items = [
    { icon: Star, label: "5.0 ★ Rated" },
    { icon: Smile, label: "7+ Five‑Star Reviews" },
    { icon: Clock, label: "Open 24 Hours" },
    { icon: ShieldCheck, label: "Fully Insured Staff" },
    { icon: Leaf, label: "Eco‑Friendly Products" },
  ];
  return (
    <section className="border-b border-border bg-white">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-8 sm:grid-cols-3 md:grid-cols-5 md:px-8">
        {items.map(({ icon: I, label }) => (
          <div key={label} data-reveal className="flex items-center gap-3">
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-mint-tint text-primary">
              <I className="h-5 w-5" />
            </div>
            <span className="text-sm font-semibold text-foreground">{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function Services() {
  const services = [
    { icon: Home, title: "House Cleaning", desc: "Weekly, biweekly, or one-time cleans that leave every room fresh." },
    { icon: Sparkles, title: "Deep Cleaning", desc: "Top-to-bottom detailed cleans for tiles, kitchens, and baths." },
    { icon: Truck, title: "Move‑In / Move‑Out", desc: "Handover-ready properties, spotless from door to ceiling." },
    { icon: Building2, title: "Office & Commercial", desc: "Reliable contracts for offices, clinics, retail, and cafés." },
    { icon: HardHat, title: "Post‑Construction", desc: "Dust, debris and paint splatter removed — safely and fully." },
    { icon: Leaf, title: "Eco Sanitization", desc: "Non‑toxic products, safe for kids, pets, and sensitive spaces." },
  ];
  return (
    <section id="services" className="bg-mint-tint py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div data-reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent-foreground/70">Our Services</span>
          <h2 className="mt-3 text-3xl font-black text-primary md:text-5xl">Spotless results, zero hassle.</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            From routine tidy‑ups to deep sanitization — one team, every space in the Inland Empire.
          </p>
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ icon: I, title, desc }) => (
            <div
              key={title}
              data-reveal
              className="group relative overflow-hidden rounded-3xl border border-border bg-card p-8 shadow-card-soft transition-all duration-500 hover:-translate-y-2 hover:shadow-elegant"
            >
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-cta-gradient opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-40" />
              <div className="relative">
                <div className="mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-hero-gradient text-primary-foreground shadow-glow">
                  <I className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-primary">{title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
                <a href="#quote" className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-accent-foreground/90 hover:gap-2 transition-all">
                  Get a quote <ChevronRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyUs() {
  const items = [
    { icon: CalendarCheck, title: "Reliable & On‑Time", desc: "We show up when we say we will. Every booking, every time." },
    { icon: BadgeCheck, title: "Expert Trained Staff", desc: "Background‑checked, uniformed pros with real cleaning training." },
    { icon: Leaf, title: "Eco‑Friendly Products", desc: "Safe on surfaces, safe on lungs — tough on grime." },
    { icon: Wallet, title: "Fair, Flat Pricing", desc: "Transparent quotes. No surprise fees, ever." },
  ];
  return (
    <section id="whyus" className="py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 md:grid-cols-2 md:px-8">
        <div data-reveal>
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary/70">Why SparkleHive</span>
          <h2 className="mt-3 text-3xl font-black text-primary md:text-5xl">
            The cleaning team locals keep calling back.
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Local, licensed and obsessed with the details. Here's why homeowners and businesses across Riverside trust us.
          </p>
          <ul className="mt-8 space-y-4">
            {[
              "Vetted, insured cleaners",
              "24/7 booking & support",
              "Satisfaction guaranteed",
              "Flexible one‑time or recurring plans",
            ].map((t, i) => (
              <li key={t} data-reveal className="flex items-center gap-3" style={{ animationDelay: `${i * 80}ms` }}>
                <span className="animate-check-in grid h-7 w-7 shrink-0 place-items-center rounded-full bg-cta-gradient text-primary shadow-glow">
                  <Check className="h-4 w-4" strokeWidth={3} />
                </span>
                <span className="text-base font-medium">{t}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          {items.map(({ icon: I, title, desc }, i) => (
            <div
              key={title}
              data-reveal
              className={`rounded-3xl border border-border bg-card p-6 shadow-card-soft transition-transform hover:-translate-y-1 ${
                i % 2 ? "sm:translate-y-8" : ""
              }`}
            >
              <div className="mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-mint-tint text-primary">
                <I className="h-6 w-6" />
              </div>
              <h3 className="font-bold text-primary">{title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Process() {
  const steps = [
    { icon: Phone, title: "Book", desc: "Call, WhatsApp, or send the form. Get a quote in minutes." },
    { icon: Wand2, title: "We Clean", desc: "Our team arrives on time with everything they need." },
    { icon: Smile, title: "You Relax", desc: "Come home to a spotless space — guaranteed." },
  ];
  return (
    <section id="process" className="bg-primary py-24 text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div data-reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent">How it Works</span>
          <h2 className="mt-3 text-3xl font-black md:text-5xl">Three steps to a spotless space.</h2>
        </div>
        <div className="relative mt-16 grid gap-10 md:grid-cols-3">
          <div className="pointer-events-none absolute left-0 right-0 top-8 hidden h-px md:block">
            <div className="mx-auto h-px w-2/3 bg-gradient-to-r from-transparent via-accent to-transparent" />
          </div>
          {steps.map(({ icon: I, title, desc }, i) => (
            <div key={title} data-reveal className="relative text-center">
              <div className="relative mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-cta-gradient text-primary shadow-glow">
                <I className="h-7 w-7" />
                <span className="absolute -right-2 -top-2 grid h-7 w-7 place-items-center rounded-full bg-white text-xs font-black text-primary">
                  {i + 1}
                </span>
              </div>
              <h3 className="mt-6 text-xl font-bold">{title}</h3>
              <p className="mt-2 text-sm text-primary-foreground/75">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stats() {
  const stats = [
    { n: 500, s: "+", l: "Homes cleaned" },
    { n: 120, s: "+", l: "Offices maintained" },
    { n: 5, s: ".0★", l: "Average rating" },
    { n: 24, s: "/7", l: "Booking hours" },
  ];
  return (
    <section className="bg-mint-tint py-16">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 md:grid-cols-4 md:px-8">
        {stats.map((s) => (
          <div key={s.l} data-reveal className="rounded-3xl bg-card p-6 text-center shadow-card-soft">
            <div className="text-4xl font-black text-primary md:text-5xl">
              <Counter to={s.n} />{s.s}
            </div>
            <div className="mt-1 text-sm text-muted-foreground">{s.l}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Testimonials() {
  const reviews = [
    { name: "Jessica R.", role: "Home · Riverside", text: "Genuinely the best cleaning team I've hired. They were on time, thorough, and my kitchen has never looked this good." },
    { name: "Marcus T.", role: "Office manager · Corona", text: "We book SparkleHive weekly for our office. Reliable, professional, and the team is always polite. Highly recommended." },
    { name: "Priya S.", role: "Apartment · Moreno Valley", text: "Booked a deep clean before hosting family — they went above and beyond. Everything sparkled. Worth every penny." },
  ];
  return (
    <section id="reviews" className="py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div data-reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary/70">Reviews</span>
        <h2 className="mt-3 text-3xl font-black text-primary md:text-5xl">Neighbors love a spotless home.</h2>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {reviews.map((r) => (
            <figure key={r.name} data-reveal className="flex flex-col rounded-3xl border border-border bg-card p-7 shadow-card-soft">
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                ))}
              </div>
              <blockquote className="mt-4 flex-1 text-base leading-relaxed text-foreground/90">
                “{r.text}”
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-4">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-hero-gradient font-bold text-primary-foreground">
                  {r.name[0]}
                </div>
                <div>
                  <div className="text-sm font-bold text-primary">{r.name}</div>
                  <div className="text-xs text-muted-foreground">{r.role}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Quote() {
  const [sent, setSent] = useState(false);
  return (
    <section id="quote" className="bg-mint-tint py-24">
      <div className="mx-auto grid max-w-6xl items-start gap-12 px-4 md:grid-cols-2 md:px-8">
        <div data-reveal>
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary/70">Free Quote</span>
          <h2 className="mt-3 text-3xl font-black text-primary md:text-5xl">
            Get a fast, honest price.
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Tell us a bit about your space and we'll reply within minutes with a transparent quote — no obligation.
          </p>
          <ul className="mt-8 space-y-3">
            {[
              "Response in under 15 minutes",
              "Flat, upfront pricing",
              "Same‑day slots available",
            ].map((t) => (
              <li key={t} className="flex items-center gap-3 text-sm font-medium">
                <Check className="h-5 w-5 text-primary" strokeWidth={3} /> {t}
              </li>
            ))}
          </ul>
        </div>
        <form
          data-reveal
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
          className="rounded-3xl border border-border bg-card p-6 shadow-elegant md:p-8"
        >
          {sent ? (
            <div className="flex flex-col items-center gap-3 py-10 text-center">
              <div className="grid h-14 w-14 place-items-center rounded-full bg-cta-gradient text-primary shadow-glow">
                <Check className="h-7 w-7" strokeWidth={3} />
              </div>
              <h3 className="text-xl font-bold text-primary">Request received!</h3>
              <p className="text-sm text-muted-foreground">We'll message you within 15 minutes.</p>
              <a href={WHATSAPP} className="mt-2 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground">
                <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
              </a>
            </div>
          ) : (
            <div className="grid gap-4">
              <Field label="Your name" name="name" placeholder="e.g. Alex Johnson" />
              <Field label="Phone / WhatsApp" name="phone" type="tel" placeholder="+1 (555) 000‑0000" />
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-widest text-primary/70">Service type</label>
                <select className="w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm font-medium outline-none focus:border-primary focus:ring-2 focus:ring-primary/20">
                  <option>House cleaning</option>
                  <option>Deep cleaning</option>
                  <option>Move‑in / Move‑out</option>
                  <option>Office / Commercial</option>
                  <option>Post‑construction</option>
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-widest text-primary/70">Message</label>
                <textarea rows={3} placeholder="Rooms, square footage, preferred date…" className="w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
              </div>
              <button className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-hero-gradient px-6 py-4 text-base font-bold text-primary-foreground shadow-elegant transition-transform hover:scale-[1.02]">
                Get My Free Quote <ChevronRight className="h-4 w-4" />
              </button>
              <p className="text-center text-xs text-muted-foreground">Or call now for same‑day service · {PHONE_DISPLAY}</p>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}

function Field({ label, name, type = "text", placeholder }: { label: string; name: string; type?: string; placeholder?: string }) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-xs font-bold uppercase tracking-widest text-primary/70">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        required
        className="w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
      />
    </div>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 md:grid-cols-2 md:px-8">
        <div data-reveal className="min-w-0 overflow-hidden rounded-3xl border border-border shadow-card-soft">
          <iframe
            title="SparkleHive location - Riverside, CA"
            src="https://www.google.com/maps?q=Riverside,CA&output=embed"
            className="h-full min-h-[360px] w-full"
            loading="lazy"
          />
        </div>
        <div data-reveal className="flex min-w-0 flex-col justify-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary/70">Visit / Call</span>
          <h2 className="mt-3 text-3xl font-black text-primary md:text-4xl">We're around the clock, around town.</h2>
          <div className="mt-8 grid gap-5">
            <ContactRow icon={MapPin} title="Address" value="1420 Orange Grove Ave, Riverside, CA 92501" />
            <ContactRow icon={Phone} title="Call us" value={PHONE_DISPLAY} href={`tel:${PHONE}`} />
            <ContactRow icon={MessageCircle} title="WhatsApp" value="Chat with our team" href={WHATSAPP} />
            <ContactRow icon={Clock} title="Business hours" value="Open 24 hours · 7 days a week" />
            <ContactRow icon={Mail} title="Email" value="hello@sparklehive.co" href="mailto:hello@sparklehive.co" />
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactRow({ icon: I, title, value, href }: { icon: typeof Phone; title: string; value: string; href?: string }) {
  const Wrap: any = href ? "a" : "div";
  return (
    <Wrap href={href} className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-4 shadow-card-soft transition-transform hover:-translate-y-0.5">
      <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-mint-tint text-primary">
        <I className="h-5 w-5" />
      </div>
      <div className="min-w-0">
        <div className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{title}</div>
        <div className="truncate font-semibold text-primary group-hover:text-accent-foreground">{value}</div>
      </div>
    </Wrap>
  );
}

function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-hero-gradient py-20 text-primary-foreground">
      <Bubbles />
      <div className="relative mx-auto max-w-4xl px-4 text-center md:px-8">
        <h2 data-reveal className="text-3xl font-black md:text-5xl">
          Ready for a spotless space today?
        </h2>
        <p data-reveal className="mx-auto mt-4 max-w-xl text-lg text-white/85">
          Same‑day slots available across the Inland Empire. Get a free quote in minutes.
        </p>
        <div data-reveal className="mt-8 flex flex-wrap justify-center gap-3">
          <a href={`tel:${PHONE}`} className="inline-flex items-center gap-2 rounded-full bg-cta-gradient px-8 py-4 text-base font-bold text-primary shadow-elegant transition-transform hover:scale-105">
            <Phone className="h-5 w-5" /> Call {PHONE_DISPLAY}
          </a>
          <a href={WHATSAPP} className="inline-flex items-center gap-2 rounded-full glass px-8 py-4 text-base font-bold text-white transition-transform hover:scale-105">
            <MessageCircle className="h-5 w-5" /> WhatsApp Us
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border bg-primary py-10 text-primary-foreground/80">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-sm md:flex-row md:px-8">
        <div className="flex items-center gap-2">
          <div className="grid h-8 w-8 place-items-center rounded-lg bg-cta-gradient text-primary"><Sparkles className="h-4 w-4" /></div>
          <span className="font-display font-bold text-primary-foreground">SparkleHive Cleaning Co.</span>
        </div>
        <div>© {new Date().getFullYear()} SparkleHive Cleaning Co. · Riverside, CA</div>
      </div>
    </footer>
  );
}

function FloatingWhatsApp() {
  return (
    <a
      href={WHATSAPP}
      aria-label="Chat on WhatsApp"
      className="fixed bottom-24 right-4 z-40 hidden h-14 w-14 place-items-center rounded-full bg-cta-gradient text-primary shadow-elegant transition-transform hover:scale-110 md:grid md:bottom-6"
    >
      <MessageCircle className="h-7 w-7" />
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-30" />
    </a>
  );
}

function MobileCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-border bg-white/95 p-3 backdrop-blur-xl shadow-elegant md:hidden">
      <a href={`tel:${PHONE}`} className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-4 py-3 text-sm font-bold text-primary-foreground">
        <Phone className="h-4 w-4" /> Call Now
      </a>
      <a href={WHATSAPP} className="inline-flex items-center justify-center gap-2 rounded-full bg-cta-gradient px-4 py-3 text-sm font-bold text-primary">
        <MessageCircle className="h-4 w-4" /> WhatsApp
      </a>
    </div>
  );
}
