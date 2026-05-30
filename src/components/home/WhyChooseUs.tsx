"use client";

import { Clock, BadgeDollarSign, UserCheck, PhoneCall, LucideIcon } from "lucide-react";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WHY_US } from "@/lib/constants";
import { cn } from "@/lib/utils";

const iconMap: Record<string, LucideIcon> = {
  Clock,
  BadgeDollarSign,
  UserCheck,
  PhoneCall,
};

const SIZES = ["lg:col-span-3", "lg:col-span-2", "lg:col-span-2", "lg:col-span-3"];

export function WhyChooseUs() {
  return (
    <section className="bg-sand py-20 lg:py-32" aria-labelledby="why-heading">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Heading — left */}
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="Why Choose Us"
              title="The four things that set us apart."
              id="why-heading"
            />
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-6 font-body text-mist text-base leading-relaxed"
            >
              Our reputation is built one yard at a time — on promises kept and prices that make
              sense. That&apos;s the Lake Wales way.
            </motion.p>
          </div>

          {/* Pillars — 2×2 grid */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {WHY_US.map((pillar, i) => {
                const Icon = iconMap[pillar.icon];
                return (
                  <motion.div
                    key={pillar.title}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-10%" }}
                    transition={{
                      duration: 0.55,
                      delay: i * 0.1,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="bg-cream rounded-2xl p-6 border border-line hover:shadow-[0_12px_40px_rgba(27,58,43,0.10)] hover:-translate-y-1 transition-all duration-300"
                  >
                    <div className="w-11 h-11 bg-lime/15 rounded-xl flex items-center justify-center mb-4">
                      <Icon size={20} className="text-fairway" aria-hidden />
                    </div>
                    <h3 className="font-display font-semibold text-forest text-lg mb-2">
                      {pillar.title}
                    </h3>
                    <p className="font-body text-mist text-sm leading-relaxed">{pillar.body}</p>
                    {pillar.source && (
                      <p className="mt-3 font-body text-xs text-mist/70 italic">
                        Noted by {pillar.source}
                      </p>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
