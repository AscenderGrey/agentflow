"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

export default function CTA() {
  return (
    <section id="cta" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-accent-light/5 to-accent-cyan/10" />
      <div className="gradient-blob-1 top-0 right-0 opacity-30" />
      <div className="gradient-blob-2 bottom-0 left-0 opacity-20" />

      {/* Floating stars */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-accent/40"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }}
          animate={{
            opacity: [0.2, 0.8, 0.2],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: 3 + Math.random() * 3,
            repeat: Infinity,
            delay: Math.random() * 3,
          }}
        />
      ))}

      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 border border-accent/20 mb-8">
            <Sparkles size={14} className="text-accent" />
            <span className="text-xs font-medium text-accent">Limited Spots Available</span>
          </div>

          <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl mb-6">
            Ready to Transform{" "}
            <span className="bg-gradient-to-r from-accent to-accent-light bg-clip-text text-transparent">
              Your Business?
            </span>
          </h2>

          <p className="text-lg text-[var(--text-secondary)] max-w-2xl mx-auto mb-10 leading-relaxed">
            Join 500+ companies using InterstellarAI to automate and scale. Book a free strategy call and see how AI can work for you.
          </p>

          <a
            href="mailto:hello@interstellar.ai"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-accent to-accent-light text-white font-medium text-lg hover:opacity-90 transition-opacity shadow-lg shadow-accent/25"
          >
            Book Your Free Demo
            <ArrowRight size={18} />
          </a>

          <p className="text-sm text-[var(--text-secondary)] mt-6">
            No commitment required. 30-minute strategy session.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
