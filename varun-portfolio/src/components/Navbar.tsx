"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PERSONAL } from "@/lib/data";

const links = [
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Certifications", href: "#certifications" },
  { label: "Hackathons", href: "#hackathons" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 px-6 py-4 flex items-center justify-between transition-all duration-300 ${
          scrolled ? "bg-[rgba(5,5,16,0.95)]" : "bg-[rgba(5,5,16,0.72)]"
        } backdrop-blur-xl border-b border-purple-600/20`}
      >
        <a href="#" className="font-mono font-bold text-purple-400 text-lg tracking-wide">
          <span className="text-purple-600">&lt;</span>Varun Oruganti<span className="text-purple-600">/&gt;</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden xl:flex gap-7">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-slate-400 text-sm font-medium tracking-widest uppercase hover:text-purple-400 transition-colors relative group"
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 right-0 h-px bg-purple-600 scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden xl:block px-4 py-2 border border-purple-600 rounded-md text-purple-400 text-xs font-semibold tracking-widest uppercase hover:bg-purple-600 hover:text-white transition-all duration-200"
          >
            Hire Me
          </a>
          <button
            onClick={() => setOpen(!open)}
            className="xl:hidden flex flex-col gap-[5px] p-1"
            aria-label="Menu"
          >
            <span className={`block w-6 h-0.5 bg-purple-400 transition-all duration-300 ${open ? "rotate-45 translate-y-[7px]" : ""}`} />
            <span className={`block w-6 h-0.5 bg-purple-400 transition-all duration-300 ${open ? "opacity-0" : ""}`} />
            <span className={`block w-6 h-0.5 bg-purple-400 transition-all duration-300 ${open ? "-rotate-45 -translate-y-[7px]" : ""}`} />
          </button>
        </div>
      </motion.nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 260 }}
            className="fixed inset-y-0 right-0 w-72 z-50 bg-[rgba(5,5,16,0.97)] backdrop-blur-2xl border-l border-purple-600/20 flex flex-col gap-6 pt-20 px-8"
          >
            <button onClick={() => setOpen(false)} className="absolute top-5 right-5 text-slate-400 text-2xl">✕</button>
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-slate-400 text-lg font-medium hover:text-purple-400 transition-colors"
              >
                {l.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
