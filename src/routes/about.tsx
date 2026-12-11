import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Award, Sparkles, Zap, Layers } from "lucide-react";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter, PageHeader, PageShell } from "@/components/site-footer";
import { useDocumentHead } from "@/hooks/use-document-head";
import aboutFrame from "@/assets/about-frame.jpg";

const values = [
  { icon: Award, t: "Craft First", d: "Every frame and pixel is a chance to be remembered." },
  { icon: Sparkles, t: "Editorial Taste", d: "Restraint is the loudest design choice in the room." },
  { icon: Zap, t: "Fast & Decisive", d: "Tight timelines without compromising the work." },
  { icon: Layers, t: "End-to-End", d: "Strategy, design, production, launch — all in-house." },
];

const stats = [
  { n: "13+", l: "Years in business" },
  { n: "500+", l: "Projects shipped" },
  { n: "300+", l: "Brand partners" },
  { n: "27", l: "Industry awards" },
];

export default function AboutPage() {
  useDocumentHead([
    { title: "About — FX Media" },
    {
      name: "description",
      content:
        "FX Media is a multidisciplinary creative studio. 13+ years, 500+ projects, 300+ partners — one obsession with craft.",
    },
    { property: "og:title", content: "About — FX Media" },
    {
      property: "og:description",
      content: "Meet the studio behind cinematic stories for ambitious brands.",
    },
    { property: "og:image", content: aboutFrame },
  ]);

  return (
    <PageShell>
      <SiteNav />
      <PageHeader
        eyebrow="About FX Media"
        title="A studio for brands"
        highlight="that refuse to blend in."
        description="We're a multidisciplinary team of directors, designers, animators, and engineers — building productivity work since 2012."
      />

      <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-10">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-[#ff5d00]/30 to-[#ff7a2b]/30 blur-2xl" />
            <div className="relative overflow-hidden rounded-3xl border border-white/10">
              <img
                src={aboutFrame}
                alt="FX Media studio"
                loading="lazy"
                className="aspect-square w-full object-cover"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            <h2 className="text-3xl font-bold leading-tight lg:text-4xl">
              We turn bold ideas into <span className="text-gradient">unforgettable visuals.</span>
            </h2>
            <p className="mt-6 text-white/65">
              Creative Content. Smarter Learning. Powerful Experiences. FX MEDIA is a creative powerhouse specializing in e-learning content creation, motion graphics, animation, and digital media solutions. Based in Pune, India, we work with organizations across industries and geographies to transform complex ideas into engaging, visually compelling, and impactful learning experiences. Our core strength lies in creating high-quality e-learning content that combines instructional thinking, creative storytelling, animation, visual design, and emerging AI technologies. From interactive learning modules and animated explainers to corporate training videos, simulations, and digital learning assets, we help businesses make learning simpler, more engaging, and more effective.
            </p>
            <p className="mt-4 text-white/55">
Beyond e-learning, our creative expertise extends to motion graphics, 2D & 3D animation, explainer videos, corporate films, social media creatives, product launch videos, presentations, and digital marketing content. With a team of skilled designers, animators, video professionals, instructional content creators, and creative specialists, we develop solutions tailored to the unique communication and learning objectives of every client. We have experience working across diverse industries, including manufacturing, FMCG, pharmaceuticals, agriculture, banking, insurance, technology, and corporate learning. What We Bring to Every Project Learning + Creativity + Technology We believe great content should not just look good—it should communicate clearly, engage audiences, and deliver results. By combining creative expertise with modern production techniques and AI-powered workflows, FX MEDIA delivers content that is both visually powerful and purpose-driven. From complex concepts to compelling content, we make ideas easier to understand, easier to remember, and harder to ignore.            </p>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-10">
        <div className="grid grid-cols-2 gap-6 rounded-3xl border border-white/10 bg-[#111111]/60 p-10 backdrop-blur-xl md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.l} className="text-center">
              <div className="text-4xl font-bold tracking-tight text-gradient lg:text-5xl">
                {s.n}
              </div>
              <div className="mt-2 text-xs uppercase tracking-[0.2em] text-white/50">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-32 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <div className="text-xs uppercase tracking-[0.3em] text-[#ff5d00]">What we value</div>
          <h2 className="mt-4 text-3xl font-bold lg:text-5xl">
            The principles behind <span className="text-gradient">every frame.</span>
          </h2>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <motion.div
              key={v.t}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="rounded-2xl border border-white/10 bg-[#111111]/60 p-7 backdrop-blur-xl transition hover:border-[#ff5d00]/40"
            >
              <div className="mb-6 grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-[#ff5d00]/20 to-[#ff7a2b]/20 text-[#ff5d00]">
                <v.icon className="h-7 w-7" />
              </div>
              <h3 className="text-lg font-semibold">{v.t}</h3>
              <p className="mt-2 text-sm text-white/55">{v.d}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <Link
            to="/work"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-semibold transition hover:border-[#ff5d00] hover:text-[#ff5d00]"
          >
            See Our Work <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <SiteFooter />
    </PageShell>
  );
}
