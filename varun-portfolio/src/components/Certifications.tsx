"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { CERTIFICATIONS } from "@/lib/data";
import { ExternalLink, CheckCircle } from "lucide-react";

const colorMap: Record<string, string> = {
  purple: "from-purple-600/25 to-purple-400/15 border-purple-600/35",
  blue:   "from-cyan-600/20 to-sky-400/12 border-cyan-600/30",
  yellow: "from-amber-500/20 to-yellow-400/12 border-amber-500/30",
  pink:   "from-pink-600/20 to-rose-400/12 border-pink-600/30",
};

export default function Certifications() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="certifications" className="relative z-10 py-28">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }} ref={ref} className="text-center mb-14"
        >
          <p className="font-mono text-purple-600 text-xs tracking-widest uppercase mb-3">// credentials</p>
          <div className="glow-line mx-auto mb-4" />
          <h2 className="text-4xl md:text-5xl font-black gradient-text mb-4">Licences &amp; Certifications</h2>
          <p className="text-slate-400 max-w-xl mx-auto">Verified credentials from industry leaders — proof of continuous learning.</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {CERTIFICATIONS.map((cert, i) => (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              className="glass flex flex-col p-6 hover:border-purple-600/50 hover:-translate-y-1.5 hover:shadow-[0_20px_50px_rgba(124,58,237,0.18)] transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-purple-600/5 to-transparent pointer-events-none" />
              <div className="flex items-start justify-between mb-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl bg-gradient-to-br ${colorMap[cert.color]} border`}>
                  {cert.icon}
                </div>
                <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-green-500/10 border border-green-500/25 text-green-400 text-[10px] font-bold">
                  <CheckCircle size={9} /> Verified
                </div>
              </div>
              <h3 className="font-bold text-slate-100 text-sm leading-snug mb-1">{cert.name}</h3>
              <p className="text-purple-400 text-xs font-semibold mb-3">{cert.issuer}</p>
              <p className="text-slate-500 text-xs leading-relaxed flex-1 mb-4">{cert.desc}</p>
              <div className="flex items-center justify-between pt-3 border-t border-purple-600/10">
                <span className="font-mono text-slate-600 text-[10px]">{cert.year}</span>
                <a href={cert.link} target={cert.link !== "#" ? "_blank" : undefined} rel="noopener noreferrer"
                  className="flex items-center gap-1 text-xs text-purple-400 hover:text-purple-300 font-semibold transition-colors">
                  View <ExternalLink size={11} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
