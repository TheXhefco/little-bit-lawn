"use client";

import Image from "next/image";
import Link from "next/link";
import { Phone, ChevronDown } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { BUSINESS } from "@/lib/constants";
import { TrustBadges } from "@/components/ui/TrustBadges";

/* Animated grass-blade SVG */
function GrassBlade({ x, delay, height }: { x: number; delay: number; height: number }) {
  return (
    <motion.path
      d={`M${x},100 Q${x - 6},${100 - height * 0.5} ${x},${100 - height}`}
      stroke="#a8e063"
      strokeWidth="2.5"
      fill="none"
      strokeLinecap="round"
      initial={{ pathLength: 0, opacity: 0 }}
      animate={{ pathLength: 1, opacity: 0.6 }}
      transition={{ duration: 1.2, delay, ease: [0.16, 1, 0.3, 1] }}
    />
  );
}

const BLADES = Array.from({ length: 22 }, (_, i) => ({
  x: 5 + i * 4.5,
  delay: 1.2 + i * 0.04,
  height: 15 + Math.sin(i * 0.7) * 12,
}));

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });

  const photoY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);

  const titleWords = ["A little bit", "of everything.", "Done right."];

  return (
    <section
      ref={heroRef}
      className="relative min-h-[95vh] flex items-center overflow-hidden bg-forest"
      aria-label="Hero"
    >
      {/* Background gradient */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 pointer-events-none"
        aria-hidden
      >
        <div className="absolute inset-0 bg-radial-[ellipse_at_30%_50%] from-forest-deep via-forest to-forest" />
        <div className="topo-bg absolute inset-0 opacity-[0.06]" />
      </motion.div>

      {/* Organic blob shape backdrop */}
      <div
        aria-hidden
        className="absolute right-0 top-0 w-[55%] h-full bg-fairway/10 pointer-events-none"
        style={{
          clipPath: "polygon(15% 0%, 100% 0%, 100% 100%, 0% 100%)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-0 items-center pt-28 pb-20 lg:pt-32 lg:pb-24 w-full">
        {/* Left — text (7 cols) */}
        <motion.div
          style={{ y: textY }}
          className="lg:col-span-7 flex flex-col gap-6 z-10"
        >
          {/* Eyebrow */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-body text-xs font-semibold tracking-[0.18em] uppercase text-lime/80"
          >
            Lake Wales, FL · Since 2021
          </motion.p>

          {/* H1 — word-by-word stagger */}
          <h1 className="font-display font-bold leading-[1.05] tracking-tight text-cream">
            {titleWords.map((line, li) => (
              <motion.span
                key={li}
                initial={{ opacity: 0, y: 24, clipPath: "inset(0 0 100% 0)" }}
                animate={{ opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }}
                transition={{
                  duration: 0.7,
                  delay: 0.25 + li * 0.15,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="block text-[clamp(2.4rem,6vw,4.5rem)]"
              >
                {line}
              </motion.span>
            ))}
          </h1>

          {/* Tagline — Fraunces italic */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="font-accent italic text-cream/80 text-xl md:text-2xl max-w-lg leading-relaxed"
          >
            No job is too big or small — landscaping to detailing, we handle it all in Lake Wales.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap gap-3"
          >
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-lime text-forest font-body font-bold text-base px-7 py-3.5 rounded-full hover:bg-lime/90 hover:-translate-y-1 transition-all duration-200 shadow-[0_8px_24px_rgba(168,224,99,0.35)] animate-pulse-glow"
            >
              Get a Free Quote
            </Link>
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center gap-2 bg-transparent text-cream border-2 border-cream/30 font-body font-semibold text-base px-7 py-3.5 rounded-full hover:border-cream/60 hover:bg-cream/5 transition-all duration-200"
            >
              <Phone size={16} aria-hidden />
              {BUSINESS.phone}
            </a>
          </motion.div>

          {/* Trust strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 1.0 }}
          >
            <TrustBadges light className="mt-2" />
          </motion.div>
        </motion.div>

        {/* Right — photo (5 cols) */}
        <motion.div
          style={{ y: photoY }}
          className="lg:col-span-5 relative z-10 lg:pl-8"
          initial={{ opacity: 0, scale: 0.92, x: 40 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <div
            className="relative aspect-[4/5] max-w-sm lg:max-w-none mx-auto"
            style={{
              borderRadius: "60% 40% 30% 70% / 60% 30% 70% 40%",
              overflow: "hidden",
            }}
          >
            <Image
              src="/images/505527815_731526726045404_4643524981036216798_n.jpg"
              alt="Beautiful landscaping project completed by A Little Bit Of Everything Lawncare in Lake Wales, FL"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 768px) 80vw, 40vw"
            />
            {/* Duotone overlay */}
            <div className="absolute inset-0 bg-forest/20 mix-blend-multiply" />
          </div>

          {/* Floating stat chip */}
          <motion.div
            initial={{ opacity: 0, x: -20, y: 20 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.6, delay: 1.1, ease: [0.34, 1.56, 0.64, 1] }}
            className="absolute -bottom-4 -left-4 bg-cream rounded-2xl p-4 shadow-[0_12px_40px_rgba(27,58,43,0.2)] animate-float"
          >
            <p className="font-display font-bold text-forest text-2xl leading-none">5.0★</p>
            <p className="font-body text-mist text-xs mt-0.5">Google Rating</p>
          </motion.div>

          {/* Floating stat chip 2 */}
          <motion.div
            initial={{ opacity: 0, x: 20, y: -20 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.6, delay: 1.2, ease: [0.34, 1.56, 0.64, 1] }}
            className="absolute top-8 -right-4 bg-lime rounded-2xl p-4 shadow-[0_12px_40px_rgba(168,224,99,0.3)]"
          >
            <p className="font-display font-bold text-forest text-lg leading-none">10+</p>
            <p className="font-body text-forest/70 text-xs mt-0.5">Services</p>
          </motion.div>
        </motion.div>
      </div>

      {/* Grass blade SVG — bottom */}
      <div className="absolute bottom-0 inset-x-0 pointer-events-none" aria-hidden>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-16 md:h-24">
          {BLADES.map((b, i) => (
            <GrassBlade key={i} {...b} />
          ))}
        </svg>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-cream/40"
        aria-hidden
      >
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.8, repeat: Infinity }}>
          <ChevronDown size={20} />
        </motion.div>
      </motion.div>
    </section>
  );
}
