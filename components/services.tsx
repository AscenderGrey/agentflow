"use client";

import { motion } from "framer-motion";
import { MessageSquare, Phone, Target } from "lucide-react";

const services = [
  {
    icon: MessageSquare,
    title: "AI Chatbots",
    description: "24/7 customer support that converts visitors into customers. Intelligent, context-aware conversations that feel human.",
    gradient: "from-accent to-accent-light",
  },
  {
    icon: Phone,
    title: "Voice Assistants",
    description: "AI-powered voice agents that sound natural. Handle inbound calls, qualify leads, and book appointments automatically.",
    gradient: "from-accent-light to-accent-cyan",
  },
  {
    icon: Target,
    title: "Lead Generation",
    description: "Automated lead qualification and nurturing. Capture, score, and route leads to your sales team in real time.",
    gradient: "from-accent-cyan to-accent",
  },
];

export default function Services() {
  return (
    <section id="services" className="relative py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl mb-4">
            What We Build
          </h2>
          <p className="text-[var(--text-secondary)] text-lg max-w-2xl mx-auto">
            Custom AI solutions designed to automate your most critical business processes.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card rounded-2xl p-8 gradient-border-hover group"
            >
              <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}
              >
                <service.icon size={22} className="text-white" />
              </div>
              <h3 className="font-heading font-bold text-xl mb-3">{service.title}</h3>
              <p className="text-[var(--text-secondary)] leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
