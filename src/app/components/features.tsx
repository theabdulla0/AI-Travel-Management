"use client";

import React from "react";
import { motion } from "framer-motion";
import { Brain, Map, ShieldCheck, Compass, Sparkles, Zap } from "lucide-react";

const featuresData = [
  {
    icon: Brain,
    title: "AI-Powered Intelligence",
    description: "Our advanced model analyzes thousands of options to generate the optimal travel plan tailored for you in seconds.",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Map,
    title: "Visual Day-by-Day Paths",
    description: "Every trip layout includes specific attraction descriptions, timing, location mapping, and hotel details.",
    color: "from-emerald-500 to-teal-500",
  },
  {
    icon: Zap,
    title: "Real-time Serp Integration",
    description: "Get real destination images, rating details, and map location links automatically parsed for every single stop.",
    color: "from-amber-500 to-orange-500",
  },
  {
    icon: ShieldCheck,
    title: "Arcjet Guard Security",
    description: "Fully protected endpoints with bot shield detection and secure rate limits for complete application stability.",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Compass,
    title: "Custom Curated Places",
    description: "Whether you seek sight-seeing, luxury dinings, nature escapes, or night life, our planner adapts to your taste.",
    color: "from-red-500 to-rose-500",
  },
  {
    icon: Sparkles,
    title: "Save & Share Seamlessly",
    description: "Keep all planned journeys inside your dashboard profile, ready to be reviewed or shown anytime on the go.",
    color: "from-indigo-500 to-violet-500",
  },
];

export default function Features() {
  return (
    <section className="py-24 bg-gradient-to-b from-transparent to-neutral-50/50 dark:to-neutral-950/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-sm font-bold mb-4"
          >
            <Sparkles className="w-4 h-4" />
            <span>Supercharged Features</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-5xl font-black tracking-tight text-neutral-900 dark:text-white"
          >
            A Smarter Way to Discover the World
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-lg text-neutral-600 dark:text-neutral-400"
          >
            We combine high-performance security, real-time web intelligence, and generative models to craft the ultimate travel assistant.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuresData.map((feature, idx) => {
            const IconComponent = feature.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group relative bg-white dark:bg-neutral-900/60 rounded-3xl p-8 shadow-sm hover:shadow-xl border border-neutral-100 dark:border-neutral-800/80 hover:border-emerald-500/30 transition-all duration-300 overflow-hidden"
              >
                {/* Decorative glow inside card on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                <div className="relative z-10">
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-white mb-6 shadow-md shadow-neutral-100 dark:shadow-none`}>
                    <IconComponent className="w-6 h-6" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-2 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                    {feature.title}
                  </h3>
                  
                  <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed text-sm">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
