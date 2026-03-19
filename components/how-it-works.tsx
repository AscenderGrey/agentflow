"use client";

import { motion } from "framer-motion";
import { ClipboardList, Code2, Rocket } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: ClipboardList,
    title: "Strategy",
    description: "We analyze your business and design the perfect AI solution tailored to your goals.",
  },
  {
    number: "02",
    icon: Code2,
    title: "Build",
    description: "Our team builds and trains your custom AI agents with your data and brand voice.",
  },
  {
    number: "03",
    icon: Rocket,
    title: "Deploy",
    description: "Launch in days, not months. See measurable results from week one.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-24 lg:py-32 bg-[var(--surface)]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl mb-4">
            How It Works
          </h2>
          <p className="text-[var(--text-secondary)] text-lg max-w-2xl mx-auto">
            From strategy to launch in three simple steps.
          </p>
        </motion.div>

        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {/* Connecting line */}
          <div className="hidden md:block absolute top-16 left-1/6 right-1/6 h-px bg-gradient-to-r from-accent/20 via-accent to-accent/20" />

          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="relative text-center"
            >
              {/* Number circle */}
              <div className="relative inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-accent to-accent-light mb-6">
                <span className="font-heading font-bold text-white text-lg">{step.number}</span>
              </div>

              {/* Icon */}
              <div className="flex justify-center mb-4">
                <step.icon size={28} className="text-accent" />
              </div>

              <h3 className="font-heading font-bold text-xl mb-3">{step.title}</h3>
              <p className="text-[var(--text-secondary)] leading-relaxed max-w-xs mx-auto">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
