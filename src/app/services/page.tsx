import type { Metadata } from "next";
import { SERVICES } from "@/lib/constants";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { MarqueeRibbon } from "@/components/ui/MarqueeRibbon";
import { FinalCTABand } from "@/components/home/FinalCTABand";
import { TrustBadges } from "@/components/ui/TrustBadges";
import Link from "next/link";
import { Phone } from "lucide-react";
import { BUSINESS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Services",
  description:
    "All 10 property services from A Little Bit Of Everything Lawncare — landscaping, lawn care, pressure washing, sod, tree removal, concrete, hauling, car detailing. Lake Wales, FL.",
};

const GROUPS = [
  { key: "outdoor", label: "Outdoor & Lawn" },
  { key: "surfaces", label: "Surfaces & Structures" },
  { key: "hauling", label: "Hauling & Extras" },
] as const;

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-forest pt-28 pb-16 lg:pt-36 lg:pb-20 relative overflow-hidden">
        <div className="absolute inset-0 topo-bg opacity-[0.07] pointer-events-none" aria-hidden />
        <div className="relative max-w-7xl mx-auto px-6">
          <SectionHeading
            eyebrow="Our Services"
            title="A little bit of everything — literally."
            subtitle="10 services under one roof. Whatever your property needs, we handle it."
            light
          />
          <div className="mt-8">
            <TrustBadges light />
          </div>
        </div>
      </section>

      <MarqueeRibbon />

      {/* Service groups */}
      {GROUPS.map(({ key, label }) => {
        const group = SERVICES.filter((s) => s.group === key);
        return (
          <section key={key} className="bg-cream py-16 lg:py-24" aria-labelledby={`group-${key}`}>
            <div className="max-w-7xl mx-auto px-6">
              <h2
                id={`group-${key}`}
                className="font-display font-semibold text-mist text-sm uppercase tracking-widest mb-8 border-b border-line pb-4"
              >
                {label}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {group.map((service) => (
                  <ServiceCard key={service.slug} {...service} size="md" className="h-full" />
                ))}
              </div>
            </div>
          </section>
        );
      })}

      {/* Not sure band */}
      <section className="bg-sand py-16 border-y border-line">
        <div className="max-w-3xl mx-auto px-6 text-center flex flex-col items-center gap-5">
          <h2 className="font-display font-bold text-forest text-2xl md:text-3xl">
            Not sure what you need?
          </h2>
          <p className="font-body text-mist text-lg">
            Give us a call or request a free assessment. We&apos;ll walk your property and tell you
            exactly what it needs — no pressure, no commitment.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link
              href="/contact"
              className="bg-fairway text-cream font-body font-bold px-7 py-3.5 rounded-full hover:bg-forest hover:-translate-y-0.5 transition-all duration-200"
            >
              Request Free Assessment
            </Link>
            <a
              href={BUSINESS.phoneHref}
              className="flex items-center gap-2 bg-transparent text-forest border-2 border-line font-body font-semibold px-7 py-3.5 rounded-full hover:border-forest transition-colors"
            >
              <Phone size={15} aria-hidden />
              {BUSINESS.phone}
            </a>
          </div>
        </div>
      </section>

      <FinalCTABand />
    </>
  );
}
