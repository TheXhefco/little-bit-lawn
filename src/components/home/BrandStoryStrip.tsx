"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { BUSINESS } from "@/lib/constants";
import { ArrowRight, CheckCircle } from "lucide-react";

const POINTS = [
  "Owner-operated — Bradley handles every job personally",
  "Fair, honest pricing with no hidden fees",
  "Serving Lake Wales & Polk County since 2021",
  "A range of services that no single competitor can match",
];

export function BrandStoryStrip() {
  return (
    <section
      className="relative bg-sand py-20 lg:py-32 overflow-hidden"
      aria-labelledby="story-heading"
    >
      {/* Topo background */}
      <div className="absolute inset-0 topo-bg opacity-40 pointer-events-none" aria-hidden />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Photo — 5 cols, offset left */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-15%" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative"
          >
            <div
              className="relative aspect-[3/4] max-w-xs mx-auto lg:max-w-none"
              style={{
                borderRadius: "40% 60% 55% 45% / 45% 40% 60% 55%",
                overflow: "hidden",
              }}
            >
              <Image
                src="/images/342974015_1660613804379109_8140443823524511965_n.jpg"
                alt="A Little Bit Of Everything Lawncare team hauling yard waste after a whole-yard cleanup"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 80vw, 40vw"
              />
              <div className="absolute inset-0 bg-forest/15 mix-blend-multiply" />
            </div>

            {/* Decorative contour line */}
            <svg
              aria-hidden
              className="absolute -bottom-8 -right-8 w-48 h-48 opacity-20 pointer-events-none"
              viewBox="0 0 200 200"
            >
              <circle cx="100" cy="100" r="90" fill="none" stroke="#2e7d4f" strokeWidth="1.5" className="stroke-draw is-visible" />
              <circle cx="100" cy="100" r="65" fill="none" stroke="#2e7d4f" strokeWidth="1.5" className="stroke-draw is-visible" style={{ animationDelay: "0.3s" }} />
              <circle cx="100" cy="100" r="38" fill="none" stroke="#2e7d4f" strokeWidth="1.5" className="stroke-draw is-visible" style={{ animationDelay: "0.6s" }} />
            </svg>
          </motion.div>

          {/* 1-col gap — intentional dead air */}
          <div className="hidden lg:block lg:col-span-1" aria-hidden />

          {/* Text — 6 cols */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-15%" }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col gap-6"
          >
            <SectionHeading
              eyebrow="About Us"
              title="We're your neighbors, not a franchise."
              id="story-heading"
            />

            <p className="font-body text-mist text-lg leading-relaxed">
              {BUSINESS.owner} started{" "}
              <span className="font-semibold text-charcoal">A Little Bit Of Everything</span> in
              June 2021 with a simple idea: do whatever your property needs, show up when you say
              you will, and charge a fair price. No corporate script. No bait-and-switch.
            </p>

            <p className="font-accent italic text-forest text-xl leading-relaxed">
              &ldquo;No job is too big or small — we mean that literally.&rdquo;
            </p>

            <ul className="flex flex-col gap-3">
              {POINTS.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <CheckCircle size={18} className="text-fairway mt-0.5 shrink-0" aria-hidden />
                  <span className="font-body text-charcoal text-base">{point}</span>
                </li>
              ))}
            </ul>

            <Button href="/about" variant="primary" size="md" className="self-start mt-2">
              Meet Bradley
              <ArrowRight size={16} aria-hidden />
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
