"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { TestimonialCard } from "@/components/ui/TestimonialCard";
import { TESTIMONIALS } from "@/lib/constants";
import { Star } from "lucide-react";
import { motion } from "framer-motion";

export function TestimonialsSection() {
  return (
    <section className="bg-cream py-20 lg:py-32" aria-labelledby="reviews-heading">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <SectionHeading
            eyebrow="Testimonials"
            title="Lake Wales loves us."
            subtitle="Two real reviews. Nothing fabricated — just what our customers say."
            id="reviews-heading"
          />

          {/* Google badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
            className="flex flex-col items-center bg-forest rounded-2xl p-6 shadow-card shrink-0 min-w-[140px]"
          >
            <div className="flex gap-0.5 mb-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={14} className="text-lime fill-lime" aria-hidden />
              ))}
            </div>
            <p className="font-display font-bold text-cream text-3xl leading-none">5.0</p>
            <p className="font-body text-cream/60 text-xs mt-1">Google Rating</p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <TestimonialCard {...t} className="h-full" />
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-8 text-center font-body text-mist text-sm"
        >
          Showing all 2 published reviews · Growing local business — honest, not inflated.
        </motion.p>
      </div>
    </section>
  );
}
