import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TrustBadges } from "@/components/ui/TrustBadges";
import { FinalCTABand } from "@/components/home/FinalCTABand";
import { BUSINESS } from "@/lib/constants";
import { CheckCircle, Phone, MapPin, Leaf } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet Bradley V. Church, owner of A Little Bit Of Everything Lawncare LLC. Founded June 2021 in Lake Wales, FL. Owner-operated, 5.0★ Google, BBB A+.",
};

const VALUES = [
  {
    icon: CheckCircle,
    title: "Reliability",
    body: "We show up when we say we will — no cancellations, no excuses. Your schedule matters.",
  },
  {
    icon: Leaf,
    title: "Honesty",
    body: "The price we quote is the price you pay. No bait-and-switch, no last-minute add-ons.",
  },
  {
    icon: MapPin,
    title: "Range",
    body: "10 services under one roof means you only need one call — and one trusted team.",
  },
  {
    icon: Phone,
    title: "Local Pride",
    body: "Lake Wales is our home. We take care of this community like it's our own yard.",
  },
];

const TIMELINE = [
  { year: "June 2021", label: "Founded", desc: "Bradley launches ALBOE Lawncare in Lake Wales, FL." },
  { year: "2022", label: "Growing", desc: "Expanded services list — sod, grade work, specialty concrete added." },
  { year: "2023", label: "5.0★", desc: "Earned a perfect 5.0-star Google rating and BBB A+ designation." },
  { year: "2024", label: "Car Detailing", desc: "Newest service added — bringing ALBOE's range to 10 offerings." },
  { year: "2025+", label: "Still growing", desc: "Serving more of Polk County every season." },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-forest pt-28 pb-16 lg:pt-36 lg:pb-20 relative overflow-hidden">
        <div className="absolute inset-0 topo-bg opacity-[0.07] pointer-events-none" aria-hidden />
        <div className="relative max-w-7xl mx-auto px-6">
          <SectionHeading
            eyebrow="About Us"
            title="Meet the people behind the work."
            subtitle={`${BUSINESS.owner} founded this business to do one thing well: show up, do the work, and charge a fair price.`}
            light
          />
        </div>
      </section>

      {/* Story + Photo */}
      <section className="bg-cream py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Photo */}
          <div className="lg:col-span-5">
            <div
              className="relative aspect-[3/4] max-w-xs mx-auto lg:max-w-none overflow-hidden"
              style={{ borderRadius: "40% 60% 55% 45% / 45% 40% 60% 55%" }}
            >
              <Image
                src="/images/482209038_663414499523294_4960456881667236589_n.jpg"
                alt="Beautiful landscaping installation by A Little Bit Of Everything Lawncare, Lake Wales FL"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 80vw, 40vw"
              />
              <div className="absolute inset-0 bg-forest/10 mix-blend-multiply" />
            </div>
          </div>

          <div className="lg:col-span-1" aria-hidden />

          {/* Story */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <SectionHeading
              eyebrow="Our Story"
              title="We're your neighbors, not a franchise."
            />
            <p className="font-body text-mist text-lg leading-relaxed">
              {BUSINESS.owner} started A Little Bit Of Everything Lawncare on June 17, 2021, with
              nothing but a truck, a trailer, and a commitment to honest work. The name isn&apos;t
              clever branding — it&apos;s the literal truth. Landscaping, pressure washing, concrete,
              detailing — whatever your property needs, one call handles it.
            </p>
            <p className="font-accent italic text-forest text-xl leading-relaxed">
              &ldquo;No job is too big or small. That&apos;s the promise and the reality.&rdquo;
            </p>
            <p className="font-body text-mist text-base leading-relaxed">
              In four years, ALBOE has earned a perfect 5.0-star Google rating, an A+ BBB score, and
              a growing roster of Lake Wales homeowners who call Bradley back every season. No
              corporate overhead. No franchise fees passed to customers. Just a local crew that
              shows up.
            </p>
            <div className="flex gap-3 pt-2 flex-wrap">
              <Link
                href="/contact"
                className="bg-fairway text-cream font-body font-bold px-7 py-3.5 rounded-full hover:bg-forest hover:-translate-y-0.5 transition-all"
              >
                Get a Free Quote
              </Link>
              <a
                href={BUSINESS.phoneHref}
                className="flex items-center gap-2 border-2 border-line text-charcoal font-body font-semibold px-7 py-3.5 rounded-full hover:border-forest transition-colors"
              >
                <Phone size={15} aria-hidden />
                {BUSINESS.phone}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-sand py-20 lg:py-28" aria-labelledby="values-heading">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            eyebrow="What We Believe"
            title="Four values that define everything we do."
            align="center"
            className="mb-12 items-center"
            id="values-heading"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map(({ icon: Icon, title, body }) => (
              <div
                key={title}
                className="bg-cream rounded-2xl p-6 border border-line hover:shadow-[0_12px_40px_rgba(27,58,43,0.10)] hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-11 h-11 bg-lime/15 rounded-xl flex items-center justify-center mb-4">
                  <Icon size={20} className="text-fairway" aria-hidden />
                </div>
                <h3 className="font-display font-semibold text-forest text-lg mb-2">{title}</h3>
                <p className="font-body text-mist text-sm leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-cream py-20 lg:py-28" aria-labelledby="timeline-heading">
        <div className="max-w-4xl mx-auto px-6">
          <SectionHeading
            eyebrow="Our Journey"
            title="From 2021 to today."
            align="center"
            className="mb-12 items-center"
            id="timeline-heading"
          />
          <ol className="relative border-l-2 border-lime/30 pl-8 flex flex-col gap-8">
            {TIMELINE.map((item, i) => (
              <li key={item.year} className="relative">
                <span className="absolute -left-[41px] w-4 h-4 bg-lime rounded-full border-4 border-cream mt-1.5" />
                <p className="font-body text-xs font-semibold text-fairway uppercase tracking-widest mb-1">
                  {item.year}
                </p>
                <h3 className="font-display font-semibold text-forest text-lg mb-1">{item.label}</h3>
                <p className="font-body text-mist text-base leading-relaxed">{item.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Service area recap */}
      <section className="bg-sand py-14 border-y border-line">
        <div className="max-w-4xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="font-display font-bold text-forest text-xl mb-1">{BUSINESS.serviceArea}</p>
            <p className="font-body text-mist text-sm">{BUSINESS.hours}</p>
          </div>
          <TrustBadges />
        </div>
      </section>

      <FinalCTABand />
    </>
  );
}
