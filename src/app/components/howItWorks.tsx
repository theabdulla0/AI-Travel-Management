"use client";

import React from "react";
import { motion } from "framer-motion";
import { MessageSquare, Cpu, CheckCircle } from "lucide-react";

const steps = [
  {
    step: "01",
    icon: MessageSquare,
    title: "Share Your Vision",
    description: "Start a conversation with our AI. Tell it where you're departing from, your destination, duration, budget, and who you're traveling with.",
    color: "from-blue-500 to-indigo-500",
  },
  {
    step: "02",
    icon: Cpu,
    title: "AI Synthesis",
    description: "Our system combines generative AI with live search data to fetch optimized stays, schedule exact morning-to-night activities, and estimate budgets.",
    color: "from-emerald-500 to-teal-500",
  },
  {
    step: "03",
    icon: CheckCircle,
    title: "Ready to Explore",
    description: "Get a comprehensive, interactive day-by-day planner. Save it to your dashboard, check places on Google Maps, and set off on your journey.",
    color: "from-amber-500 to-orange-500",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-24 bg-white dark:bg-neutral-900 border-y border-neutral-100 dark:border-neutral-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-sm font-bold mb-4"
          >
            <span>Simple Process</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-5xl font-black tracking-tight text-neutral-900 dark:text-white"
          >
            How it Works
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-lg text-neutral-600 dark:text-neutral-400"
          >
            From raw idea to a complete, maps-linked travel itinerary in three simple steps.
          </motion.p>
        </div>

        <div className="relative">
          {/* Connector Line for Desktop */}
          <div className="hidden lg:block absolute top-1/2 left-4 right-4 h-0.5 bg-neutral-100 dark:bg-neutral-800 -translate-y-1/2 z-0" />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 relative z-10">
            {steps.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.15 }}
                  className="flex flex-col items-center text-center px-4"
                >
                  <div className="relative mb-6">
                    {/* Big Step Number Background */}
                    <span className="absolute -top-10 left-1/2 -translate-x-1/2 text-7xl font-black text-neutral-100 dark:text-neutral-800/40 select-none z-0">
                      {item.step}
                    </span>
                    
                    {/* Icon container */}
                    <div className={`relative z-10 w-20 h-20 rounded-3xl bg-gradient-to-tr ${item.color} flex items-center justify-center text-white shadow-lg hover:rotate-6 transition-transform duration-300`}>
                      <IconComp className="w-9 h-9" />
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold text-neutral-900 dark:text-white mb-3">
                    {item.title}
                  </h3>
                  
                  <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed text-sm max-w-sm">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
