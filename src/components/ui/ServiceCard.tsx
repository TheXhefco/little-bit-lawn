"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  Sprout, Scissors, Droplets, Layers, Mountain, Square,
  TreePine, Trash2, Truck, Car, ArrowRight, LucideIcon
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Sprout, Scissors, Droplets, Layers, Mountain, Square,
  TreePine, Trash2, Truck, Car,
};

interface ServiceCardProps {
  slug: string;
  name: string;
  tagline: string;
  icon: string;
  isNew?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function ServiceCard({
  slug,
  name,
  tagline,
  icon,
  isNew,
  size = "md",
  className,
}: ServiceCardProps) {
  const Icon = iconMap[icon] ?? Sprout;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -6 }}
      className={cn(
        "group relative bg-cream rounded-2xl border border-line overflow-hidden cursor-pointer",
        "transition-shadow duration-300 hover:shadow-[0_20px_60px_rgba(27,58,43,0.16)]",
        size === "lg" && "p-8",
        size === "md" && "p-6",
        size === "sm" && "p-5",
        className
      )}
    >
      {/* Accent stroke border draw on hover */}
      <span
        aria-hidden
        className="absolute inset-0 rounded-2xl border-2 border-lime scale-[1.02] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
      />

      {isNew && (
        <span className="absolute top-4 right-4 bg-clay text-cream text-xs font-semibold font-body px-3 py-1 rounded-full uppercase tracking-wide">
          New
        </span>
      )}

      <div
        className={cn(
          "flex items-center justify-center rounded-xl bg-forest/5 group-hover:bg-lime/20 transition-colors duration-300 mb-4",
          size === "lg" ? "w-16 h-16" : "w-12 h-12"
        )}
      >
        <Icon
          size={size === "lg" ? 28 : 22}
          className="text-fairway group-hover:text-forest transition-colors duration-300"
          aria-hidden
        />
      </div>

      <h3
        className={cn(
          "font-display font-semibold text-forest mb-1 leading-tight",
          size === "lg" ? "text-xl" : "text-base"
        )}
      >
        {name}
      </h3>
      <p className="font-body text-mist text-sm leading-relaxed mb-4">{tagline}</p>

      <Link
        href={`/services/${slug}`}
        className="inline-flex items-center gap-1 text-sm font-semibold font-body text-fairway group-hover:text-forest transition-colors duration-200"
        aria-label={`Learn more about ${name}`}
      >
        Learn more
        <ArrowRight
          size={14}
          className="translate-x-0 group-hover:translate-x-1 transition-transform duration-200"
          aria-hidden
        />
      </Link>
    </motion.div>
  );
}
