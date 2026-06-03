"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { PERSONAL } from "@/lib/data";
import { Mail, Linkedin, Github, Download } from "lucide-react";

export default function Connect() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.15 });

  return (
    <section id="connect" className="relative z-10 py-24">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="conic-border"
        >
          <div className="rounded-[30px] bg-[radial-gradient(ellipse_at_20%_50%,rgba(124,58,237,0.18),transparent_55%),radial-gradient(ellipse_at_80%_50%,rgba(236,72,153,0.12),transparent_55%),radial-gradient(ellipse_at_50%_0%,rgba(6,182,212,0.1),transparent_50%),rgba(5,5,20,0.96)] px-8 py-16 md:px-16 md:py-20 text-center relative overflow-hidden">

            {/* Grid overlay */}
            <div className="absolute inset-0 rounded-[30px] pointer-events-none"
              style={{ backgroundImage: "linear-gradient(rgba(124,58,237,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(124,58,237,0.04) 1px, transparent 1px)", backgroundSize: "40px 40px" }} />

            {/* Orbs */}
            <div className="absolute w-80 h-80 rounded-full bg-purple-600/20 blur-3xl -top-20 -left-20 pointer-events-none animate-[float_8s_ease-in-out_infinite]" />
            <div className="absolute w-64 h-64 rounded-full bg-pink-600/15 blur-3xl -bottom-16 -right-16 pointer-events-none animate-[float_10s_ease-in-out_infinite_reverse]" />

            <div className="relative z-10">
              {/* Status */}
              <div className="flex justify-center mb-6">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-green-500/10 border border-green-500/25 text-green-400 text-xs font-bold tracking-widest uppercase">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
                  </span>
                  Hiring Status: Active &nbsp;·&nbsp; Open to Full-Stack, AI &amp; Data Science Roles
                </div>
              </div>

              {/* Title */}
              <h2 className="text-5xl md:text-7xl font-black mb-4">
                <span className="shimmer-text">Let&apos;s Connect</span>
              </h2>

              <p className="text-slate-400 text-lg leading-relaxed max-w-xl mx-auto mb-2">
                Ready to collaborate on exciting projects or discuss opportunities?<br />I&apos;d love to hear from you!
              </p>
              <p className="text-slate-600 text-sm italic mb-8">— Building the future, one commit at a time 🚀</p>

              {/* Role pills */}
              <div className="flex flex-wrap justify-center gap-2 mb-10">
                {["🌐 Full-Stack Development", "🤖 AI & Machine Learning", "📊 Data Science", "🧠 LLMs & RAG", "🚀 Open Source"].map((r) => (
                  <span key={r} className="px-4 py-1.5 rounded-full text-sm border border-white/8 bg-white/3 text-slate-300 hover:border-purple-600/50 hover:text-white transition-all duration-200">
                    {r}
                  </span>
                ))}
              </div>

              {/* Divider */}
              <div className="flex items-center gap-4 max-w-xs mx-auto mb-8">
                <div className="flex-1 h-px bg-gradient-to-r from-transparent via-purple-600/40 to-transparent" />
                <span className="font-mono text-slate-600 text-[10px] tracking-widest uppercase">reach out</span>
                <div className="flex-1 h-px bg-gradient-to-r from-transparent via-purple-600/40 to-transparent" />
              </div>

              {/* Buttons */}
              <div className="flex flex-wrap justify-center gap-3 mb-12">
                <a href={`mailto:${PERSONAL.email}`}
                  className="relative flex items-center gap-2 px-7 py-3.5 rounded-xl font-bold text-white overflow-hidden group"
                  style={{ background: "linear-gradient(135deg, #7c3aed, #a855f7, #ec4899)", backgroundSize: "200% 200%", boxShadow: "0 6px 30px rgba(124,58,237,0.5)" }}>
                  <Mail size={18} /> Email Me
                  <span className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
                {[
                  { href: PERSONAL.linkedin, icon: Linkedin, label: "LinkedIn" },
                  { href: PERSONAL.github, icon: Github, label: "GitHub" },
                ].map(({ href, icon: Icon, label }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-purple-400 border border-purple-600/35 bg-purple-600/6 hover:border-purple-600/70 hover:bg-purple-600/15 hover:-translate-y-0.5 transition-all duration-200">
                    <Icon size={18} /> {label}
                  </a>
                ))}
                <a href={PERSONAL.resume} download
                  className="flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-purple-400 border border-purple-600/35 bg-purple-600/6 hover:border-purple-600/70 hover:bg-purple-600/15 hover:-translate-y-0.5 transition-all duration-200">
                  <Download size={18} /> Resume
                </a>
              </div>

              {/* Stats */}
              <div className="flex justify-center items-center gap-0">
                {[["8+", "Projects"], ["2", "Internships"], ["3", "Certifications"], ["AI/ML", "Specialization"]].map(([n, l], i) => (
                  <>
                    <div key={l} className="flex flex-col items-center px-6 md:px-10">
                      <span className="text-2xl md:text-3xl font-black bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">{n}</span>
                      <span className="font-mono text-slate-600 text-[10px] tracking-widest uppercase mt-1">{l}</span>
                    </div>
                    {i < 3 && <div className="w-px h-10 bg-purple-600/20" />}
                  </>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
