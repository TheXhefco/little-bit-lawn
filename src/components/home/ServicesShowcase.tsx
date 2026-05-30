import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { Button } from "@/components/ui/Button";
import { SERVICES } from "@/lib/constants";
import { ArrowRight } from "lucide-react";

export function ServicesShowcase() {
  return (
    <section
      className="bg-cream py-20 lg:py-32 overflow-hidden"
      aria-labelledby="services-heading"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <SectionHeading
            eyebrow="What We Do"
            title="One call. Everything handled."
            subtitle="From lawn care to car detailing — if it's on your property, we've got it."
            id="services-heading"
          />
          <Button href="/services" variant="secondary" size="md" className="shrink-0 hidden lg:flex">
            See all services
            <ArrowRight size={16} aria-hidden />
          </Button>
        </div>

        {/* Asymmetric bento grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-5">
          {/* Featured large — Car Detailing (new) */}
          <div className="sm:col-span-2 lg:col-span-2">
            <ServiceCard
              {...(SERVICES.find((s) => s.slug === "car-detailing")!)}
              size="lg"
              className="h-full min-h-[220px]"
            />
          </div>

          {/* Landscaping — medium */}
          <div className="lg:col-span-1">
            <ServiceCard
              {...(SERVICES.find((s) => s.slug === "landscaping")!)}
              size="md"
              className="h-full"
            />
          </div>

          {/* Lawn care — medium */}
          <div className="lg:col-span-1">
            <ServiceCard
              {...(SERVICES.find((s) => s.slug === "lawn-care")!)}
              size="md"
              className="h-full"
            />
          </div>

          {/* Remaining 6 services — small */}
          {SERVICES.filter(
            (s) =>
              !["car-detailing", "landscaping", "lawn-care"].includes(s.slug)
          ).map((service) => (
            <div key={service.slug} className="lg:col-span-1">
              <ServiceCard {...service} size="sm" className="h-full" />
            </div>
          ))}
        </div>

        {/* Mobile CTA */}
        <div className="mt-8 flex justify-center lg:hidden">
          <Button href="/services" variant="secondary" size="md">
            See all services
            <ArrowRight size={16} aria-hidden />
          </Button>
        </div>
      </div>
    </section>
  );
}
