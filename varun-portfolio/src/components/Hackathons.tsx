"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { HACKATHONS } from "@/lib/data";

export default function Hackathons() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="hackathons" className="relative z-10 py-28">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }} ref={ref} className="text-center mb-14"
        >
          <p className="font-mono text-purple-600 text-xs tracking-widest uppercase mb-3">// competitions</p>
          <div className="glow-line mx-auto mb-4" />
          <h2 className="text-4xl md:text-5xl font-black gradient-text mb-4">Hackathons</h2>
          <p className="text-slate-400 max-w-xl mx-auto">Competing, building, and shipping under pressure — where real engineers are made.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {HACKATHONS.map((h, i) => (
            <motion.div
              key={h.name}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="glass p-7 relative overflow-hidden hover:border-purple-600/50 hover:-translate-y-1.5 hover:shadow-[0_20px_50px_rgba(124,58,237,0.18)] transition-all duration-300"
            >
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-purple-600 via-pink-500 to-cyan-400" />
              <div className="absolute top-0 right-0 w-40 h-40 bg-purple-600/8 rounded-full blur-3xl pointer-events-none" />
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600/20 to-pink-600/15 border border-purple-600/30 flex items-center justify-center text-2xl">{h.icon}</div>
                <span className="px-2.5 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase bg-purple-600/15 border border-purple-600/35 text-purple-400">
                  {h.badge}
                </span>
              </div>
              <h3 className="font-bold text-lg text-slate-100 mb-1">{h.name}</h3>
              <p className="text-purple-400 text-sm font-semibold mb-1">{h.org}</p>
              <p className="font-mono text-purple-600 text-xs mb-4">{h.year}</p>
              <p className="text-slate-400 text-sm leading-relaxed mb-5">{h.desc}</p>
              <div className="flex flex-wrap gap-1.5">
                {h.tags.map((tag) => (
                  <span key={tag} className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-purple-600/08 border border-purple-600/18 text-slate-400">{tag}</span>
                ))}
              </div>
            </motion.div>
          ))}

          {/* Coming soon card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="glass p-7 border-dashed opacity-50 hover:opacity-70 transition-opacity"
          >
            <div className="w-12 h-12 rounded-xl bg-purple-600/10 flex items-center justify-center text-2xl mb-4">⚡</div>
            <h3 className="font-bold text-slate-500 text-lg mb-1">More Coming Soon</h3>
            <p className="text-slate-600 text-sm font-semibold mb-3">Always competing</p>
            <p className="text-slate-600 text-sm leading-relaxed">Actively looking for the next hackathon. If you&apos;re organizing one — let&apos;s talk!</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
