"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const plans = [
  {
    name: "Starter",
    price: "$2,497",
    period: "/mo",
    description: "Perfect for businesses getting started with AI automation.",
    features: [
      "1 AI agent",
      "Basic analytics dashboard",
      "Email support",
      "Up to 5,000 conversations/mo",
      "Standard response time",
    ],
    popular: false,
  },
  {
    name: "Growth",
    price: "$4,997",
    period: "/mo",
    description: "For teams ready to scale with advanced AI capabilities.",
    features: [
      "3 AI agents",
      "Advanced analytics & reporting",
      "Priority support",
      "Up to 25,000 conversations/mo",
      "Custom agent training",
      "CRM integrations",
    ],
    popular: true,
  },
  {
    name: "Scale",
    price: "$9,997",
    period: "/mo",
    description: "Enterprise-grade AI with dedicated support and custom builds.",
    features: [
      "Unlimited AI agents",
      "Dedicated account manager",
      "Custom integrations",
      "Unlimited conversations",
      "SLA guarantee",
      "White-label options",
      "Priority feature requests",
    ],
    popular: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="relative py-24 lg:py-32 bg-[var(--surface)]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-[var(--text-secondary)] text-lg max-w-2xl mx-auto">
            No hidden fees. No long-term contracts. Scale up or down anytime.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={cn(
                "relative rounded-2xl p-8 gradient-border-hover",
                plan.popular
                  ? "glass-card border-2 border-accent/30 md:scale-105 md:-my-4 shadow-lg shadow-accent/5"
                  : "glass-card"
              )}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-accent to-accent-light text-white text-xs font-medium">
                  Most Popular
                </div>
              )}

              <h3 className="font-heading font-bold text-xl mb-2">{plan.name}</h3>
              <p className="text-sm text-[var(--text-secondary)] mb-6">{plan.description}</p>

              <div className="flex items-baseline gap-1 mb-8">
                <span className="font-heading font-bold text-4xl">{plan.price}</span>
                <span className="text-[var(--text-secondary)] text-sm">{plan.period}</span>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm">
                    <Check size={16} className="text-accent shrink-0" />
                    <span className="text-[var(--text-secondary)]">{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#cta"
                className={cn(
                  "block w-full text-center py-3 rounded-full font-medium text-sm transition-all",
                  plan.popular
                    ? "bg-gradient-to-r from-accent to-accent-light text-white hover:opacity-90"
                    : "border border-[var(--border-color)] hover:bg-accent/5 hover:border-accent/30"
                )}
              >
                Get Started
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
