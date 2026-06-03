"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { SKILLS } from "@/lib/data";

function SkillBar({ name, level, delay }: { name: string; level: number; delay: number }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.3 });
  return (
    <div ref={ref} className="mb-4">
      <div className="flex justify-between text-xs mb-1.5">
        <span className="text-slate-300">{name}</span>
        <span className="font-mono text-purple-600 font-semibold">{level}%</span>
      </div>
      <div className="h-1.5 rounded-full bg-purple-600/12 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : {}}
          transition={{ duration: 1.2, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="h-full rounded-full bg-gradient-to-r from-purple-600 to-purple-400 shadow-[0_0_8px_rgba(124,58,237,0.5)]"
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="skills" className="relative z-10 py-28">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }} ref={ref} className="text-center mb-14"
        >
          <p className="font-mono text-purple-600 text-xs tracking-widest uppercase mb-3">// expertise</p>
          <div className="glow-line mx-auto mb-4" />
          <h2 className="text-4xl md:text-5xl font-black gradient-text mb-4">Skills &amp; Technologies</h2>
          <p className="text-slate-400 max-w-lg mx-auto">A constantly growing toolkit — from low-level C to high-level ML pipelines.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SKILLS.map((cat, ci) => (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: ci * 0.1 }}
              className="glass p-7 hover:border-purple-600/40 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(124,58,237,0.15)] transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-purple-600/12 border border-purple-600/30 flex items-center justify-center text-xl">{cat.icon}</div>
                <h3 className="font-bold text-slate-100">{cat.category}</h3>
              </div>
              {"items" in cat
                ? cat.items!.map((item, ii) => (
                    <SkillBar key={item.name} name={item.name} level={item.level} delay={ci * 0.1 + ii * 0.08} />
                  ))
                : (
                  <div className="flex flex-wrap gap-2">
                    {cat.tags!.map((tag) => (
                      <span key={tag} className="px-3 py-1 rounded-full text-xs font-mono bg-purple-600/08 border border-purple-600/20 text-purple-400 hover:bg-purple-600/20 hover:border-purple-600/50 transition-all duration-200">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
