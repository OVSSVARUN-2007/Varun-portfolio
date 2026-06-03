"use client";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import Image from "next/image";
import { PERSONAL } from "@/lib/data";
import { Github, Linkedin, Mail, Download, ArrowRight } from "lucide-react";

const socials = [
  { icon: Github, href: PERSONAL.github, label: "GitHub" },
  { icon: Linkedin, href: PERSONAL.linkedin, label: "LinkedIn" },
  { icon: Mail, href: `mailto:${PERSONAL.email}`, label: "Email" },
];

export default function Hero() {
  return (
    <section id="hero" className="relative z-10 min-h-screen flex items-center pt-28 pb-16">
      <div className="max-w-7xl mx-auto px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left — Text */}
          <div>
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-purple-600/40 bg-purple-600/10 text-purple-400 text-xs font-mono tracking-widest mb-6"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500 blink-green" />
              </span>
              Available for Hiring &amp; Collaborations
            </motion.div>

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl md:text-6xl xl:text-7xl font-black leading-[1.05] mb-5"
            >
              <span className="gradient-text">Oruganti<br />Venkata Srinivas<br />Varun</span>
            </motion.h1>

            {/* Typewriter */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="font-mono text-purple-400 text-xl mb-5 h-8"
            >
              <TypeAnimation
                sequence={[
                  "AI & ML Engineer", 2000,
                  "Full Stack Developer", 2000,
                  "Problem Solver", 2000,
                  "Algorithm Enthusiast", 2000,
                  "Building Intelligent Systems", 2000,
                ]}
                wrapper="span"
                repeat={Infinity}
                cursor
              />
            </motion.div>

            {/* Bio */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-slate-400 text-lg leading-relaxed mb-8 max-w-xl"
            >
              B.Tech AI &amp; ML student at ICFAI Tech, Hyderabad — building intelligent systems,
              scalable products, and beautiful interfaces. Turning ideas into reality, one algorithm at a time.
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap gap-3 mb-8"
            >
              <a
                href="#projects"
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-purple-400 text-white font-bold text-sm shadow-lg shadow-purple-600/40 hover:shadow-purple-600/70 hover:-translate-y-0.5 transition-all duration-200"
              >
                View My Work <ArrowRight size={16} />
              </a>
              <a
                href="#contact"
                className="flex items-center gap-2 px-6 py-3 rounded-xl border border-purple-600/50 text-purple-400 font-semibold text-sm hover:bg-purple-600/15 hover:-translate-y-0.5 transition-all duration-200"
              >
                Get In Touch
              </a>
              <a
                href={PERSONAL.resume}
                download
                className="flex items-center gap-2 px-6 py-3 rounded-xl border border-purple-600/50 text-purple-400 font-semibold text-sm hover:bg-purple-600/15 hover:-translate-y-0.5 transition-all duration-200"
              >
                <Download size={15} /> Resume
              </a>
            </motion.div>

            {/* Socials */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="flex gap-3"
            >
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl border border-purple-600/30 flex items-center justify-center text-slate-400 hover:text-purple-400 hover:border-purple-600 hover:bg-purple-600/10 transition-all duration-200"
                  aria-label={label}
                >
                  <Icon size={18} />
                </a>
              ))}
              <a
                href="https://leetcode.com/u/Varun_2007/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl border border-purple-600/30 flex items-center justify-center text-slate-400 hover:text-purple-400 hover:border-purple-600 hover:bg-purple-600/10 transition-all duration-200"
                aria-label="LeetCode"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z"/>
                </svg>
              </a>
            </motion.div>
          </div>

          {/* Right — Avatar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex justify-center items-center relative"
          >
            {/* Glow bg */}
            <div className="absolute w-80 h-80 rounded-full bg-purple-600/25 blur-3xl animate-float" />
            {/* Rings */}
            <div className="absolute w-80 h-80 rounded-full border border-purple-600/25 animate-[spin_18s_linear_infinite]" />
            <div className="absolute w-96 h-96 rounded-full border border-dashed border-purple-400/10 animate-[spin_30s_linear_infinite_reverse]" />
            {/* Orbit dot */}
            <div className="absolute w-80 h-80 flex items-start justify-center animate-[spin_12s_linear_infinite]">
              <div className="w-2.5 h-2.5 rounded-full bg-purple-600 shadow-[0_0_12px_#7c3aed] -mt-1.5" />
            </div>

            {/* Avatar */}
            <div className="relative z-10 animate-float">
              <Image
                src={PERSONAL.avatar}
                alt="Varun Oruganti"
                width={260}
                height={260}
                className="rounded-full object-cover border-[3px] border-purple-600/70 shadow-[0_0_40px_rgba(124,58,237,0.45),0_0_80px_rgba(124,58,237,0.2)]"
                priority
              />
            </div>

            {/* Stat pills */}
            <div className="absolute right-0 top-1/2 -translate-y-1/2 flex flex-col gap-2 hidden lg:flex">
              {[["8+", "Projects"], ["2", "Internships"], ["AI & ML", "Focus"]].map(([n, l]) => (
                <div key={l} className="bg-[rgba(10,10,30,0.9)] border border-purple-600/30 rounded-xl px-3 py-2 text-xs backdrop-blur-lg whitespace-nowrap">
                  <strong className="text-purple-400 text-base block font-bold">{n}</strong>
                  <span className="text-slate-400">{l}</span>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
