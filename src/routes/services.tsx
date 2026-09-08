import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Palette,
  Globe,
  Sparkles,
  Film,
  Clapperboard,
  GraduationCap,
  Megaphone,
} from "lucide-react";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter, PageHeader, PageShell } from "@/components/site-footer";
import { useDocumentHead } from "@/hooks/use-document-head";

const services = [
  { icon: Clapperboard, t: "Video Production", d: "Full-service production from concept and script through final delivery.", deliverables: ["Brand films", "Commercials", "Documentary"] },
  { icon: Sparkles, t: "Motion Graphics", d: "Kinetic typography, broadcast packages, and explainers that earn attention.", deliverables: ["Explainers", "Broadcast", "UI motion"] },
  { icon: Film, t: "2D & 3D Animation", d: "Character animation and photoreal CGI with cinematic direction.", deliverables: ["Character anim", "CGI reveals", "Product viz"] },
  { icon: Globe, t: "Web Design & Build", d: "Conversion-driven sites engineered for performance and beauty.", deliverables: ["Marketing sites", "Product UX", "Microsites"] },
  { icon: Palette, t: "Brand & Identity", d: "Identity systems and brand collateral with editorial precision.", deliverables: ["Logos", "Guidelines", "Collateral"] },
  { icon: GraduationCap, t: "E-Learning", d: "Educational content and courseware that keeps learners hooked.", deliverables: ["Courses", "Onboarding", "Interactive"] },
  { icon: Megaphone, t: "Digital Marketing", d: "Performance creative and campaigns that move the needle.", deliverables: ["Paid social", "Launches", "Strategy"] },
];

export default function ServicesPage() {
  useDocumentHead([
    { title: "Services — FX Media" },
    {
      name: "description",
      content:
        "Seven creative disciplines under one studio: video, motion, animation, web design, e-learning, marketing, and identity.",
    },
    { property: "og:title", content: "Services — FX Media" },
    {
      property: "og:description",
      content: "End-to-end creative services from concept to launch.",
    },
  ]);

  return (
    <PageShell>
      <SiteNav />
      <PageHeader
        eyebrow="What we do"
        title="Seven disciplines."
        highlight="One obsessive standard."
        description="Every engagement is built to perform and crafted to be admired. Pick a service or bundle them — we ship it all in-house."
      />

      <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-10">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <motion.div
              key={s.t}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              whileHover={{ y: -6 }}
              className="group relative rounded-2xl p-px"
            >
              <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-[#ff5d00]/0 via-[#ff7a2b]/0 to-[#ff5d00]/0 opacity-0 transition-opacity duration-500 group-hover:from-[#ff5d00]/60 group-hover:via-[#ff7a2b]/40 group-hover:to-[#ff5d00]/60 group-hover:opacity-100" />
              <div className="relative h-full rounded-2xl border border-white/10 bg-[#111111]/80 p-7 backdrop-blur-xl">
                <div className="mb-6 grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-[#ff5d00]/20 to-[#ff7a2b]/20 text-[#ff5d00] transition-transform duration-500 group-hover:scale-110 group-hover:text-white">
                  <s.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold">{s.t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/55">{s.d}</p>
                <ul className="mt-5 space-y-1.5 text-xs text-white/45">
                  {s.deliverables.map((d) => (
                    <li key={d} className="flex items-center gap-2">
                      <span className="h-1 w-1 rounded-full bg-[#ff5d00]" /> {d}
                    </li>
                  ))}
                </ul>
                <ArrowRight className="mt-6 h-4 w-4 text-white/30 transition-all group-hover:translate-x-1 group-hover:text-[#ff5d00]" />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-32 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#111111] p-10 text-center lg:p-16"
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_0%,rgba(255,93,0,0.25),transparent_70%)]" />
          <div className="relative">
            <h2 className="text-3xl font-bold lg:text-5xl">
              Not sure which service you need?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-white/60">
              Tell us the goal — we'll architect the right mix and timeline.
            </p>
            <Link
              to="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-black transition hover:bg-[#ff5d00]"
            >
              Book a Discovery Call <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </motion.div>
      </section>

      <SiteFooter />
    </PageShell>
  );
}
