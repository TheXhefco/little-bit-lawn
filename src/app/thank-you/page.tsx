import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle, Phone, Clock, ArrowRight } from "lucide-react";
import { BUSINESS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Quote Request Received",
  description: "Thank you — A Little Bit Of Everything Lawncare will be in touch soon.",
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <section className="min-h-screen bg-cream flex items-center justify-center px-6 pt-24 pb-12">
      <div className="max-w-xl w-full text-center flex flex-col items-center gap-6">
        {/* Icon */}
        <div className="w-20 h-20 bg-lime/20 rounded-full flex items-center justify-center">
          <CheckCircle size={40} className="text-fairway" aria-hidden />
        </div>

        <h1 className="font-display font-bold text-forest text-3xl md:text-4xl leading-tight">
          Quote request received!
        </h1>

        <p className="font-body text-mist text-lg leading-relaxed">
          We&apos;ll get back to you fast — usually the same day. If you need something sooner, give
          us a call.
        </p>

        {/* Call CTA */}
        <a
          href={BUSINESS.phoneHref}
          className="inline-flex items-center gap-3 bg-fairway text-cream font-body font-bold text-base px-7 py-4 rounded-full hover:bg-forest hover:-translate-y-0.5 transition-all duration-200 shadow-card"
        >
          <Phone size={18} aria-hidden />
          {BUSINESS.phone}
        </a>

        {/* Hours */}
        <p className="flex items-center gap-2 font-body text-sm text-mist">
          <Clock size={14} aria-hidden />
          {BUSINESS.hours}
        </p>

        {/* Back home */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-body font-semibold text-fairway hover:text-forest transition-colors mt-2"
        >
          Back to home
          <ArrowRight size={14} aria-hidden />
        </Link>
      </div>
    </section>
  );
}
