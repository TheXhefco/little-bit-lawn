import type { Metadata } from "next";
import { HeroSection } from "@/components/home/HeroSection";
import { SocialProofBar } from "@/components/home/SocialProofBar";
import { ServicesShowcase } from "@/components/home/ServicesShowcase";
import { MarqueeRibbon } from "@/components/ui/MarqueeRibbon";
import { BrandStoryStrip } from "@/components/home/BrandStoryStrip";
import { BeforeAfterShowcase } from "@/components/home/BeforeAfterShowcase";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { ServiceAreaMap } from "@/components/home/ServiceAreaMap";
import { FinalCTABand } from "@/components/home/FinalCTABand";

export const metadata: Metadata = {
  title: "A Little Bit Of Everything Lawncare | Lake Wales, FL",
  description:
    "Professional landscaping, lawn care, pressure washing, sod installation & more in Lake Wales, FL. Owner-operated, open 24/7. 5.0★ Google. Call (863) 513-4939.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <SocialProofBar />
      <ServicesShowcase />
      <MarqueeRibbon dark />
      <BrandStoryStrip />
      <BeforeAfterShowcase />
      <WhyChooseUs />
      <TestimonialsSection />
      <ServiceAreaMap />
      <FinalCTABand />
    </>
  );
}
