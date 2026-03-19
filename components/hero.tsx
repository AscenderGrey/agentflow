"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play, MessageSquare, TrendingUp, Bot } from "lucide-react";

function DashboardMockup() {
  return (
    <div className="relative w-full max-w-2xl mx-auto">
      {/* Main card */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="glass-card rounded-2xl p-6 shadow-2xl shadow-accent/5"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-3 h-3 rounded-full bg-red-400" />
          <div className="w-3 h-3 rounded-full bg-yellow-400" />
          <div className="w-3 h-3 rounded-full bg-green-400" />
          <span className="text-xs text-[var(--text-secondary)] ml-2">InterstellarAI Dashboard</span>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          {[
            { label: "Conversations", value: "12,847", change: "+24%" },
            { label: "Conversion Rate", value: "34.2%", change: "+8.1%" },
            { label: "Response Time", value: "0.3s", change: "-62%" },
          ].map((stat) => (
            <div key={stat.label} className="bg-[var(--surface)] rounded-xl p-3">
              <p className="text-[10px] text-[var(--text-secondary)]">{stat.label}</p>
              <p className="text-lg font-heading font-bold">{stat.value}</p>
              <p className="text-[10px] text-green-400">{stat.change}</p>
            </div>
          ))}
        </div>

        {/* Chart placeholder */}
        <div className="bg-[var(--surface)] rounded-xl p-4 h-32 flex items-end gap-1">
          {[40, 55, 35, 65, 50, 75, 60, 80, 70, 90, 85, 95].map((h, i) => (
            <div
              key={i}
              className="flex-1 bg-gradient-to-t from-accent to-accent-light rounded-t opacity-60"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      </motion.div>

      {/* Floating chat card */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute -right-4 top-8 glass-card rounded-xl p-4 shadow-xl w-48 hidden lg:block"
      >
        <div className="flex items-center gap-2 mb-2">
          <MessageSquare size={14} className="text-accent" />
          <span className="text-xs font-medium">Live Chat</span>
        </div>
        <div className="space-y-2">
          <div className="bg-accent/10 rounded-lg px-3 py-1.5 text-[10px]">Hi, I need help with pricing</div>
          <div className="bg-[var(--surface)] rounded-lg px-3 py-1.5 text-[10px] ml-4">
            I&apos;d be happy to help! Our Growth plan is most popular...
          </div>
        </div>
      </motion.div>

      {/* Floating metric card */}
      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute -left-4 bottom-12 glass-card rounded-xl p-4 shadow-xl hidden lg:block"
      >
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-green-400/10 flex items-center justify-center">
            <TrendingUp size={16} className="text-green-400" />
          </div>
          <div>
            <p className="text-xs font-medium">Leads Today</p>
            <p className="text-lg font-heading font-bold">+247</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 dot-grid opacity-40" />
      <div className="gradient-blob-1 -top-40 -right-40" />
      <div className="gradient-blob-2 top-1/2 -left-40" />

      <div className="relative max-w-7xl mx-auto px-6 py-24 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Copy */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 border border-accent/20 mb-8">
              <Bot size={14} className="text-accent" />
              <span className="text-xs font-medium text-accent">AI-Powered Automation</span>
            </div>

            <h1 className="font-heading font-bold text-5xl sm:text-6xl lg:text-7xl leading-[1.05] tracking-tight mb-6">
              Automate Your Business With{" "}
              <span className="bg-gradient-to-r from-accent to-accent-light bg-clip-text text-transparent">
                Intelligent AI
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-[var(--text-secondary)] max-w-lg mb-10 leading-relaxed">
              Increase conversions, automate customer support, and scale your operations with custom AI solutions.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#cta"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-accent to-accent-light text-white font-medium hover:opacity-90 transition-opacity"
              >
                Book a Demo
                <ArrowRight size={16} />
              </a>
              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-[var(--border-color)] text-[var(--text-primary)] font-medium hover:bg-[var(--surface)] transition-colors"
              >
                <Play size={16} />
                See How It Works
              </a>
            </div>
          </motion.div>

          {/* Right: Dashboard mockup */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <DashboardMockup />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
