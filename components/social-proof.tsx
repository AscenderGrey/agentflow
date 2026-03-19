"use client";

import { motion } from "framer-motion";

const stats = [
  { value: "500+", label: "Businesses Automated" },
  { value: "10M+", label: "Conversations Handled" },
  { value: "99.9%", label: "Uptime Guarantee" },
];

const testimonials = [
  {
    quote: "InterstellarAI transformed our customer support. Response times went from hours to seconds.",
    name: "Sarah Chen",
    role: "VP of Operations",
    company: "TechFlow",
  },
  {
    quote: "We saw a 3x increase in qualified leads within the first month. The ROI is incredible.",
    name: "Marcus Johnson",
    role: "CEO",
    company: "ScaleUp Co",
  },
  {
    quote: "The voice assistant handles 80% of our calls now. Our team can focus on high-value work.",
    name: "Elena Rodriguez",
    role: "Head of Sales",
    company: "NovaPeak",
  },
];

const logos = [
  "TechFlow", "ScaleUp", "NovaPeak", "Meridian", "Quantum", "Zenith",
];

export default function SocialProof() {
  return (
    <section className="relative py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6">
        {/* Logo Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="text-center text-sm text-[var(--text-secondary)] mb-8">
            Trusted by forward-thinking companies
          </p>
          <div className="flex items-center justify-center gap-12 flex-wrap opacity-40">
            {logos.map((name) => (
              <span key={name} className="font-heading font-bold text-lg tracking-tight">
                {name}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-20"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-heading font-bold text-4xl sm:text-5xl bg-gradient-to-r from-accent to-accent-light bg-clip-text text-transparent">
                {stat.value}
              </p>
              <p className="text-sm text-[var(--text-secondary)] mt-2">{stat.label}</p>
            </div>
          ))}
        </motion.div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card rounded-2xl p-8 gradient-border-hover"
            >
              <p className="text-[var(--text-secondary)] leading-relaxed mb-6">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent to-accent-light flex items-center justify-center text-white text-sm font-bold">
                  {t.name[0]}
                </div>
                <div>
                  <p className="text-sm font-medium">{t.name}</p>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {t.role}, {t.company}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
