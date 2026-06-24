"use client";

import React from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import Image from "next/image";

const testimonialsData = [
  {
    name: "Sophia Martinez",
    role: "Adventure Blogger",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop",
    quote: "Planning trips used to take me days of opening 20 tabs. This AI planner did it in under a minute! The day-to-day itinerary was surprisingly accurate and included hidden local gems.",
    rating: 5,
  },
  {
    name: "Alex Johnson",
    role: "Family Traveler",
    image: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200&auto=format&fit=crop",
    quote: "I planned our family trip to Japan using the 'Family' filter. The recommendations for kid-friendly stops combined with restaurant suggestions made our journey entirely stress-free.",
    rating: 5,
  },
  {
    name: "Marcus Vance",
    role: "Solo Backpacker",
    image: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?q=80&w=200&auto=format&fit=crop",
    quote: "The Serp API image integration is brilliant. Being able to visualize the hotels and locations right in the itinerary made it so easy to book. Highly recommended for any traveler!",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-gradient-to-b from-neutral-50/50 to-transparent dark:from-neutral-950/20 dark:to-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-sm font-bold mb-4"
          >
            <span>Customer Stories</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-5xl font-black tracking-tight text-neutral-900 dark:text-white"
          >
            Loved by Travelers Worldwide
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonialsData.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative bg-white dark:bg-neutral-900/40 rounded-3xl p-8 border border-neutral-100 dark:border-neutral-800/80 shadow-sm flex flex-col justify-between"
            >
              {/* Quote Icon overlay */}
              <Quote className="absolute right-6 top-6 w-12 h-12 text-neutral-100 dark:text-neutral-800/30 -z-0 pointer-events-none" />

              <div className="relative z-10">
                <div className="flex gap-1 mb-4">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>

                <p className="text-neutral-600 dark:text-neutral-400 text-sm leading-relaxed mb-6 italic">
                  &quot;{item.quote}&quot;
                </p>
              </div>

              <div className="flex items-center gap-4 relative z-10 border-t border-neutral-100 dark:border-neutral-800/80 pt-6">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border border-neutral-200 dark:border-neutral-700">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-bold text-neutral-900 dark:text-white text-base">
                    {item.name}
                  </h4>
                  <p className="text-xs text-neutral-500 dark:text-neutral-500">
                    {item.role}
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
