import { motion } from "framer-motion";
import { useState } from "react";
import { ArrowRight, Mail, Phone, MapPin, Instagram, Linkedin, Twitter, Youtube } from "lucide-react";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter, PageHeader, PageShell } from "@/components/site-footer";
import { useDocumentHead } from "@/hooks/use-document-head";

const budgets = ["Under $10k", "$10k – $25k", "$25k – $75k", "$75k+"];
const interests = ["Video", "Motion", "Animation", "Web", "Brand", "Marketing"];

export default function ContactPage() {
  useDocumentHead([
    { title: "Contact — FX Media" },
    {
      name: "description",
      content:
        "Tell us about your project. Cinematic film, motion, animation, web — we'll help you scope, plan, and ship it.",
    },
    { property: "og:title", content: "Contact — FX Media" },
    {
      property: "og:description",
      content: "Start a project with FX Media. We typically reply within one business day.",
    },
  ]);

  const [sent, setSent] = useState(false);
  const [selected, setSelected] = useState<string[]>([]);

  const toggle = (i: string) =>
    setSelected((s) => (s.includes(i) ? s.filter((x) => x !== i) : [...s, i]));

  return (
    <PageShell>
      <SiteNav />
      <PageHeader
        eyebrow="Let's Talk"
        title="Start something"
        highlight="extraordinary."
        description="Tell us about the project. We reply within one business day with next steps and a rough scope."
      />

      <section className="mx-auto max-w-6xl px-6 pb-32 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="rounded-3xl border border-white/10 bg-[#111111]/70 p-8 backdrop-blur-xl lg:p-10"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Your name">
                <input
                  required
                  placeholder="Alex Rivera"
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#ff5d00] focus:outline-none"
                />
              </Field>
              <Field label="Email">
                <input
                  required
                  type="email"
                  placeholder="alex@brand.co"
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#ff5d00] focus:outline-none"
                />
              </Field>
              <Field label="Company">
                <input
                  placeholder="Brand or organisation"
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#ff5d00] focus:outline-none"
                />
              </Field>
              <Field label="Budget">
                <select
                  required
                  defaultValue=""
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white focus:border-[#ff5d00] focus:outline-none"
                >
                  <option value="" disabled>
                    Select a range
                  </option>
                  {budgets.map((b) => (
                    <option key={b} className="bg-[#0d0101]">
                      {b}
                    </option>
                  ))}
                </select>
              </Field>
            </div>

            <div className="mt-6">
              <div className="text-xs uppercase tracking-[0.25em] text-white/45">
                I'm interested in
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {interests.map((i) => {
                  const active = selected.includes(i);
                  return (
                    <button
                      type="button"
                      key={i}
                      onClick={() => toggle(i)}
                      className="rounded-full border px-4 py-2 text-xs font-semibold transition"
                      style={{
                        borderColor: active ? "#ff5d00" : "rgba(255,255,255,0.12)",
                        background: active ? "rgba(255,93,0,0.12)" : "transparent",
                        color: active ? "#ff5d00" : "rgba(255,255,255,0.7)",
                      }}
                    >
                      {i}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6">
              <Field label="Tell us about the project">
                <textarea
                  required
                  rows={5}
                  placeholder="Goals, timeline, references — anything that helps."
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#ff5d00] focus:outline-none"
                />
              </Field>
            </div>

            <button
              type="submit"
              className="group mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-black transition hover:bg-[#ff5d00]"
            >
              {sent ? "Thanks — we'll be in touch" : "Send Inquiry"}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </motion.form>

          <motion.aside
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-6"
          >
            <div className="rounded-3xl border border-white/10 bg-[#111111]/60 p-7 backdrop-blur-xl">
              <div className="text-xs uppercase tracking-[0.25em] text-[#ff5d00]">Direct</div>
              <ul className="mt-5 space-y-4 text-sm text-white/75">
                <li className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-[#ff5d00]" /> hello@fxmedia.co
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-[#ff5d00]" /> +1 (415) 555-0142
                </li>
                <li className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 text-[#ff5d00]" /> San Francisco, CA
                </li>
              </ul>
            </div>

            <div className="rounded-3xl border border-white/10 bg-[#111111]/60 p-7 backdrop-blur-xl">
              <div className="text-xs uppercase tracking-[0.25em] text-[#ff5d00]">Studio Hours</div>
              <p className="mt-4 text-sm text-white/65">
                Mon – Fri · 9am – 6pm PT
                <br />
                Reply window: within one business day.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-[#111111]/60 p-7 backdrop-blur-xl">
              <div className="text-xs uppercase tracking-[0.25em] text-[#ff5d00]">Follow</div>
              <div className="mt-4 flex gap-3">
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
          </motion.aside>
        </div>
      </section>

      <SiteFooter />
    </PageShell>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs uppercase tracking-[0.2em] text-white/45">{label}</span>
      {children}
    </label>
  );
}
