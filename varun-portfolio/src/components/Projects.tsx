"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { PROJECTS } from "@/lib/data";
import { ExternalLink, Github } from "lucide-react";

export default function Projects() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section id="projects" className="relative z-10 py-28">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }} ref={ref} className="mb-14"
        >
          <p className="font-mono text-purple-600 text-xs tracking-widest uppercase mb-3">// my work</p>
          <div className="glow-line mb-4" />
          <h2 className="text-4xl md:text-5xl font-black gradient-text mb-4">Featured Projects</h2>
          <p className="text-slate-400 max-w-xl">From AI-powered platforms to real-time apps — projects built with purpose.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {PROJECTS.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: i * 0.08 }}
              className={`glass flex flex-col overflow-hidden hover:border-purple-600/50 hover:-translate-y-2 hover:shadow-[0_24px_60px_rgba(124,58,237,0.2)] transition-all duration-350 ${p.featured ? "border-purple-600/35" : ""}`}
            >
              {/* Preview */}
              <div className={`h-44 bg-gradient-to-br ${p.gradient} flex items-center justify-center text-5xl relative overflow-hidden`}>
                {p.featured && (
                  <span className="absolute top-3 right-3 text-[10px] font-bold px-2 py-0.5 rounded-full bg-gradient-to-r from-purple-600 to-purple-400 text-white tracking-widest uppercase">
                    ⭐ Flagship
                  </span>
                )}
                {p.wip && (
                  <span className="absolute top-3 left-3 text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-400/15 border border-amber-400/35 text-amber-300 tracking-widest uppercase">
                    🔨 WIP
                  </span>
                )}
                <span className="select-none">{p.emoji}</span>
                <div className="absolute inset-0 bg-gradient-to-t from-[#050510]/90 to-transparent" />
              </div>

              {/* Body */}
              <div className="flex flex-col flex-1 p-5">
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {p.stack.map((s) => (
                    <span key={s} className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-purple-600/10 border border-purple-600/20 text-purple-400">{s}</span>
                  ))}
                </div>
                <h3 className="font-bold text-lg text-white mb-2">{p.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed flex-1 mb-4">{p.description}</p>
                <div className="flex gap-2 mt-auto">
                  {p.live !== "#" && (
                    <a href={p.live} target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-purple-600/15 border border-purple-600/35 text-purple-400 text-xs font-semibold hover:bg-purple-600/30 transition-all duration-200">
                      <ExternalLink size={13} /> Live
                    </a>
                  )}
                  <a href={p.github} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-purple-600/25 text-slate-400 text-xs font-medium hover:text-purple-400 hover:border-purple-600/50 transition-all duration-200">
                    <Github size={13} /> GitHub
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
