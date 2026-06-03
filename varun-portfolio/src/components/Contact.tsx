"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { PERSONAL } from "@/lib/data";
import { Mail, Github, Linkedin, Send } from "lucide-react";

export default function Contact() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { name, email, subject, message } = form;
    if (!name || !email || !message) return;
    window.location.href = `mailto:${PERSONAL.email}?subject=${encodeURIComponent(subject || "Portfolio Contact")}&body=${encodeURIComponent(`From: ${name}\nEmail: ${email}\n\n${message}`)}`;
    setSent(true);
  };

  const contactLinks = [
    { icon: Mail, label: PERSONAL.email, href: `mailto:${PERSONAL.email}` },
    { icon: Github, label: "github.com/OVSSVARUN-2007", href: PERSONAL.github },
    { icon: Linkedin, label: "LinkedIn Profile", href: PERSONAL.linkedin },
  ];

  return (
    <section id="contact" className="relative z-10 py-28">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }} ref={ref} className="text-center mb-14"
        >
          <p className="font-mono text-purple-600 text-xs tracking-widest uppercase mb-3">// let&apos;s talk</p>
          <div className="glow-line mx-auto mb-4" />
          <h2 className="text-4xl md:text-5xl font-black gradient-text mb-4">Get In Touch</h2>
          <p className="text-slate-400 max-w-xl mx-auto">Open to internships, collaborations, and interesting projects. Let&apos;s build something great.</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }} className="lg:col-span-2"
          >
            <h3 className="text-xl font-bold mb-3">Let&apos;s work together 🚀</h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">Whether you have a project in mind, want to collaborate on AI/ML research, or just want to say hi — my inbox is always open.</p>
            <div className="flex flex-col gap-3">
              {contactLinks.map(({ icon: Icon, label, href }) => (
                <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined}
                  className="flex items-center gap-3 p-3.5 glass rounded-xl text-slate-400 text-sm hover:text-purple-400 hover:border-purple-600/45 hover:bg-purple-600/6 hover:translate-x-1 transition-all duration-200">
                  <div className="w-9 h-9 rounded-lg bg-purple-600/10 flex items-center justify-center flex-shrink-0">
                    <Icon size={16} className="text-purple-600" />
                  </div>
                  {label}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right — form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }} animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }} className="lg:col-span-3"
          >
            <div className="glass p-7 rounded-2xl">
              {sent ? (
                <div className="text-center py-10">
                  <div className="text-5xl mb-4">🚀</div>
                  <p className="text-purple-400 font-bold text-lg mb-1">Message Sent!</p>
                  <p className="text-slate-500 text-sm">I&apos;ll get back to you soon.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    {["name", "email"].map((field) => (
                      <div key={field}>
                        <label className="block text-xs font-semibold text-slate-400 uppercase tracking-widest mb-1.5">{field}</label>
                        <input
                          type={field === "email" ? "email" : "text"}
                          placeholder={field === "name" ? "Your name" : "your@email.com"}
                          value={form[field as keyof typeof form]}
                          onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                          className="w-full bg-purple-600/5 border border-purple-600/20 rounded-xl px-4 py-2.5 text-slate-200 text-sm placeholder-slate-600 outline-none focus:border-purple-600 focus:shadow-[0_0_0_3px_rgba(124,58,237,0.12)] transition-all duration-200"
                        />
                      </div>
                    ))}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 uppercase tracking-widest mb-1.5">Subject</label>
                    <input
                      placeholder="What's this about?"
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      className="w-full bg-purple-600/5 border border-purple-600/20 rounded-xl px-4 py-2.5 text-slate-200 text-sm placeholder-slate-600 outline-none focus:border-purple-600 focus:shadow-[0_0_0_3px_rgba(124,58,237,0.12)] transition-all duration-200"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 uppercase tracking-widest mb-1.5">Message</label>
                    <textarea
                      rows={4}
                      placeholder="Tell me about your project or idea..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full bg-purple-600/5 border border-purple-600/20 rounded-xl px-4 py-2.5 text-slate-200 text-sm placeholder-slate-600 outline-none focus:border-purple-600 focus:shadow-[0_0_0_3px_rgba(124,58,237,0.12)] transition-all duration-200 resize-none"
                    />
                  </div>
                  <button type="submit"
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-white bg-gradient-to-r from-purple-600 to-purple-400 shadow-lg shadow-purple-600/30 hover:shadow-purple-600/60 hover:-translate-y-0.5 transition-all duration-200">
                    <Send size={16} /> Send Message
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
