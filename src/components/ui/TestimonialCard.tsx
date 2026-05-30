"use client";

import { useState } from "react";
import { Star, ChevronDown, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

interface TestimonialCardProps {
  name: string;
  meta: string;
  rating: number;
  text: string;
  ownerReply?: string;
  badge?: string;
  className?: string;
}

export function TestimonialCard({
  name,
  meta,
  rating,
  text,
  ownerReply,
  badge,
  className,
}: TestimonialCardProps) {
  const [replyOpen, setReplyOpen] = useState(false);

  return (
    <div
      className={cn(
        "bg-cream rounded-2xl border border-line p-6 md:p-8 flex flex-col gap-4",
        "shadow-[0_12px_40px_rgba(27,58,43,0.07)] hover:shadow-[0_20px_60px_rgba(27,58,43,0.12)] transition-shadow duration-300",
        className
      )}
    >
      {/* Stars */}
      <div className="flex gap-1" aria-label={`${rating} out of 5 stars`}>
        {Array.from({ length: rating }).map((_, i) => (
          <Star key={i} size={16} className="text-lime fill-lime" aria-hidden />
        ))}
      </div>

      {badge && (
        <span className="inline-block self-start bg-fairway/10 text-fairway text-xs font-semibold font-body px-3 py-1 rounded-full">
          {badge}
        </span>
      )}

      {/* Pull quote — grows to fill available space, pushing reviewer to bottom */}
      <blockquote className="font-accent italic text-xl md:text-2xl text-forest leading-relaxed flex-1">
        &ldquo;{text}&rdquo;
      </blockquote>

      {/* Reviewer */}
      <div className="flex items-center gap-3 mt-auto">
        <div className="w-10 h-10 rounded-full bg-forest/10 flex items-center justify-center font-display font-bold text-forest text-sm">
          {name.charAt(0)}
        </div>
        <div>
          <p className="font-body font-semibold text-charcoal text-sm">{name}</p>
          <p className="font-body text-mist text-xs">{meta}</p>
        </div>
        {/* Google G badge */}
        <span className="ml-auto text-xs font-semibold font-body text-mist bg-sand px-2 py-1 rounded-md">
          Google
        </span>
      </div>

      {/* Owner reply toggle */}
      {ownerReply && (
        <div className="border-t border-line pt-4">
          <button
            onClick={() => setReplyOpen((v) => !v)}
            className="flex items-center gap-2 text-sm font-semibold font-body text-fairway hover:text-forest transition-colors"
            aria-expanded={replyOpen}
          >
            <MessageCircle size={14} aria-hidden />
            Owner&apos;s reply
            <ChevronDown
              size={14}
              className={cn("transition-transform duration-300", replyOpen && "rotate-180")}
              aria-hidden
            />
          </button>

          <AnimatePresence>
            {replyOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden"
              >
                <p className="mt-3 font-body text-sm text-mist leading-relaxed pl-4 border-l-2 border-lime">
                  {ownerReply}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
