"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Image from "next/image";
import { PERSONAL } from "@/lib/data";

const traits = [
  { icon: "🧠", title: "AI / ML Focus", desc: "RAG systems, chatbots, TensorFlow, scikit-learn" },
  { icon: "⚡", title: "Full Stack Dev", desc: "React, Next.js, Node.js, FastAPI, MongoDB" },
  { icon: "🏗️", title: "System Design", desc: "Scalable architecture, algorithms, DSA" },
  { icon: "🎯", title: "Problem Solver", desc: "LeetCode, CodeChef, competitive programming" },
];

export default function About() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.15 });

  return (
    <section id="about" className="relative z-10 py-28">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center" ref={ref}>

          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="relative hidden lg:block"
          >
            <Image
              src={PERSONAL.avatar}
              alt="Varun"
              width={380}
              height={380}
              className="rounded-2xl object-cover border border-purple-600/30 shadow-[0_20px_60px_rgba(124,58,237,0.2)]"
            />
            <div className="absolute -bottom-5 -right-5 bg-[rgba(10,10,30,0.9)] border border-purple-600/30 rounded-xl px-4 py-2 text-xs backdrop-blur-lg">
              <strong className="text-purple-400 text-lg block">2024–2028</strong>B.Tech AI &amp; ML
            </div>
            <div className="absolute -top-4 -left-4 bg-[rgba(10,10,30,0.9)] border border-purple-600/30 rounded-xl px-4 py-2 text-xs backdrop-blur-lg">
              <strong className="text-purple-400 text-base block">ICFAI Tech</strong>Hyderabad
            </div>
          </motion.div>

          {/* Content side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <p className="font-mono text-purple-600 text-xs tracking-widest uppercase mb-3">// about me</p>
            <div className="glow-line mb-4" />
            <h2 className="text-4xl md:text-5xl font-black mb-6 gradient-text leading-tight">
              Turning Logic Into<br />Intelligent Systems
            </h2>
            <p className="text-slate-400 leading-relaxed mb-4">
              I&apos;m <strong className="text-purple-300">Oruganti Venkata Srinivas Varun</strong>, a B.Tech student specializing in{" "}
              <strong className="text-purple-300">Artificial Intelligence and Machine Learning</strong> at ICFAI Tech, Hyderabad (2024–2028).
            </p>
            <p className="text-slate-400 leading-relaxed mb-4">
              My journey started with curiosity — why do things work? That curiosity led me from{" "}
              <strong className="text-purple-300">C &amp; Java fundamentals</strong> to building full-stack apps, RAG-based AI systems, and real-time platforms. I believe in a{" "}
              <strong className="text-purple-300">logic-first approach</strong>: understand deeply, build from scratch, improve continuously.
            </p>
            <p className="text-slate-400 leading-relaxed mb-8">
              Passionate about <strong className="text-purple-300">Data Structures, System Design, and the mathematics behind AI</strong>. Every project I build is an attempt to close the gap between research and real-world impact.
            </p>

            <div className="grid grid-cols-2 gap-3">
              {traits.map((t) => (
                <div key={t.title} className="glass p-4 hover:border-purple-600/40 hover:-translate-y-1 transition-all duration-200">
                  <div className="text-2xl mb-2">{t.icon}</div>
                  <div className="text-sm font-semibold text-slate-200 mb-1">{t.title}</div>
                  <div className="text-xs text-slate-500">{t.desc}</div>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
