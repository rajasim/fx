import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  Calendar,
  Camera,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Cloud,
  Facebook,
  Instagram,
  LineChart,
  Mail,
  MapPin,
  Maximize2,
  Monitor,
  Phone,
  Play,
  Plus,
  Minus,
  Share2,
  TrendingUp,
  Youtube,
} from "lucide-react";
import { useDocumentHead } from "@/hooks/use-document-head";

const BLUE = "#1A73E8";
const BLUE_DARK = "#1557B0";

const HERO_IMG =
  "https://images.unsplash.com/photo-1559329007-40df8a9345d8?auto=format&fit=crop&w=2000&q=80";
const TOUR_PREVIEW_IMG =
  "https://images.unsplash.com/photo-1559329007-40df8a9345d8?auto=format&fit=crop&w=1200&q=80";

const THUMBS = [
  "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=300&q=70",
  "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=300&q=70",
  "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=300&q=70",
  "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=300&q=70",
  "https://images.unsplash.com/photo-1505692794403-34d4982f88aa?auto=format&fit=crop&w=300&q=70",
];

const SERVICES = [
  {
    icon: MapPin,
    color: "#4285F4",
    title: "Google 360 Virtual Tours",
    desc: "Get a fully interactive 360° tour on Google Search and Google Maps.",
  },
  {
    icon: Camera,
    color: "#34A853",
    title: "Interior 360 Photography",
    desc: "High-quality 360° photos that showcase your space beautifully.",
  },
  {
    icon: Building2,
    color: "#FBBC04",
    title: "Commercial Spaces",
    desc: "Perfect for restaurants, hotels, offices, stores, and more.",
  },
  {
    icon: Monitor,
    color: "#EA4335",
    title: "Enhanced Online Presence",
    desc: "Improve SEO, increase engagement, and stand out from competitors.",
  },
  {
    icon: LineChart,
    color: "#4285F4",
    title: "More Views. More Customers.",
    desc: "360° tours help build trust and convert more visitors into customers.",
  },
];

const CHECKLIST = [
  "Showcase your space 24/7",
  "Build trust with real experiences",
  "Improve Google Search & Maps ranking",
  "Increase foot traffic and bookings",
];

const PROCESS = [
  { icon: Calendar, title: "Book Your Tour", desc: "Choose a date and time that works for you." },
  { icon: Camera, title: "We Capture", desc: "Our experts capture high-quality 360° photos of your space." },
  { icon: Cloud, title: "We Create", desc: "We stitch, enhance, and publish your tour on Google." },
  { icon: TrendingUp, title: "You Grow", desc: "Attract more customers and grow your business." },
];

const WORK = [
  { title: "Luxury Hotel", img: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=600&q=70" },
  { title: "Modern Café", img: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=600&q=70" },
  { title: "Retail Store", img: "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&w=600&q=70" },
  { title: "Fitness Center", img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=600&q=70" },
  { title: "Office Space", img: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=70" },
];

export default function VirtualToursPage() {
  useDocumentHead([
    { title: "Google 360° Virtual Tours — FX Media" },
    {
      name: "description",
      content:
        "Immersive Google 360° virtual tours that showcase your business, build trust, and drive customers from Search and Maps.",
    },
    { property: "og:title", content: "Google 360° Virtual Tours — FX Media" },
    {
      property: "og:description",
      content:
        "Premium 360° tour photography for businesses. Stand out on Google Search and Maps.",
    },
  ]);

  return (
    <main className="min-h-screen bg-white font-sans text-slate-900">
      {/* NAV */}
      <header className="absolute left-0 right-0 top-0 z-40">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
          <Link to="/virtual-tours" className="flex items-center gap-3">
            <span
              className="grid h-11 w-11 place-items-center rounded-full border-2 text-sm font-bold"
              style={{ borderColor: BLUE, color: "white" }}
            >
              360
            </span>
            <div className="leading-tight">
              <div className="text-base font-semibold text-white">Virtual Tours</div>
              <div className="text-[10px] text-white/70">See More. Be More.</div>
            </div>
          </Link>
          <nav className="hidden items-center gap-8 text-sm text-white/90 md:flex">
            <Link to="/" className="transition hover:text-white">Home</Link>
            {["Services", "Benefits", "Our Work", "Process", "FAQ", "Contact"].map((l) => (
              <a key={l} href={`#${l.toLowerCase().replace(/\s/g, "-")}`} className="transition hover:text-white">
                {l}
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            className="hidden items-center gap-2 rounded-md px-5 py-2.5 text-sm font-medium text-white shadow-sm transition hover:brightness-110 md:inline-flex"
            style={{ background: BLUE }}
          >
            <Calendar className="h-4 w-4" />
            Book 360° Tour Now
          </a>
        </div>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="relative h-[760px] w-full">
          <img src={HERO_IMG} alt="Modern interior" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/50 to-black/30" />

          <div className="relative mx-auto grid h-full max-w-7xl gap-10 px-6 pt-36 lg:grid-cols-2 lg:px-10">
            {/* Left text */}
            <div className="flex flex-col justify-center text-white">
              <div className="inline-flex w-fit items-center gap-2 rounded-full bg-white/95 px-3 py-1.5 text-xs font-medium text-slate-700 shadow">
                <GoogleG className="h-4 w-4" />
                Google Trusted Photographer
              </div>
              <h1 className="mt-6 text-5xl font-bold leading-[1.05] tracking-tight lg:text-6xl">
                Immersive 360° <br /> Virtual Tours
              </h1>
              <p className="mt-5 max-w-md text-base text-white/85">
                Showcase your business. Engage more customers. <br /> Stand out on Google.
              </p>

              <div className="mt-7 flex flex-wrap gap-x-8 gap-y-4 text-sm">
                {[
                  { icon: MapPin, t: "Google Street View Trusted" },
                  { icon: TrendingUp, t: "Boost Visibility & Attract More Customers" },
                  { icon: Maximize2, t: "Immersive Experience Builds Trust" },
                ].map((f) => (
                  <div key={f.t} className="flex max-w-[200px] items-start gap-2">
                    <span
                      className="grid h-8 w-8 shrink-0 place-items-center rounded-full"
                      style={{ background: "rgba(26,115,232,0.18)", color: "#8AB4F8" }}
                    >
                      <f.icon className="h-4 w-4" />
                    </span>
                    <span className="text-xs leading-snug text-white/85">{f.t}</span>
                  </div>
                ))}
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-6">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-md px-7 py-4 text-sm font-semibold text-white shadow-md transition hover:brightness-110"
                  style={{ background: BLUE }}
                >
                  <Calendar className="h-4 w-4" />
                  Book 360° Tour Photography Now
                </a>
                <button className="inline-flex items-center gap-3 text-sm text-white/90 transition hover:text-white">
                  <span className="grid h-9 w-9 place-items-center rounded-full border border-white/40">
                    <Play className="h-3.5 w-3.5 fill-white" />
                  </span>
                  See How It Works <span className="text-white/60">(1:00)</span>
                </button>
              </div>
            </div>

            {/* Right – 360 viewer card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="hidden items-center justify-center lg:flex"
            >
              <div className="w-full max-w-md overflow-hidden rounded-xl border border-white/20 bg-white/10 backdrop-blur-md">
                <div className="relative aspect-[4/3]">
                  <img src={TOUR_PREVIEW_IMG} alt="Modern Café tour" className="h-full w-full object-cover" />
                  <div className="absolute left-3 top-3 rounded-md bg-white/95 px-3 py-2 text-slate-900 shadow">
                    <div className="text-sm font-semibold">Modern Café</div>
                    <div className="flex items-center gap-1 text-[11px] text-slate-500">
                      <MapPin className="h-3 w-3" /> View on Google
                    </div>
                  </div>
                  <div className="absolute right-3 top-3 flex gap-1.5">
                    {[Share2, Maximize2].map((Icon, i) => (
                      <button key={i} className="grid h-7 w-7 place-items-center rounded-md bg-white/95 text-slate-700 shadow hover:text-[--blue]" style={{ ["--blue" as never]: BLUE }}>
                        <Icon className="h-3.5 w-3.5" />
                      </button>
                    ))}
                  </div>
                  <div className="absolute right-3 top-1/2 flex -translate-y-1/2 flex-col gap-1.5">
                    {[Plus, Minus].map((Icon, i) => (
                      <button key={i} className="grid h-7 w-7 place-items-center rounded-md bg-white/95 text-slate-700 shadow">
                        <Icon className="h-3.5 w-3.5" />
                      </button>
                    ))}
                  </div>
                  <div className="absolute inset-0 grid place-items-center">
                    <div className="grid h-20 w-20 place-items-center rounded-full border-2 border-white bg-black/30 text-white backdrop-blur">
                      <div className="text-base font-bold">360°</div>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-5 gap-1.5 bg-white/5 p-2">
                  {THUMBS.map((src, i) => (
                    <div key={i} className="aspect-video overflow-hidden rounded">
                      <img src={src} alt="" className="h-full w-full object-cover" />
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="bg-white px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-7xl text-center">
          <div className="text-xs font-semibold uppercase tracking-[0.25em]" style={{ color: BLUE }}>
            Our Services
          </div>
          <h2 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 lg:text-5xl">
            360° Solutions for Every Business
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-500">
            We help businesses of all sizes create stunning virtual experiences that drive engagement and growth.
          </p>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {SERVICES.map((s) => (
              <motion.div
                key={s.title}
                whileHover={{ y: -4 }}
                className="rounded-2xl border border-slate-200 bg-white p-6 text-left shadow-[0_4px_20px_-12px_rgba(15,23,42,0.15)] transition hover:shadow-[0_10px_30px_-12px_rgba(15,23,42,0.2)]"
              >
                <div
                  className="grid h-12 w-12 place-items-center rounded-xl"
                  style={{ background: `${s.color}1A`, color: s.color }}
                >
                  <s.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-base font-semibold text-slate-900">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY 360 */}
      <section id="benefits" className="px-6 pb-24 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-10 rounded-3xl bg-slate-50 p-8 lg:grid-cols-2 lg:items-center lg:p-14">
          <div className="relative overflow-hidden rounded-2xl">
            <div className="relative aspect-[4/3]">
              <img
                src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=1200&q=80"
                alt="Interior preview"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 grid place-items-center">
                <button
                  className="grid h-16 w-16 place-items-center rounded-full text-white shadow-lg transition hover:scale-105"
                  style={{ background: BLUE }}
                >
                  <Play className="h-5 w-5 fill-white" />
                </button>
              </div>
            </div>
          </div>

          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.25em]" style={{ color: BLUE }}>
              Why 360° Tours?
            </div>
            <h2 className="mt-3 text-4xl font-bold leading-tight tracking-tight text-slate-900 lg:text-5xl">
              Turn Views into <br />
              Real Customers
            </h2>
            <p className="mt-4 max-w-xl text-slate-500">
              360° virtual tours give your customers the power to explore your business from anywhere, anytime.
              It builds trust, improves engagement, and helps you stand out in local search.
            </p>
            <ul className="mt-7 space-y-3">
              {CHECKLIST.map((c) => (
                <li key={c} className="flex items-start gap-3 text-slate-700">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" style={{ color: BLUE }} />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* OUR WORK */}
      <section id="our-work" className="px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-7xl text-center">
          <div className="text-xs font-semibold uppercase tracking-[0.25em]" style={{ color: BLUE }}>
            Our Work
          </div>
          <h2 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 lg:text-5xl">
            See Our 360° Tours in Action
          </h2>
          <p className="mt-4 text-slate-500">Explore some of the businesses we've helped grow.</p>

          <div className="relative mt-12">
            <button className="absolute -left-2 top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-slate-200 bg-white text-slate-600 shadow hover:text-slate-900">
              <ChevronLeft className="h-4 w-4" />
            </button>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
              {WORK.map((w) => (
                <motion.div
                  key={w.title}
                  whileHover={{ y: -4 }}
                  className="group relative overflow-hidden rounded-xl"
                >
                  <div className="relative aspect-[4/5]">
                    <img src={w.img} alt={w.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between text-left">
                      <div>
                        <div className="text-sm font-semibold text-white">{w.title}</div>
                        <div className="text-[11px] text-white/70">View Tour</div>
                      </div>
                      <button
                        className="grid h-7 w-7 place-items-center rounded-full text-white"
                        style={{ background: BLUE }}
                      >
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
            <button className="absolute -right-2 top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-slate-200 bg-white text-slate-600 shadow hover:text-slate-900">
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section id="process" className="px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-7xl text-center">
          <div className="text-xs font-semibold uppercase tracking-[0.25em]" style={{ color: BLUE }}>
            Our Process
          </div>
          <h2 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 lg:text-5xl">
            Simple. Smooth. Professional.
          </h2>

          <div className="relative mt-16 grid gap-10 md:grid-cols-4">
            <div className="pointer-events-none absolute left-12 right-12 top-8 hidden border-t border-dashed border-slate-300 md:block" />
            {PROCESS.map((p, i) => (
              <div key={p.title} className="relative flex flex-col items-center text-center">
                <div
                  className="relative grid h-16 w-16 place-items-center rounded-full bg-white"
                  style={{ boxShadow: `0 0 0 2px ${BLUE}33`, color: BLUE }}
                >
                  <p.icon className="h-6 w-6" />
                </div>
                <div className="mt-5 text-base font-semibold text-slate-900">
                  {i + 1}. {p.title}
                </div>
                <p className="mt-2 max-w-[200px] text-sm text-slate-500">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="contact" className="px-6 pb-20 lg:px-10">
        <div
          className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 rounded-2xl px-8 py-7 text-white shadow-lg lg:px-12"
          style={{ background: `linear-gradient(90deg, ${BLUE} 0%, ${BLUE_DARK} 100%)` }}
        >
          <div className="flex items-center gap-5">
            <div className="grid h-12 w-12 place-items-center rounded-full bg-white" style={{ color: BLUE }}>
              <Calendar className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-xl font-bold lg:text-2xl">Ready to Showcase Your Business?</h3>
              <p className="text-sm text-white/85">
                Book your 360° virtual tour today and take your business to the next level.
              </p>
            </div>
          </div>
          <a
            href="mailto:hello@fxmedia.co"
            className="inline-flex items-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-semibold shadow hover:brightness-105"
            style={{ color: BLUE }}
          >
            <Calendar className="h-4 w-4" />
            Book 360° Tour Photography Now
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="px-6 pb-10 pt-6 lg:px-10" style={{ background: "#0B1A33", color: "white" }}>
        <div className="mx-auto grid max-w-7xl gap-10 py-12 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full border-2 text-xs font-bold" style={{ borderColor: BLUE }}>
                360
              </span>
              <div className="leading-tight">
                <div className="text-sm font-semibold">Virtual Tours</div>
                <div className="text-[10px] text-white/60">See More. Be More.</div>
              </div>
            </div>
            <p className="mt-5 max-w-xs text-sm text-white/65">
              Helping businesses stand out on Google with immersive 360° virtual experiences.
            </p>
            <div className="mt-5 flex gap-3 text-white/80">
              {[Facebook, Instagram, GoogleG, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="grid h-8 w-8 place-items-center rounded-full bg-white/10 hover:bg-white/20">
                  <Icon className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-sm font-semibold">Quick Links</h4>
            <ul className="mt-4 space-y-2 text-sm text-white/70">
              {["Home", "Services", "Our Work", "Process", "FAQ", "Contact"].map((l) => (
                <li key={l}><a href="#" className="hover:text-white">{l}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold">Services</h4>
            <ul className="mt-4 space-y-2 text-sm text-white/70">
              {["Google 360 Virtual Tours", "Interior 360 Photography", "Commercial Spaces", "Google Street View", "360° Photo Editing"].map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold">Contact Us</h4>
            <ul className="mt-4 space-y-3 text-sm text-white/70">
              <li className="flex items-center gap-2"><Phone className="h-4 w-4" /> +1 (123) 456-7890</li>
              <li className="flex items-center gap-2"><Mail className="h-4 w-4" /> hello@360virtualtours.com</li>
              <li className="flex items-center gap-2"><MapPin className="h-4 w-4" /> 123 Business Ave, City, State 12345</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 pt-6 text-center text-xs text-white/50">
          © 2026 360 Virtual Tours. All rights reserved.
        </div>
      </footer>
    </main>
  );
}

function GoogleG({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
    </svg>
  );
}
