import { Link } from "react-router-dom";
import { Heart, Instagram, Linkedin, Mail, MapPin, Phone, Twitter, Youtube } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#0d0101]">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-5 lg:px-10">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-2 text-lg font-semibold">
            <span className="grid h-8 w-8 place-items-center rounded-md bg-gradient-to-br from-[#ff5d00] to-[#ff7a2b] font-bold text-black">
              FX
            </span>
            <span>Media</span>
          </div>
          <p className="mt-5 max-w-sm text-sm text-white/55">
            A premium creative studio crafting cinematic stories, motion, and digital experiences
            since 2012.
          </p>
          <form className="mt-8 flex max-w-sm gap-2" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              required
              placeholder="your@email.com"
              className="flex-1 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm text-white placeholder:text-white/40 focus:border-[#ff5d00] focus:outline-none"
            />
            <button className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-black transition hover:bg-[#ff5d00]">
              Join
            </button>
          </form>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.25em] text-white/40">Explore</h4>
          <ul className="mt-5 space-y-3 text-sm">
            {[
              { to: "/work", label: "Work" },
              { to: "/about", label: "About" },
              { to: "/process", label: "Process" },
              { to: "/services", label: "Services" },
              { to: "/virtual-tours", label: "360° Tours" },
              { to: "/contact", label: "Contact" },
            ].map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-white/70 transition hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.25em] text-white/40">Services</h4>
          <ul className="mt-5 space-y-3 text-sm">
            {["Video", "Motion", "Animation", "Web Design", "Marketing"].map((l) => (
              <li key={l}>
                <Link to="/services" className="text-white/70 transition hover:text-white">
                  {l}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.25em] text-white/40">Contact</h4>
          <ul className="mt-5 space-y-3 text-sm text-white/70">
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-[#ff5d00]" /> hello@fxmedia.co
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-[#ff5d00]" /> +1 (415) 555-0142
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-[#ff5d00]" /> San Francisco, CA
            </li>
          </ul>
          <div className="mt-6 flex gap-3">
            {[Instagram, Linkedin, Twitter, Youtube].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-white/60 transition hover:border-[#ff5d00] hover:text-[#ff5d00]"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-white/5">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-6 text-xs text-white/40 md:flex-row lg:px-10">
          <div>© 2026 FX Media. All rights reserved.</div>
          <div className="flex items-center gap-2">
            Crafted with <Heart className="h-3 w-3 fill-[#ff5d00] text-[#ff5d00]" /> in California
          </div>
        </div>
      </div>
    </footer>
  );
}

export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#0d0101] text-white">
      {children}
    </main>
  );
}

export function PageHeader({
  eyebrow,
  title,
  highlight,
  description,
}: {
  eyebrow: string;
  title: string;
  highlight?: string;
  description?: string;
}) {
  return (
    <section className="relative overflow-hidden pt-40 pb-20">
      <div className="absolute inset-0 grid-bg opacity-25" />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 50% at 50% 0%, rgba(255,93,0,0.22) 0%, transparent 70%)",
        }}
      />
      <div className="relative mx-auto max-w-5xl px-6 text-center lg:px-10">
        <div className="text-xs uppercase tracking-[0.3em] text-[#ff5d00]">{eyebrow}</div>
        <h1 className="mt-5 text-5xl font-bold leading-[1.05] tracking-tight lg:text-7xl">
          {title}
          {highlight ? (
            <>
              {" "}
              <span className="text-gradient">{highlight}</span>
            </>
          ) : null}
        </h1>
        {description ? (
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/60 lg:text-lg">
            {description}
          </p>
        ) : null}
      </div>
    </section>
  );
}
