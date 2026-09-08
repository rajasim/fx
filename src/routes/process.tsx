import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter, PageHeader, PageShell } from "@/components/site-footer";
import { useDocumentHead } from "@/hooks/use-document-head";

const steps = [
  {
    t: "Discover",
    d: "Workshops, audience interviews, and competitive teardown to align on goals, audience, and the story worth telling.",
    bullets: ["Kickoff workshop", "Audience & brand audit", "KPIs and success metrics"],
    days: "Week 1",
  },
  {
    t: "Plan",
    d: "Strategy, scripts, storyboards, and timelines. You see the whole journey before a single frame is rendered.",
    bullets: ["Creative direction", "Scripts & storyboards", "Production timeline"],
    days: "Week 1–2",
  },
  {
    t: "Create",
    d: "Design, production, animation, and iteration with you in the loop at every review milestone.",
    bullets: ["Design & shoot", "Animation & build", "Two review cycles"],
    days: "Week 3–6",
  },
  {
    t: "Deliver",
    d: "Final masters, cutdowns, source files, and everything you need for launch — plus a 30-day post-launch support window.",
    bullets: ["Master + cutdowns", "Source files", "Launch support"],
    days: "Week 7",
  },
];

export default function ProcessPage() {
  useDocumentHead([
    { title: "Process — FX Media" },
    {
      name: "description",
      content:
        "How we work: a four-phase creative process from discovery to delivery, designed for speed and craft.",
    },
    { property: "og:title", content: "Process — FX Media" },
    {
      property: "og:description",
      content: "From idea to delivery — a transparent four-phase studio process.",
    },
  ]);

  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const lineH = useTransform(scrollYProgress, [0.05, 0.85], ["0%", "100%"]);

  return (
    <PageShell>
      <SiteNav />
      <PageHeader
        eyebrow="Our Process"
        title="From idea"
        highlight="to delivery."
        description="A transparent four-phase process designed to keep momentum high and surprises low."
      />

      <section ref={ref} className="mx-auto max-w-5xl px-6 pb-32 lg:px-10">
        <div className="relative">
          <div className="absolute left-8 top-0 hidden h-full w-px bg-white/10 md:block" />
          <motion.div
            style={{ height: lineH }}
            className="absolute left-8 top-0 hidden w-px bg-gradient-to-b from-[#ff5d00] to-[#ff7a2b] md:block"
          />
          <div className="space-y-14">
            {steps.map((s, i) => (
              <motion.div
                key={s.t}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="relative flex items-start gap-6 md:gap-10"
              >
                <div className="relative z-10 grid h-16 w-16 shrink-0 place-items-center rounded-2xl border border-white/10 bg-[#111111] text-lg font-bold text-gradient">
                  0{i + 1}
                </div>
                <div className="flex-1 rounded-2xl border border-white/10 bg-[#111111]/60 p-7 backdrop-blur-xl">
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <h3 className="text-2xl font-semibold">{s.t}</h3>
                    <span className="text-xs uppercase tracking-[0.25em] text-[#ff5d00]">
                      {s.days}
                    </span>
                  </div>
                  <p className="mt-3 text-white/65">{s.d}</p>
                  <ul className="mt-5 grid gap-2 text-sm text-white/55 sm:grid-cols-3">
                    {s.bullets.map((b) => (
                      <li key={b} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#ff5d00]" /> {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-24 text-center">
          <p className="text-white/55">Average engagement: 6–8 weeks.</p>
          <Link
            to="/contact"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-black transition hover:bg-[#ff5d00]"
          >
            Start the Conversation <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <SiteFooter />
    </PageShell>
  );
}
