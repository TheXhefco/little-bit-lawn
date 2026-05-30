import type { Metadata } from "next";
import Link from "next/link";
import { Star, ExternalLink, ShieldCheck } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TestimonialCard } from "@/components/ui/TestimonialCard";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { FinalCTABand } from "@/components/home/FinalCTABand";
import { TESTIMONIALS, BUSINESS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Reviews & Testimonials",
  description:
    "5.0 Google rating · BBB A+ · Real customer reviews for A Little Bit Of Everything Lawncare LLC in Lake Wales, FL. Honest, unmanufactured social proof.",
};

export default function ReviewsPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-forest pt-28 pb-16 lg:pt-36 lg:pb-20 relative overflow-hidden">
        <div className="absolute inset-0 topo-bg opacity-[0.07] pointer-events-none" aria-hidden />
        <div className="relative max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-start lg:items-end gap-10">
          <SectionHeading
            eyebrow="Reviews & Testimonials"
            title="Lake Wales customers speak for us."
            subtitle="Every review below is real — no fabrication, no inflation. Just what our customers say."
            light
          />

          {/* Rating callout */}
          <div className="flex gap-4 shrink-0">
            <div className="flex flex-col items-center bg-lime/15 rounded-2xl px-8 py-6 border border-lime/20 text-center">
              <div className="flex gap-0.5 mb-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={14} className="text-lime fill-lime" aria-hidden />
                ))}
              </div>
              <AnimatedCounter
                end={5.0}
                decimals={1}
                className="font-display font-bold text-cream text-4xl leading-none"
              />
              <p className="font-body text-cream/60 text-xs mt-1">Google Rating</p>
            </div>

            <div className="flex flex-col items-center bg-cream/10 rounded-2xl px-8 py-6 border border-cream/10 text-center">
              <ShieldCheck size={22} className="text-lime mb-2" aria-hidden />
              <p className="font-display font-bold text-cream text-4xl leading-none">A+</p>
              <p className="font-body text-cream/60 text-xs mt-1">BBB Rating</p>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="bg-cream py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-6 flex flex-col gap-6">
          {TESTIMONIALS.map((t) => (
            <TestimonialCard key={t.id} {...t} />
          ))}

          {/* Honest note */}
          <div className="bg-sand rounded-2xl p-6 border border-line">
            <p className="font-body text-mist text-sm leading-relaxed">
              <strong className="text-charcoal">A growing local business.</strong> We currently have
              3 Google reviews — all 5★. We don&apos;t fabricate reviews or list testimonials we
              haven&apos;t earned. As our customer base grows, so will our review count. The two
              published above represent the customers who wrote about us publicly.
            </p>
          </div>
        </div>
      </section>

      {/* Leave a review + CTA */}
      <section className="bg-sand py-14 border-y border-line">
        <div className="max-w-3xl mx-auto px-6 text-center flex flex-col items-center gap-5">
          <h2 className="font-display font-bold text-forest text-2xl">
            Had a great experience? Let others know.
          </h2>
          <p className="font-body text-mist text-base">
            Your honest review helps other Lake Wales homeowners find a team they can trust.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <a
              href={BUSINESS.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-fairway text-cream font-body font-bold px-6 py-3 rounded-full hover:bg-forest transition-colors"
            >
              Leave a Google Review
              <ExternalLink size={14} aria-hidden />
            </a>
            <a
              href={BUSINESS.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border-2 border-line text-charcoal font-body font-semibold px-6 py-3 rounded-full hover:border-forest transition-colors"
            >
              View on Facebook
              <ExternalLink size={14} aria-hidden />
            </a>
          </div>
        </div>
      </section>

      <FinalCTABand />
    </>
  );
}
