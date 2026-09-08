import React, { useEffect, useRef, useState } from "react";
import one from "../logo/one.jpeg";
import two from "../logo/two.jpeg";
import three from "../logo/three.jpeg";
import four from "../logo/four.jpeg";
import five from "../logo/five.jpeg";
import six from "../logo/six.jpeg";
import seven from "../logo/seven.jpeg";
import eight from "../logo/eight.jpeg";
import nine from "../logo/nine.jpeg";
import ten from "../logo/ten.jpeg";
import eleven from "../logo/eleven.jpeg";
import twel from "../logo/twel.jpeg"; // Note: matches your spelling 'twel.jpeg'
import thirteen from "../logo/thirteen.jpeg";
import fourteen from "../logo/fourteen.jpeg";
import fifteen from "../logo/fifteen.jpeg";
import sixteen from "../logo/sixteen.jpeg";
import seventeen from "../logo/seventeen.jpeg";
import eighteen from "../logo/eighteen.jpeg";
import whey91 from "../logo/whey91.jpeg"
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useScroll,
  AnimatePresence,
} from "framer-motion";
import {
  ArrowUpRight,
  Play,
  Film,
  Sparkles,
  Palette,
  Globe,
  Video,
  GraduationCap,
  Megaphone,
  Eye,
  Target,
  Clapperboard,
  Box,
  Camera,
  X,
} from "lucide-react";

// Assuming these are standard React components in your Vite project
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";

// Assets
import work1 from "@/assets/work-1.jpg";
import work2 from "@/assets/work-2.jpg";
import work3 from "@/assets/work-3.jpg";
import work4 from "@/assets/work-4.jpg";
import aboutFrame from "@/assets/about-frame.jpg";
import testimonialPhoto from "@/assets/testimonial.jpg";

/* ============================================================
   Reusable: Word-mask reveal
   ============================================================ */
function RevealHeadline({
  text,
  className = "",
  delay = 0,
}: {
  text: string;
  className?: string;
  delay?: number;
}) {
  const words = text.split(" ");
  return (
    <h1 className={className}>
      {words.map((w, i) => (
        <span
          key={`${w}-${i}`}
          className="mr-[0.22em] inline-block overflow-hidden align-bottom"
          style={{ paddingBottom: "0.08em" }}
        >
          <motion.span
            className="inline-block"
            initial={{ y: "110%" }}
            animate={{ y: "0%" }}
            transition={{
              duration: 1,
              ease: [0.22, 1, 0.36, 1],
              delay: delay + i * 0.09,
            }}
          >
            {w}
          </motion.span>
        </span>
      ))}
    </h1>
  );
}

/* ============================================================
   Reusable: Scroll fade-and-rise wrapper
   ============================================================ */
function Rise({
  children,
  delay = 0,
  className = "",
  y = 40,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ============================================================
   MAGNETIC BUTTON (Used in Footer CTA)
   ============================================================ */
function MagneticButton({
  children,
  to,
  primary = false,
}: {
  children: React.ReactNode;
  to: string;
  primary?: boolean;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 180, damping: 15, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 180, damping: 15, mass: 0.4 });

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const relX = e.clientX - (r.left + r.width / 2);
    const relY = e.clientY - (r.top + r.height / 2);
    x.set(relX * 0.35);
    y.set(relY * 0.5);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      ref={ref}
      href={to}
      onMouseMove={onMove}
      onMouseLeave={reset}
      style={{ x: sx, y: sy }}
      className={
        "group relative inline-flex items-center gap-3 rounded-full px-8 py-4 text-sm font-medium tracking-wide transition-colors " +
        (primary
          ? "bg-[#ff5d00] text-[#0d0101] hover:bg-[#ff7a2b]"
          : "border border-[#fffafa]/20 text-[#fffafa] hover:border-[#ff5d00] hover:text-[#ff5d00]")
      }
    >
      <span className="relative z-10">{children}</span>
      <motion.span
        className="relative z-10 grid h-8 w-8 place-items-center rounded-full bg-[#0d0101]/10 group-hover:bg-[#0d0101]/20"
        whileHover={{ rotate: 45 }}
      >
        <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} />
      </motion.span>
      {primary && (
        <span
          className="pointer-events-none absolute inset-0 rounded-full"
          style={{ boxShadow: "0 20px 60px -20px rgba(255,93,0,0.7)" }}
        />
      )}
    </motion.a>
  );
}

/* ============================================================
   NEW HERO SECTION — Using your specific HTML & CSS structure
   ============================================================ */
function Hero() {
  const tiltRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Dynamically import vanilla-tilt to avoid SSR or Type issues
    import("vanilla-tilt").then((mod) => {
      const VanillaTilt = mod.default || mod;
      if (tiltRef.current) {
        VanillaTilt.init(tiltRef.current, {
          scale: 1.1,
          "full-page-listening": true,
        });
      }
    });

    return () => {
      // Cleanup vanilla-tilt instance on unmount
      if (tiltRef.current && (tiltRef.current as any).vanillaTilt) {
        (tiltRef.current as any).vanillaTilt.destroy();
      }
    };
  }, []);

  return (
    <section className="relative flex min-h-screen w-full items-center justify-center bg-black overflow-hidden">
      {/* Injected CSS for the custom Hero */}
      <style>{`
        img#icon-animate { left: 30px; top: 300px; width: 30px; }
        img#icon-video2 { width: 50px; left: -350px; }  
        img#icon-video { width: 40px; left: 450px; }
        #online-learning { top: 320px; left: -250px; width: 40px; }
        #illustration3 { top: -70px; left: 350px; width: 35px; }
        #illustration2 { top: 270px; left: -350px; }
        #illustration4 { top: 220px; left: 450px; }
        #illustration { top: 220px; left: 450px; }
        #icon-animate1 { top: -130px; left: 327px; width: 50px; }
        
        .icons3d {
          position: absolute;
          width: 30px;
          opacity: 0.3; /* Adjusted from 30% for standard CSS validation */
        }
          
        #paintbrush-monitor3 { top: -109px; left: -150px; }
        #paintbrush-monitor2 { top: -179px; left: -100px; }
        #paintbrush-monitor { top: -79px; }
        #ruler-monitor { top: 120px; left: -220px; width: 50px; }

        .hero-section {
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .box-orange {
          position: relative;
          width: 290px;
          height: 250px;
          border-radius: 24px;
          transform-style: preserve-3d;
          background: linear-gradient(20deg, #ff4400, #ff9b00);
          display: flex;
        }

        .box-fx {
          display: flex;
          transform: translateZ(50px);
          margin: auto;
          background: url("https://static.wixstatic.com/media/698cf0_e833bce97a6c4408b4a28cba6ae0c492~mv2.png");
          background-position: center;
          background-repeat: no-repeat;
          background-size: 65%;
          width: 100%;
          height: 100%;
          transform-style: preserve-3d;
        }

        .box-media {
          transform: translateZ(100px);
          margin: auto;
          background: url("https://static.wixstatic.com/media/698cf0_67698c9fc6de4c1284dbe24196e8819e~mv2.png");
          background-position: 122px 197px;
          background-repeat: no-repeat;
          background-size: 40%;
          width: 100%;
          height: 100%;
        }

        @keyframes tilt-n-move-shaking {
          0% { transform: translate(0px, 1px) rotate(0deg); }
          25% { transform: translate(0px, -1px) rotate(0deg); }
          50% { transform: translate(0px, 1px) rotate(0deg); }
          75% { transform: translate(0px, -1px) rotate(0deg); }
          100% { transform: translate(0px, 1px) rotate(0deg); }
        }
      `}</style>

      <div className="hero-section">
        <div className="box-orange" id="fxmediabox" ref={tiltRef}>
          <img className="icons3d" id="paintbrush-monitor" src="https://static.wixstatic.com/media/698cf0_051d11dcfade433598ece6778b0f7ce1~mv2.png" alt="" />
          <img className="icons3d" id="paintbrush-monitor2" src="https://static.wixstatic.com/media/698cf0_8a165c0c1b2f4745b7f6ceb2d8ead330~mv2.png" alt="" />
          <img className="icons3d" id="illustration" src="https://static.wixstatic.com/media/698cf0_179dc1ea1c4d48c2b4ef6dc51d858874~mv2.png" alt="" />
          <img className="icons3d" id="online-learning" src="https://static.wixstatic.com/media/698cf0_310649d47dfa491e815659f351a78302~mv2.png" alt="" />
          <img className="icons3d" id="illustration2" src="https://static.wixstatic.com/media/698cf0_153e6eed5bfa4d4b9f8f9f2bcf72da7d~mv2.png" alt="" />
          <img className="icons3d" id="illustration3" src="https://static.wixstatic.com/media/698cf0_273033703c3349408db4eaa8144dc987~mv2.png" alt="" />
          <img className="icons3d" id="icon-animate" src="https://static.wixstatic.com/media/698cf0_cb847c6b372948d7a3188a6728ed5874~mv2.png" alt="" />

          <div className="box-fx">
            <div className="box-media">
              <img className="icons3d" id="paintbrush-monitor3" src="https://static.wixstatic.com/media/698cf0_1e2cb14ab95443faa101b442a38ea1e5~mv2.png" alt="" />
              <img className="icons3d" id="illustration4" src="https://static.wixstatic.com/media/698cf0_a8a4a77be3714a30b06fecabec34ea16~mv2.png" alt="" />
              <img className="icons3d" id="icon-video" src="https://static.wixstatic.com/media/698cf0_f2d3a8dff785425a832e0d5df21f2fde~mv2.png" alt="" />
              <img className="icons3d" id="ruler-monitor" src="https://static.wixstatic.com/media/698cf0_d0ff9c8c65b34c5e98a41a37c3abaa0a~mv2.png" alt="" />
              <img className="icons3d" id="icon-animate1" src="https://static.wixstatic.com/media/698cf0_aac4c3b0af0e41d297476b6138dd029f~mv2.png" alt="" />
              <img className="icons3d" id="icon-video2" src="https://static.wixstatic.com/media/698cf0_008f8f29cf0d4d7688c292c3f4db2300~mv2.png" alt="" />
            </div>
          </div>
        </div>
      </div>

      {/* Added Welcome Message at the bottom center */}
      <div className="absolute bottom-12 w-full text-center z-10 pointer-events-none">
        <h1 className="text-white text-3xl md:text-5xl font-bold uppercase tracking-widest">
          <span className="block text-sm md:text-lg text-gray-400 mb-2 tracking-[0.2em]">Welcome To</span>
          Our Company
        </h1>
      </div>
    </section>
  );
}

/* ============================================================
   VISION & MISSION
   ============================================================ */
function VisionMission() {
  const items = [
    {
      icon: Eye,
k: "Our Vision",
t: "To be a global leader in creative media services.",
d: "We aim to deliver visually stunning and impactful content that enhances brand presence and audience engagement."
    },
    {
      icon: Target,
      k: "Our Mission",
      t: "To provide high quality multimedia solutions that exceed client expectations.  To continuously innovate and adopt the latest industry trends.",
      d: "To build long-term partnerships with our clients through reliability and creativity.",
    },
  ];
  return (
    <section className="relative bg-[#0d0101] px-6 py-32 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <Rise>
          <div className="text-xs uppercase tracking-[0.35em] text-[#ff5d00]">
            Why we exist
          </div>
          <h2 className="mt-4 max-w-3xl text-5xl font-bold leading-[1] tracking-tight text-[#fffafa] md:text-7xl">
            Vision & <span className="text-[#fffafa]/40">Mission.</span>
          </h2>
        </Rise>

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2">
          {items.map((it, i) => {
            const Icon = it.icon;
            return (
              <motion.div
                key={it.k}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: i * 0.1 }}
                className="group relative overflow-hidden rounded-2xl border border-[#fffafa]/10 bg-[#141414] p-10 transition hover:border-[#ff5d00]/60"
              >
                <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#ff5d00]/10 blur-3xl transition group-hover:bg-[#ff5d00]/20" />
                <div className="grid h-12 w-12 place-items-center rounded-full border border-[#fffafa]/15 text-[#ff5d00]">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="mt-8 text-xs uppercase tracking-[0.3em] text-[#fffafa]/40">
                  {it.k}
                </div>
                <h3 className="mt-4 text-2xl font-semibold leading-snug text-[#fffafa] md:text-3xl">
                  {it.t}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-[#fffafa]/55">{it.d}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   PORTFOLIO
   ============================================================ */
type Reel = { title: string; src: string; poster: string };
type Collection = {
  name: string;
  tag: string;
  cover: string;
  reels: Reel[];
};

const collections: Collection[] = [
  {
    name: "Brand Films",
    tag: "Film / Direction",
    cover: work1,
    reels: [
      { title: "Nocturne — Brand Film", src: "https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4", poster: work1 },
      { title: "Solstice — Launch Film", src: "https://storage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4", poster: work3 },
      { title: "Meridian — Manifesto", src: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4", poster: aboutFrame },
    ],
  },
  {
    name: "Motion & Animation",
    tag: "Motion Graphics",
    cover: work2,
    reels: [
      { title: "Kinetic Bloom", src: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4", poster: work2 },
      { title: "Axiom Broadcast Package", src: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4", poster: work4 },
      { title: "Helios Explainer", src: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4", poster: work1 },
    ],
  },
  {
    name: "Commercials",
    tag: "Campaign / Ads",
    cover: work4,
    reels: [
      { title: "Vanta — 30s Spot", src: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4", poster: work4 },
      { title: "Orbit — Product Reveal", src: "https://storage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4", poster: work3 },
      { title: "Parallax — Social Cutdowns", src: "https://storage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4", poster: testimonialPhoto },
    ],
  },
];

function PortfolioModal({
  collection,
  onClose,
}: {
  collection: Collection;
  onClose: () => void;
}) {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", esc);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", esc);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const reel = collection.reels[active];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[120] flex items-center justify-center bg-[#0d0101]/95 p-4 backdrop-blur-xl"
      onClick={onClose}
    >
      <motion.div
        initial={{ y: 40, opacity: 0, scale: 0.98 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 20, opacity: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-2xl border border-[#fffafa]/10 bg-[#141414] p-6 md:p-8"
      >
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="absolute right-5 top-5 grid h-10 w-10 place-items-center rounded-full border border-[#fffafa]/15 text-[#fffafa] transition hover:border-[#ff5d00] hover:text-[#ff5d00]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="text-xs uppercase tracking-[0.3em] text-[#ff5d00]">
          {collection.tag}
        </div>
        <h3 className="mt-2 text-3xl font-bold text-[#fffafa]">{collection.name}</h3>

        <div className="mt-6 overflow-hidden rounded-xl border border-[#fffafa]/10 bg-black">
          <video
            key={reel.src}
            src={reel.src}
            poster={reel.poster}
            controls
            autoPlay
            playsInline
            className="aspect-video w-full"
          />
        </div>
        <div className="mt-3 text-sm text-[#fffafa]/70">{reel.title}</div>

        <div className="mt-8 text-xs uppercase tracking-[0.3em] text-[#fffafa]/40">
          More in this collection
        </div>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {collection.reels.map((r, i) => (
            <button
              key={r.title}
              type="button"
              onClick={() => setActive(i)}
              className={`group overflow-hidden rounded-xl border text-left transition ${
                i === active
                  ? "border-[#ff5d00]"
                  : "border-[#fffafa]/10 hover:border-[#ff5d00]/60"
              }`}
            >
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={r.poster}
                  alt={r.title}
                  className="h-full w-full object-cover opacity-70 transition group-hover:scale-105 group-hover:opacity-100"
                />
                <span className="absolute inset-0 grid place-items-center">
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-[#ff5d00] text-[#0d0101]">
                    <Play className="h-4 w-4 fill-current" />
                  </span>
                </span>
              </div>
              <div className="p-3 text-sm text-[#fffafa]/80">{r.title}</div>
            </button>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

function Portfolio() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="relative bg-[#0d0101] px-6 py-32 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 flex flex-wrap items-end justify-between gap-6">
          <Rise>
            <div className="text-xs uppercase tracking-[0.35em] text-[#ff5d00]">
              Selected Work / 2024 — 2026
            </div>
            <h2 className="mt-4 text-5xl font-bold leading-[1] tracking-tight text-[#fffafa] md:text-7xl">
              Port<span className="italic">folio</span>.
            </h2>
          </Rise>
          <Rise delay={0.15}>
            <a
              href="/work"
              className="inline-flex items-center gap-2 rounded-full border border-[#fffafa]/20 px-5 py-2.5 text-sm text-[#fffafa] transition hover:border-[#ff5d00] hover:text-[#ff5d00]"
            >
              All Projects <ArrowUpRight className="h-4 w-4" />
            </a>
          </Rise>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {collections.map((c, i) => (
            <motion.button
              key={c.name}
              type="button"
              onClick={() => setOpen(i)}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              className="group relative block overflow-hidden rounded-2xl border border-[#fffafa]/10 bg-[#141414] text-left"
              style={{ minHeight: 420 }}
            >
              <img
                src={c.cover}
                alt={c.name}
                className="absolute inset-0 h-full w-full object-cover grayscale brightness-[0.55] transition duration-[900ms] group-hover:scale-105 group-hover:grayscale-0 group-hover:brightness-100"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0d0101] via-[#0d0101]/40 to-transparent" />
              <div
                className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  boxShadow:
                    "inset 0 0 0 1.5px #ff5d00, 0 0 60px -8px rgba(255,93,0,0.55)",
                }}
              />
              <span className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#ff5d00] text-[#0d0101] opacity-0 shadow-[0_0_40px_-6px_rgba(255,93,0,0.8)] transition duration-500 group-hover:opacity-100">
                <Play className="h-6 w-6 fill-current" />
              </span>
              <div className="absolute inset-x-0 bottom-0 z-10 p-7">
                <div className="text-[10px] uppercase tracking-[0.3em] text-[#ff5d00]">
                  {c.tag}
                </div>
                <h3 className="mt-2 text-3xl font-semibold text-[#fffafa]">{c.name}</h3>
                <div className="mt-3 flex items-center gap-2 text-xs text-[#fffafa]/60">
                  <span>{c.reels.length} videos</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open !== null && (
          <PortfolioModal collection={collections[open]} onClose={() => setOpen(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}

/* ============================================================
   SERVICES — Marquee + reveal cards
   ============================================================ */
const services = 
  [
  {
    title: "Graphic Design & Branding",
    desc: "Logos, brochures, business cards, and marketing materials.",
    icon: Palette,
  },
  {
    title: "Web Design & Development",
    desc: "Responsive websites, UI/UX design, and interactive media.",
    icon: Globe,
  },
  {
    title: "2D & 3D Animation",
    desc: "Engaging animations for advertising, storytelling, and corporate use.",
    icon: Box, 
  },
  {
    title: "Video Editing & Compositing",
    desc: "High-end editing, VFX, and post-production services.",
    icon: Clapperboard, 
  },
  {
    title: "Motion Graphics",
    desc: "Creative animations for digital platforms.",
    icon: Sparkles,
  },
  {
    title: "Professional Video Shooting",
    desc: "Corporate films, product shoots, and promotional videos.",
    icon: Camera,
  },
  {
    title: "E-learning Development",
    desc: "Interactive content and educational modules.",
    icon: GraduationCap,
  },
  {
    title: "Social Media Advertising",
    desc: "Creative visuals and animations to boost engagement.",
    icon: Megaphone,
  }

]

function MarqueeRow({
  reverse = false,
  words,
}: {
  reverse?: boolean;
  words: string[];
}) {
  return (
    <div className="relative overflow-hidden">
      <motion.div
        className="flex whitespace-nowrap"
        animate={{ x: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      >
        {[...words, ...words].map((w, i) => (
          <span
            key={i}
            className="mx-8 text-[6rem] font-extrabold leading-none tracking-[-0.03em] text-[#fffafa]/[0.06] md:text-[9rem]"
          >
            {w}
            <span className="mx-6 inline-block text-[#ff5d00]/60">•</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}

function Services() {
  return (
    <section className="relative overflow-hidden bg-[#0d0101] py-32">
      <div className="pointer-events-none absolute inset-0 flex flex-col justify-between py-10">
        <MarqueeRow words={["CINEMA", "MOTION", "SOUND", "BRAND", "CODE"]} />
        <MarqueeRow reverse words={["CREATIVE", "RAW", "INNOVATIVE", "FX MEDIA"]} />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <Rise>
          <div className="text-xs uppercase tracking-[0.35em] text-[#ff5d00]">
            Our Critical FX
          </div>
          <h2 className="mt-4 max-w-3xl text-5xl font-bold leading-[1] tracking-tight text-[#fffafa] md:text-7xl">
            Our <span className="italic">Services</span>. <br />
            <span className="text-[#fffafa]/40">One cinematic standard.</span>
          </h2>
        </Rise>

        <div className="mt-20 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[#fffafa]/10 bg-[#fffafa]/10 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: i * 0.06 }}
                className="group relative overflow-hidden bg-[#0d0101] p-8 lg:p-10"
              >
                <motion.div
                  className="pointer-events-none absolute inset-0"
                  initial={{ y: "100%" }}
                  whileHover={{ y: "0%" }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  style={{ background: "linear-gradient(180deg, #ff5d00 0%, #ff7a2b 100%)" }}
                />
                <div className="relative z-10">
                  <div className="relative mb-10 flex items-center justify-between">
                    <span className="text-xs tracking-[0.3em] text-[#fffafa]/40 group-hover:text-[#0d0101]/70">
                      0{i + 1}
                    </span>
                    <div className="relative grid h-16 w-16 place-items-center">
                      <motion.span
                        aria-hidden
                        className="absolute inset-0 rounded-full"
                        style={{
                          background:
                            "radial-gradient(circle, rgba(255,93,0,0.55) 0%, transparent 70%)",
                        }}
                        animate={{ opacity: [0.4, 0.9, 0.4], scale: [0.9, 1.15, 0.9] }}
                        transition={{
                          duration: 3.5,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: i * 0.4,
                        }}
                      />
                      <motion.span
                        aria-hidden
                        className="absolute inset-0 rounded-full"
                        style={{
                          background:
                            "conic-gradient(from 0deg, transparent 0%, #ff5d00 18%, transparent 36%, transparent 64%, #ff7a2b 82%, transparent 100%)",
                          WebkitMask:
                            "radial-gradient(farthest-side, transparent calc(100% - 2px), #000 calc(100% - 2px))",
                          mask: "radial-gradient(farthest-side, transparent calc(100% - 2px), #000 calc(100% - 2px))",
                        }}
                        animate={{ rotate: 360 }}
                        transition={{
                          duration: 8,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                        whileHover={{ rotate: 360, scale: 1.1 }}
                      />
                      <motion.div
                        className="relative grid h-12 w-12 place-items-center rounded-full border border-[#fffafa]/15 bg-[#0d0101]/60 text-[#ff5d00] backdrop-blur-sm group-hover:border-[#0d0101]/30 group-hover:bg-[#0d0101] group-hover:text-[#ff5d00]"
                        animate={{ y: [0, -4, 0] }}
                        transition={{
                          duration: 4,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: i * 0.5,
                        }}
                      >
                        <Icon className="h-5 w-5" />
                      </motion.div>
                    </div>
                  </div>
                  <h3 className="mt-2 text-3xl font-semibold text-[#fffafa] group-hover:text-[#0d0101] md:text-4xl">
                    {s.title}
                  </h3>
                  <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#fffafa]/55 group-hover:text-[#0d0101]/70">
                    {s.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   NUMBERS strip
   ============================================================ */
function Numbers() {
  const stats = [
    { n: "13+", l: "Years crafting" },
    { n: "240", l: "Projects shipped" },
    { n: "48", l: "Awards won" },
    { n: "32", l: "Countries reached" },
  ];
  return (
    <section className="relative border-y border-[#fffafa]/10 bg-[#0d0101]">
      <div className="mx-auto grid max-w-7xl grid-cols-2 divide-[#fffafa]/10 px-6 py-14 md:grid-cols-4 md:divide-x lg:px-10">
        {stats.map((s, i) => (
          <Rise key={s.n} delay={i * 0.08} className="px-6 text-center">
            <div className="text-5xl font-extrabold tracking-tight text-[#fffafa] md:text-6xl">
              {s.n}
              <span className="text-[#ff5d00]">.</span>
            </div>
            <div className="mt-2 text-xs uppercase tracking-[0.3em] text-[#fffafa]/40">
              {s.l}
            </div>
          </Rise>
        ))}
      </div>
    </section>
  );
}

/* ============================================================
   CLIENTS — infinite logo marquee
   ============================================================ */


 // 2. Define the TypeScript type
type ClientLogo = {
  name: string;
  logo: string;
};

// 3. Create the array using the imported variables
const clientLogos: ClientLogo[] = [
  { name: "Client 1", logo: one },
  { name: "Client 2", logo: two },
  { name: "Client 3", logo: three },
  { name: "Client 4", logo: four },
  { name: "Client 5", logo: five },
  { name: "Client 6", logo: six },
  { name: "Client 7", logo: seven },
  { name: "Client 8", logo: eight },
  { name: "Client 9", logo: nine },
  { name: "Client 10", logo: ten },
  { name: "Client 11", logo: eleven },
  { name: "Client 12", logo: twel }, 
  { name: "Client 13", logo: thirteen },
  { name: "Client 14", logo: fourteen },
  { name: "Client 15", logo: fifteen },
  { name: "Client 16", logo: sixteen },
  { name: "Client 17", logo: seventeen },
  { name: "Client 18", logo: eighteen },
  { name: "Whey91", logo: whey91 },
];

// 4. Your updated Clients component
export function Clients() {
  return (
    <section className="relative overflow-hidden border-y border-[#fffafa]/10 bg-[#0d0101] py-16">
      <div className="mx-auto mb-10 max-w-7xl px-6 lg:px-10">
        <Rise>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="text-xs uppercase tracking-[0.35em] text-[#ff5d00]">
                Trusted by
              </div>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#fffafa] md:text-4xl">
                Corporate <span className="text-[#fffafa]/40">brands.</span>
              </h2>
            </div>
            <p className="max-w-xs text-sm text-[#fffafa]/50">
              A decade of partnerships across technology, media, mobility and retail.
            </p>
          </div>
        </Rise>
      </div>

      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-32 bg-gradient-to-r from-[#0d0101] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-32 bg-gradient-to-l from-[#0d0101] to-transparent" />
        <motion.div
          className="flex whitespace-nowrap"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
        >
          {[...clientLogos, ...clientLogos].map((c, i) => (
            <div key={i} className="mx-12 flex shrink-0 items-center">
              <img
                src={c.logo} 
                alt={`${c.name} logo`}
                loading="lazy"
                className="h-12 w-auto object-contain opacity-40 grayscale transition duration-500 hover:opacity-100 hover:grayscale-0 md:h-16"
              />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ============================================================
   APPROACH — 4-step process
   ============================================================ */
const steps = [
  {
    n: "01",
    t: "DISCOVER & STRATEGIZE",
    d: "We understand your vision. We analyze your goals, audience, and brand to build a strong creative strategy before production begins.",
  },
  {
    n: "02",
    t: "CONCEPT & CREATE",
    d: "Ideas take shape. We transform your vision into strong concepts, scripts, and designs that effectively deliver your message..",
  },
  {
    n: "03",
    t: "Direct",
    d: "Every frame matters. On set or on screen, we craft your visuals with intention, from initial lens choice to final color..",
  },
  {
    n: "04",
    t: "Deliver",
    d: "Delivery is everything. We ship pixel-perfect, distribution-ready assets that are perfectly tuned for every digital channel your brand lives on.",
  },
];

function Approach() {
  return (
    <section className="relative overflow-hidden bg-[#0d0101] py-32">
      <div className="pointer-events-none absolute inset-0 opacity-[0.35]" style={{
        backgroundImage:
          "linear-gradient(rgba(255,250,250,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,250,250,0.04) 1px, transparent 1px)",
        backgroundSize: "72px 72px",
        maskImage: "radial-gradient(ellipse at center, black 40%, transparent 90%)",
      }} />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-20 flex flex-wrap items-end justify-between gap-6">
          <Rise>
            <div className="text-xs uppercase tracking-[0.35em] text-[#ff5d00]">
              The FX Method
            </div>
            <h2 className="mt-4 max-w-3xl text-5xl font-bold leading-[1] tracking-tight text-[#fffafa] md:text-7xl">
              A process built to <span className="italic">move</span> you.
            </h2>
          </Rise>
          <Rise delay={0.1}>
            <p className="max-w-md text-sm leading-relaxed text-[#fffafa]/55 md:text-base">
              Four calibrated stages that turn abstract briefs into cinema you can measure.
              No fluff, no wasted frames.
            </p>
          </Rise>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: i * 0.08 }}
              className="group relative rounded-2xl border border-[#fffafa]/10 bg-[#141414] p-8 transition hover:border-[#ff5d00]/60"
            >
              <div className="flex items-baseline justify-between">
                <span
                  className="text-6xl font-extrabold tracking-tight"
                  style={{ WebkitTextStroke: "1.5px #ff5d00", color: "transparent" }}
                >
                  {s.n}
                </span>
                <span className="h-2 w-2 rounded-full bg-[#ff5d00] shadow-[0_0_16px_2px_rgba(255,93,0,0.55)] opacity-70 transition group-hover:opacity-100" />
              </div>
              <h3 className="mt-10 text-2xl font-semibold text-[#fffafa]">{s.t}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#fffafa]/55">{s.d}</p>
              <div className="mt-8 h-px w-full bg-gradient-to-r from-[#ff5d00]/60 via-[#ff5d00]/10 to-transparent" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   TESTIMONIALS
   ============================================================ */
const quotes = [
  {
    q: "FX Media didn't just make a film — they gave our brand a heartbeat. Every frame was intentional.",
    n: "Ava Chen",
    r: "CMO, Nocturne Studios",
  },
  {
    q: "Working with them is like watching a director's cut of your own vision. Precise, cinematic, alive.",
    n: "Marcus Reed",
    r: "Founder, Aperture Lab",
  },
  {
    q: "They deliver at a level most agencies aspire to. It's craft, not content.",
    n: "Sofia Marín",
    r: "Head of Brand, Meridian",
  },
];

function Testimonials() {
  return (
    <section className="relative bg-[#0d0101] px-6 py-32 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <Rise>
          <div className="text-xs uppercase tracking-[0.35em] text-[#ff5d00]">
            Words on the wall
          </div>
          <h2 className="mt-4 max-w-3xl text-5xl font-bold leading-[1] tracking-tight text-[#fffafa] md:text-7xl">
            Voice of our <span className="text-[#fffafa]/40">customers.</span>
          </h2>
        </Rise>

        <div className="mt-20 grid grid-cols-1 gap-6 md:grid-cols-3">
          {quotes.map((qt, i) => (
            <motion.figure
              key={qt.n}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: i * 0.08 }}
              className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#fffafa]/10 bg-[#141414] p-8"
            >
              <span
                aria-hidden
                className="absolute -top-6 left-6 select-none text-[10rem] font-extrabold leading-none text-[#ff5d00]/15"
              >
                “
              </span>
              <blockquote className="relative text-lg leading-relaxed text-[#fffafa]/85">
                {qt.q}
              </blockquote>
              <figcaption className="relative mt-10 flex items-center gap-4 border-t border-[#fffafa]/10 pt-6">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-[#ff5d00] to-[#ff7a2b] text-sm font-bold text-[#0d0101]">
                  {qt.n[0]}
                </div>
                <div>
                  <div className="text-sm font-semibold text-[#fffafa]">{qt.n}</div>
                  <div className="text-xs uppercase tracking-[0.25em] text-[#fffafa]/45">
                    {qt.r}
                  </div>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   BIG CTA FOOTER
   ============================================================ */
function BigCTA() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const marqueeX = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);

  return (
    <section
      ref={ref}
      className="relative isolate overflow-hidden bg-[#0d0101] pt-40 pb-24"
    >
      <motion.div
        style={{ x: marqueeX }}
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 whitespace-nowrap"
      >
        <motion.div
          className="flex"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        >
          {Array.from({ length: 2 }).map((_, k) => (
            <div key={k} className="flex shrink-0 items-center">
              {["CREATIVE", "RAW", "INNOVATIVE", "FX MEDIA"].map((w, i) => (
                <span
                  key={`${k}-${i}`}
                  className="mx-6 text-[10rem] font-extrabold leading-none tracking-[-0.04em] text-[#fffafa]/[0.05] md:text-[16rem]"
                >
                  {w}
                  <span className="mx-4 inline-block text-[#ff5d00]/40">•</span>
                </span>
              ))}
            </div>
          ))}
        </motion.div>
      </motion.div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 text-center lg:px-10">
        <Rise>
          <div className="text-xs uppercase tracking-[0.4em] text-[#ff5d00]">
            Let's build something unforgettable
          </div>
        </Rise>
        <div className="mt-8">
          <RevealHeadline
            text="LET'S MAKE"
            className="text-[16vw] font-extrabold leading-[0.9] tracking-[-0.05em] text-[#fffafa] md:text-[12rem]"
          />
          <div className="relative inline-block">
            <RevealHeadline
              text="CINEMA."
              delay={0.3}
              className="text-[16vw] font-extrabold leading-[0.9] tracking-[-0.05em] text-transparent md:text-[12rem]"
            />
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 flex items-center justify-center"
            >
              <span
                className="text-[16vw] font-extrabold leading-[0.9] tracking-[-0.05em] md:text-[12rem]"
                style={{
                  WebkitTextStroke: "2px #ff5d00",
                  color: "transparent",
                }}
              >
                CINEMA.
              </span>
            </span>
          </div>
        </div>

        <Rise delay={0.2}>
          <div className="mt-14 flex flex-wrap items-center justify-center gap-4">
            <MagneticButton to="/contact" primary>
              Start a Project
            </MagneticButton>
            <MagneticButton to="/work">View Portfolio</MagneticButton>
          </div>
        </Rise>
      </div>
    </section>
  );
}

/* ============================================================
   PAGE EXPORT (Vite-friendly)
   ============================================================ */
export default function Home() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 20 });

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#0d0101] text-[#fffafa]">
      <SiteNav />

      <motion.div
        style={{ scaleX }}
        className="fixed left-0 right-0 top-0 z-[60] h-[2px] origin-left bg-[#ff5d00]"
      />

      <Hero />
       <Services />
       <Numbers />
       <Portfolio />
       <Testimonials />
      <Clients />
      <VisionMission />
     
     
      <Approach />
      
     
     
      <BigCTA />
      
      <SiteFooter />
    </main>
  );
}