"use client";

import { motion } from "framer-motion";
import { TrendingUp, Clock, Globe, Users } from "lucide-react";

const benefits = [
  {
    icon: TrendingUp,
    title: "Increase Conversions",
    description: "AI agents engage every visitor instantly, turning browsers into buyers.",
  },
  {
    icon: Clock,
    title: "Save 100+ Hours/Month",
    description: "Automate repetitive tasks so your team focuses on what matters.",
  },
  {
    icon: Globe,
    title: "24/7 Engagement",
    description: "Never miss a lead. Your AI works around the clock, across every timezone.",
  },
  {
    icon: Users,
    title: "Scale Without Hiring",
    description: "Handle 10x the volume without adding headcount or overhead.",
  },
];

export default function Benefits() {
  return (
    <section className="relative py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl mb-4">
            Why InterstellarAI
          </h2>
          <p className="text-[var(--text-secondary)] text-lg max-w-2xl mx-auto">
            Built for businesses that want to move fast and stay ahead.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {benefits.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card rounded-2xl p-8 gradient-border-hover group"
            >
              <div className="flex items-start gap-5">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center shrink-0 group-hover:bg-accent/20 transition-colors">
                  <b.icon size={22} className="text-accent" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-lg mb-2">{b.title}</h3>
                  <p className="text-[var(--text-secondary)] leading-relaxed">
                    {b.description}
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
