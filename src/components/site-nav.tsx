import { Link, NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, Video, X } from "lucide-react";
import { useState } from "react";

const links = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/virtual-tours", label: "360° Tours" },
  { to: "/about", label: "About" },
  { to: "/process", label: "Process" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteNav() {
  const [open, setOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 z-50 w-full backdrop-blur-xl"
      style={{ background: "rgba(10,10,10,0.55)" }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
        <Link
          to="/"
          onClick={() => setOpen(false)}
          className="group flex items-center gap-2 text-lg font-semibold tracking-tight"
        >
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-[#ff5d00] to-[#ff7a2b] text-black shadow-[0_0_12px_-4px_rgba(255,93,0,0.3)] transition-transform group-hover:rotate-[-8deg]">
            <Video className="h-4 w-4" strokeWidth={2.5} />
          </span>
          <span>
            FX <span className="text-[#ff5d00]">Media</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-10 text-sm text-white/70 md:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              className={({ isActive }) =>
                `transition-colors hover:text-white ${isActive ? "text-white" : ""}`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <Link
          to="/contact"
          className="hidden rounded-full border border-white/15 px-5 py-2 text-sm text-white transition hover:border-[#ff5d00] hover:text-[#ff5d00] md:inline-flex"
        >
          Start Project
        </Link>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white transition hover:border-[#ff5d00] hover:text-[#ff5d00] md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="border-t border-white/10 bg-[#0d0101]/95 md:hidden"
          >
            <nav className="mx-auto flex max-w-7xl flex-col px-6 py-4">
              {links.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  end={l.to === "/"}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `border-b border-white/5 py-3 text-base text-white/80 transition hover:text-[#ff5d00] ${isActive ? "text-[#ff5d00]" : ""}`
                  }
                >
                  {l.label}
                </NavLink>
              ))}
              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className="mt-4 inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#ff5d00] to-[#ff7a2b] px-5 py-3 text-sm font-semibold text-black"
              >
                Start Project
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
