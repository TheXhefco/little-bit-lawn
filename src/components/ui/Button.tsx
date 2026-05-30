"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import Link from "next/link";
import { forwardRef } from "react";

type Variant = "primary" | "secondary" | "ghost" | "pill";
type Size = "sm" | "md" | "lg";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  href?: string;
  external?: boolean;
  loading?: boolean;
  pulseGlow?: boolean;
}

const base =
  "inline-flex items-center justify-center gap-2 font-body font-semibold tracking-wide transition-all duration-200 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-lime disabled:opacity-50 disabled:pointer-events-none relative overflow-hidden select-none";

const variants: Record<Variant, string> = {
  primary:
    "bg-fairway text-cream rounded-xl border-2 border-transparent hover:bg-forest hover:-translate-y-1 active:translate-y-0 shadow-card hover:shadow-card-hover",
  secondary:
    "bg-transparent text-forest border-2 border-line rounded-xl hover:border-forest hover:bg-forest/5 hover:-translate-y-0.5",
  ghost:
    "bg-transparent text-fairway hover:text-forest hover:underline underline-offset-4",
  pill: "bg-lime text-forest rounded-full border-0 hover:bg-lime/90 hover:-translate-y-1 shadow-card hover:shadow-card-hover font-bold",
};

const sizes: Record<Size, string> = {
  sm: "text-sm px-4 py-2",
  md: "text-base px-6 py-3",
  lg: "text-lg px-8 py-4",
};

const MotionButton = motion.button;

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      href,
      external,
      loading,
      pulseGlow,
      className,
      children,
      ...props
    },
    ref
  ) => {
    const classes = cn(
      base,
      variants[variant],
      sizes[size],
      pulseGlow && "animate-pulse-glow",
      className
    );

    const content = (
      <>
        {/* Liquid lime fill on hover (primary) */}
        {variant === "primary" && (
          <span
            aria-hidden
            className="absolute inset-0 bg-lime translate-y-full transition-transform duration-300 ease-out group-hover:translate-y-0 -z-10"
          />
        )}
        {loading ? (
          <span className="animate-spin w-4 h-4 border-2 border-current border-t-transparent rounded-full" />
        ) : (
          children
        )}
      </>
    );

    if (href) {
      return (
        <Link
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          className={cn(classes, "group")}
        >
          {content}
        </Link>
      );
    }

    return (
      <MotionButton
        ref={ref}
        whileTap={{ scale: 0.97 }}
        className={cn(classes, "group")}
        {...(props as React.ComponentProps<typeof MotionButton>)}
      >
        {content}
      </MotionButton>
    );
  }
);

Button.displayName = "Button";
