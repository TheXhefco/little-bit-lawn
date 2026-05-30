import type { Metadata } from "next";
import { Phone, MapPin, Clock, ExternalLink, Star, ShieldCheck } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { BUSINESS } from "@/lib/constants";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Get a Free Quote",
  description:
    "Request a free quote from A Little Bit Of Everything Lawncare. Serving Lake Wales & Polk County. Call (863) 513-4939. Open 24/7.",
};

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-forest pt-28 pb-16 lg:pt-36 lg:pb-20 relative overflow-hidden">
        <div className="absolute inset-0 topo-bg opacity-[0.07] pointer-events-none" aria-hidden />
        <div className="relative max-w-7xl mx-auto px-6">
          <SectionHeading
            eyebrow="Contact Us"
            title="Get a Free Quote"
            subtitle="Fill out the form and we'll get back to you — usually the same day."
            light
          />
        </div>
      </section>

      {/* Form + Contact card */}
      <section className="bg-cream py-16 lg:py-24" aria-labelledby="form-heading">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Form — 7 cols */}
          <div className="lg:col-span-7">
            <h2 id="form-heading" className="font-display font-semibold text-forest text-2xl mb-8">
              Tell us about your project
            </h2>
            <QuoteForm />
          </div>

          {/* Contact card — 4 cols with 1 gap */}
          <div className="lg:col-span-1 hidden lg:block" aria-hidden />
          <div className="lg:col-span-4 flex flex-col gap-6">
            <div className="bg-sand rounded-2xl p-7 border border-line sticky top-28">
              <h3 className="font-display font-semibold text-forest text-lg mb-5">
                Or reach us directly
              </h3>

              <ul className="flex flex-col gap-4 mb-6">
                <li>
                  <a
                    href={BUSINESS.phoneHref}
                    className="flex items-start gap-3 group"
                  >
                    <Phone size={18} className="text-fairway mt-0.5 shrink-0 group-hover:text-forest transition-colors" aria-hidden />
                    <div>
                      <p className="font-body font-semibold text-charcoal text-sm mb-0.5">Call or text</p>
                      <p className="font-body text-fairway font-semibold text-base group-hover:text-forest transition-colors">
                        {BUSINESS.phone}
                      </p>
                    </div>
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin size={18} className="text-fairway mt-0.5 shrink-0" aria-hidden />
                  <div>
                    <p className="font-body font-semibold text-charcoal text-sm mb-0.5">Address</p>
                    <address className="font-body text-mist text-sm not-italic leading-relaxed">
                      {BUSINESS.address}
                    </address>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock size={18} className="text-fairway mt-0.5 shrink-0" aria-hidden />
                  <div>
                    <p className="font-body font-semibold text-charcoal text-sm mb-0.5">Hours</p>
                    <p className="font-body text-mist text-sm">{BUSINESS.hours}</p>
                  </div>
                </li>
                <li>
                  <a
                    href={BUSINESS.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 group"
                  >
                    <ExternalLink size={18} className="text-fairway shrink-0 group-hover:text-forest transition-colors" aria-hidden />
                    <p className="font-body text-fairway font-semibold text-sm group-hover:text-forest transition-colors">
                      Facebook Page
                    </p>
                  </a>
                </li>
              </ul>

              {/* Trust strip */}
              <div className="flex flex-wrap gap-2 pt-5 border-t border-line">
                <span className="flex items-center gap-1.5 text-xs font-body text-mist bg-cream px-3 py-1.5 rounded-full border border-line">
                  <Star size={11} className="text-lime" aria-hidden />
                  5.0★ Google
                </span>
                <span className="flex items-center gap-1.5 text-xs font-body text-mist bg-cream px-3 py-1.5 rounded-full border border-line">
                  <ShieldCheck size={11} className="text-lime" aria-hidden />
                  BBB A+
                </span>
                <span className="flex items-center gap-1.5 text-xs font-body text-mist bg-cream px-3 py-1.5 rounded-full border border-line">
                  <Clock size={11} className="text-lime" aria-hidden />
                  Open 24/7
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
