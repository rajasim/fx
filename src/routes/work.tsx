import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter, PageHeader, PageShell } from "@/components/site-footer";
import { useDocumentHead } from "@/hooks/use-document-head";
import work1 from "@/assets/work-1.jpg";
import work2 from "@/assets/work-2.jpg";
import work3 from "@/assets/work-3.jpg";
import work4 from "@/assets/work-4.jpg";

const projects = [
  { img: work2, t: "Nova Brand Film", c: "Video Production", y: "2025", d: "A cinematic launch film that doubled launch-day engagement for Nova Labs." },
  { img: work1, t: "Pulse Identity System", c: "Motion Graphics", y: "2025", d: "Animated brand system and broadcast toolkit for a music-tech startup." },
  { img: work3, t: "Tilly Animated Series", c: "2D Animation", y: "2024", d: "Six-episode character animation arc for a kids' streaming platform." },
  { img: work4, t: "Orbit Marketing Site", c: "Web Design", y: "2024", d: "Conversion-led marketing site that lifted demo bookings 3.4×." },
  { img: work1, t: "Helix Product Reveal", c: "3D Render", y: "2024", d: "Photoreal CGI reveal for a flagship hardware launch." },
  { img: work2, t: "Vertex Reels Pack", c: "Social", y: "2025", d: "Twelve scroll-stopping shorts engineered for the algorithm." },
];

export default function WorkPage() {
  useDocumentHead([
    { title: "Selected Work — FX Media" },
    {
      name: "description",
      content:
        "Selected projects from FX Media: brand films, motion design, 3D animation, and conversion-focused web experiences.",
    },
    { property: "og:title", content: "Selected Work — FX Media" },
    {
      property: "og:description",
      content: "Cinematic case studies from a premium creative studio.",
    },
  ]);

  return (
    <PageShell>
      <SiteNav />
      <PageHeader
        eyebrow="Selected Work"
        title="Stories the world"
        highlight="remembers."
        description="A curated slice of recent collaborations across film, motion, 3D, and digital."
      />

      <section className="mx-auto max-w-7xl px-6 pb-32 lg:px-10">
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((w, i) => (
            <motion.a
              key={w.t + i}
              href="#"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: (i % 2) * 0.1 }}
              className="group relative block overflow-hidden rounded-3xl border border-white/10 bg-[#111111]"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={w.img}
                  alt={w.t}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-95" />
                <div className="absolute right-5 top-5 grid h-12 w-12 place-items-center rounded-full bg-white/10 opacity-0 backdrop-blur-md transition-all duration-500 group-hover:opacity-100">
                  <Play className="h-5 w-5 fill-white" />
                </div>
              </div>
              <div className="absolute inset-x-0 bottom-0 p-7">
                <div className="flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-[#ff5d00]">
                  <span>{w.c}</span>
                  <span className="h-px w-6 bg-[#ff5d00]/60" />
                  <span className="text-white/45">{w.y}</span>
                </div>
                <h3 className="mt-2 text-2xl font-semibold">{w.t}</h3>
                <p className="mt-2 max-h-0 overflow-hidden text-sm text-white/65 opacity-0 transition-all duration-500 group-hover:max-h-24 group-hover:opacity-100">
                  {w.d}
                </p>
              </div>
            </motion.a>
          ))}
        </div>

        <div className="mt-20 flex flex-col items-center gap-4 text-center">
          <p className="text-white/55">Have a project in mind?</p>
          <Link
            to="/contact"
            className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-black transition hover:bg-[#ff5d00]"
          >
            Start a Project
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>

      <SiteFooter />
    </PageShell>
  );
}
