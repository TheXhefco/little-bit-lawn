"use client";

import Link from "next/link";
import { Phone } from "lucide-react";
import { motion } from "framer-motion";
import { BUSINESS } from "@/lib/constants";

function GrassBlade({ x, height, delay }: { x: number; height: number; delay: number }) {
  return (
    <motion.path
      d={`M${x},100 Q${x - 5},${100 - height * 0.6} ${x},${100 - height}`}
      stroke="#a8e063"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
      initial={{ pathLength: 0 }}
      whileInView={{ pathLength: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1, delay, ease: [0.16, 1, 0.3, 1] }}
    />
  );
}

const BLADES = Array.from({ length: 28 }, (_, i) => ({
  x: 2 + i * 3.5,
  height: 12 + Math.sin(i * 0.9) * 10,
  delay: i * 0.03,
}));

export function FinalCTABand() {
  return (
    <section
      className="relative bg-forest overflow-hidden py-20 lg:py-28"
      aria-labelledby="cta-heading"
    >
      {/* Topo */}
      <div className="absolute inset-0 topo-bg opacity-[0.06] pointer-events-none" aria-hidden />

      {/* Drifting leaf particles */}
      {[...Array(6)].map((_, i) => (
        <span
          key={i}
          aria-hidden
          className="leaf-particle absolute text-lime/15 pointer-events-none select-none text-2xl"
          style={{
            left: `${10 + i * 15}%`,
            animationDuration: `${7 + i * 1.2}s`,
            animationDelay: `${i * 0.9}s`,
          }}
        >
          ✦
        </span>
      ))}

      <div className="relative max-w-4xl mx-auto px-6 text-center flex flex-col items-center gap-8">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="font-body text-xs font-semibold tracking-[0.18em] uppercase text-lime/70"
        >
          Ready to get started?
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
          id="cta-heading"
          className="font-display font-bold text-cream text-4xl md:text-5xl lg:text-6xl leading-tight tracking-tight"
        >
          Got a project?{" "}
          <span className="text-lime">Let&apos;s handle it.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="font-accent italic text-cream/70 text-xl max-w-md"
        >
          No job too big or small. Lake Wales, FL. Open 24/7.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="flex flex-wrap gap-4 justify-center"
        >
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-lime text-forest font-body font-bold text-base px-8 py-4 rounded-full hover:bg-lime/90 hover:-translate-y-1 transition-all duration-200 shadow-[0_8px_24px_rgba(168,224,99,0.35)] animate-pulse-glow"
          >
            Get a Free Quote
          </Link>
          <a
            href={BUSINESS.phoneHref}
            className="inline-flex items-center gap-2 bg-transparent text-cream border-2 border-cream/30 font-body font-semibold text-base px-8 py-4 rounded-full hover:border-cream/60 hover:bg-cream/5 transition-all duration-200"
          >
            <Phone size={16} aria-hidden />
            {BUSINESS.phone}
          </a>
        </motion.div>
      </div>

      {/* Grass bottom */}
      <div className="absolute bottom-0 inset-x-0 pointer-events-none" aria-hidden>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-14">
          {BLADES.map((b, i) => (
            <GrassBlade key={i} {...b} />
          ))}
        </svg>
      </div>
    </section>
  );
}
