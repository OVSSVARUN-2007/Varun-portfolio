"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { EXPERIENCE } from "@/lib/data";

export default function Experience() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="experience" className="relative z-10 py-28">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }} ref={ref} className="mb-14"
        >
          <p className="font-mono text-purple-600 text-xs tracking-widest uppercase mb-3">// journey</p>
          <div className="glow-line mb-4" />
          <h2 className="text-4xl md:text-5xl font-black gradient-text mb-4">Experience</h2>
        </motion.div>

        <div className="max-w-2xl">
          <div className="relative pl-6 border-l border-gradient-to-b from-transparent via-purple-600/40 to-transparent"
            style={{ borderImage: "linear-gradient(to bottom, transparent, rgba(124,58,237,0.5), transparent) 1" }}>
            {EXPERIENCE.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: -24 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.55, delay: 0.2 + i * 0.15 }}
                className="relative mb-10 last:mb-0"
              >
                {/* Dot */}
                <div className="absolute -left-[1.85rem] top-1 w-3 h-3 rounded-full bg-purple-600 shadow-[0_0_12px_#7c3aed]" />

                {/* Date / badges */}
                {item.badges ? (
                  <div className="flex gap-2 mb-2 flex-wrap">
                    <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-amber-400/12 border border-amber-400/35 text-amber-300 tracking-widest">✦ Selected</span>
                    <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-purple-600/15 border border-purple-600/35 text-purple-400 tracking-widest">⏳ Upcoming</span>
                  </div>
                ) : (
                  <p className="font-mono text-purple-600 text-xs tracking-widest mb-1">{item.date}</p>
                )}

                <h3 className="font-bold text-slate-100 text-base mb-0.5">{item.title}</h3>
                <p className="text-purple-400 text-sm font-semibold mb-2">{item.org}</p>
                <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
