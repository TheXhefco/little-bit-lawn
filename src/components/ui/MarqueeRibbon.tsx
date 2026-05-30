import { Leaf } from "lucide-react";
import { cn } from "@/lib/utils";

const ITEMS = [
  "Landscaping",
  "Lawn Care",
  "Pressure Washing",
  "Sod Installation",
  "Grade Work",
  "Specialty Concrete",
  "Tree Removal",
  "Whole-Yard Cleanup",
  "Hauling & Junk Removal",
  "Car Detailing",
];

interface MarqueeRibbonProps {
  dark?: boolean;
  className?: string;
}

export function MarqueeRibbon({ dark, className }: MarqueeRibbonProps) {
  const doubled = [...ITEMS, ...ITEMS];

  return (
    <div
      aria-hidden
      className={cn(
        "overflow-hidden py-4 border-y",
        dark
          ? "bg-forest border-cream/10"
          : "bg-sand border-line",
        className
      )}
    >
      <div className="flex animate-marquee whitespace-nowrap">
        {doubled.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-3 px-6">
            <Leaf
              size={14}
              className={dark ? "text-lime" : "text-fairway"}
              aria-hidden
            />
            <span
              className={cn(
                "font-accent italic text-base",
                dark ? "text-cream/80" : "text-forest"
              )}
            >
              {item}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
