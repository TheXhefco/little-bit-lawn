import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { SERVICES, BUSINESS } from "@/lib/constants";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FinalCTABand } from "@/components/home/FinalCTABand";
import { TrustBadges } from "@/components/ui/TrustBadges";
import { CheckCircle, ArrowLeft, Phone } from "lucide-react";
import {
  Sprout, Scissors, Droplets, Layers, Mountain, Square,
  TreePine, Trash2, Truck, Car, LucideIcon
} from "lucide-react";
import { Accordion } from "@/components/ui/Accordion";

const iconMap: Record<string, LucideIcon> = {
  Sprout, Scissors, Droplets, Layers, Mountain, Square,
  TreePine, Trash2, Truck, Car,
};

export async function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) return {};
  return {
    title: service.name,
    description: `${service.description} Serving Lake Wales & Polk County. Call ${BUSINESS.phone}.`,
  };
}

const FAQ_MAP: Record<string, { id: string; question: string; answer: string }[]> = {
  "lawn-care": [
    {
      id: "1",
      question: "How often should I mow my lawn in Florida?",
      answer:
        "In Florida's warm climate, most lawns need mowing every 7–14 days during the growing season (spring through fall) and every 3–4 weeks in winter. We'll recommend the right schedule for your specific grass type.",
    },
    {
      id: "2",
      question: "Do you offer recurring maintenance plans?",
      answer:
        "Yes — we offer weekly, biweekly, and monthly maintenance plans. Call us or fill out the quote form to get pricing for your property size.",
    },
  ],
  "pressure-washing": [
    {
      id: "1",
      question: "Will pressure washing damage my driveway or siding?",
      answer:
        "When done correctly, no. We use the appropriate pressure level for each surface — lower pressure for vinyl siding, higher for concrete. We always assess the surface before we start.",
    },
    {
      id: "2",
      question: "How long does it take?",
      answer:
        "A standard driveway takes 1–2 hours. Whole-house exterior wash typically runs 3–5 hours depending on size and grime level.",
    },
  ],
};

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) notFound();

  const Icon = iconMap[service.icon] ?? Sprout;
  const faqs = FAQ_MAP[slug] ?? [];

  return (
    <>
      {/* Hero */}
      <section className="relative bg-forest pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden">
        <div className="absolute inset-0 topo-bg opacity-[0.07] pointer-events-none" aria-hidden />
        <div className="relative max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-body font-semibold text-cream/60 hover:text-lime transition-colors w-fit"
            >
              <ArrowLeft size={14} aria-hidden />
              All Services
            </Link>

            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-lime/20 rounded-2xl flex items-center justify-center">
                <Icon size={26} className="text-lime" aria-hidden />
              </div>
              {"isNew" in service && service.isNew && (
                <span className="bg-clay text-cream text-xs font-semibold font-body px-3 py-1 rounded-full uppercase tracking-wide">
                  Now Offering
                </span>
              )}
            </div>

            <SectionHeading eyebrow="Service" title={service.name} light />

            <p className="font-body text-cream/75 text-lg leading-relaxed max-w-xl">
              {service.description}
            </p>

            <div className="flex flex-wrap gap-3 mt-2">
              <Link
                href={`/contact?service=${service.slug}`}
                className="bg-lime text-forest font-body font-bold px-7 py-3.5 rounded-full hover:bg-lime/90 hover:-translate-y-0.5 transition-all duration-200"
              >
                Request this service
              </Link>
              <a
                href={BUSINESS.phoneHref}
                className="flex items-center gap-2 border-2 border-cream/30 text-cream font-body font-semibold px-7 py-3.5 rounded-full hover:border-cream/60 hover:bg-cream/5 transition-all duration-200"
              >
                <Phone size={15} aria-hidden />
                {BUSINESS.phone}
              </a>
            </div>
          </div>

          {/* Photo */}
          <div className="lg:col-span-5 hidden lg:block">
            <div
              className="relative aspect-[4/3] overflow-hidden"
              style={{ borderRadius: "40% 60% 55% 45% / 45% 40% 60% 55%" }}
            >
              <Image
                src={service.image}
                alt={service.name}
                fill
                className="object-cover"
                sizes="40vw"
                priority
              />
              <div className="absolute inset-0 bg-forest/20 mix-blend-multiply" />
            </div>
          </div>
        </div>
      </section>

      {/* Detail */}
      <section className="bg-cream py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Use cases */}
          <div className="lg:col-span-5">
            <h2 className="font-display font-semibold text-forest text-2xl mb-6">
              Common use cases
            </h2>
            <ul className="flex flex-col gap-3">
              {service.useCases.map((uc) => (
                <li key={uc} className="flex items-start gap-3">
                  <CheckCircle size={18} className="text-fairway mt-0.5 shrink-0" aria-hidden />
                  <span className="font-body text-charcoal text-base">{uc}</span>
                </li>
              ))}
            </ul>

            <div className="mt-10">
              <TrustBadges />
            </div>
          </div>

          {/* FAQs */}
          {faqs.length > 0 && (
            <div className="lg:col-span-7">
              <h2 className="font-display font-semibold text-forest text-2xl mb-6">
                Frequently asked questions
              </h2>
              <Accordion items={faqs} />
            </div>
          )}

          {/* CTA if no FAQs */}
          {faqs.length === 0 && (
            <div className="lg:col-span-7 bg-sand rounded-2xl p-8 flex flex-col gap-4 border border-line">
              <p className="font-accent italic text-forest text-xl">
                &ldquo;Have questions about {service.name.toLowerCase()}? We&apos;re available 24/7 — just call.&rdquo;
              </p>
              <a
                href={BUSINESS.phoneHref}
                className="self-start flex items-center gap-2 bg-fairway text-cream font-body font-bold px-6 py-3 rounded-xl hover:bg-forest transition-colors"
              >
                <Phone size={15} aria-hidden />
                {BUSINESS.phone}
              </a>
            </div>
          )}
        </div>
      </section>

      <FinalCTABand />
    </>
  );
}
