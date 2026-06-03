"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { EDUCATION } from "@/lib/data";

export default function Education() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="education" className="relative z-10 py-28">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }} ref={ref} className="text-center mb-14"
        >
          <p className="font-mono text-purple-600 text-xs tracking-widest uppercase mb-3">// academic background</p>
          <div className="glow-line mx-auto mb-4" />
          <h2 className="text-4xl md:text-5xl font-black gradient-text mb-4">Education</h2>
          <p className="text-slate-400 max-w-xl mx-auto">Building a strong foundation — from fundamentals to cutting-edge AI.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {EDUCATION.map((edu, i) => (
            <motion.div
              key={edu.school}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="glass p-8 relative overflow-hidden hover:border-purple-600/50 hover:-translate-y-1.5 hover:shadow-[0_20px_50px_rgba(124,58,237,0.18)] transition-all duration-300"
            >
              {/* Top accent */}
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-purple-600 via-purple-400 to-cyan-400" />
              {edu.current && (
                <span className="absolute top-4 right-4 text-[10px] font-bold tracking-widest uppercase px-2 py-0.5 rounded-full bg-purple-600/20 border border-purple-600/40 text-purple-400">
                  Current
                </span>
              )}
              <div className="text-3xl mb-4">{edu.icon}</div>
              <h3 className="font-bold text-slate-100 mb-1 leading-snug">{edu.degree}</h3>
              <p className="text-purple-400 font-semibold text-sm mb-1">{edu.school}</p>
              <p className="font-mono text-purple-600 text-xs mb-4">{edu.year}</p>
              <p className="text-slate-500 text-sm leading-relaxed mb-4">{edu.desc}</p>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-600/10 border border-purple-600/20 text-purple-300 text-xs font-semibold">
                ⭐ {edu.score}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
