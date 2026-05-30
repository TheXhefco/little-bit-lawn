import { Star, ShieldCheck, Clock, Wrench } from "lucide-react";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

const STATS = [
  {
    icon: Star,
    value: 5.0,
    decimals: 1,
    suffix: "★",
    label: "Google Rating",
    sub: "3 verified reviews",
    color: "text-lime",
  },
  {
    icon: ShieldCheck,
    value: null,
    label: "BBB A+ Rated",
    sub: "Better Business Bureau",
    static: "A+",
    color: "text-lime",
  },
  {
    icon: Wrench,
    value: 10,
    suffix: "+",
    label: "Services Offered",
    sub: "One call handles it all",
    color: "text-lime",
  },
  {
    icon: Clock,
    value: null,
    label: "Open 24/7",
    sub: "365 days a year",
    static: "24/7",
    color: "text-lime",
  },
];

export function SocialProofBar() {
  return (
    <section
      className="bg-sand border-y border-line py-10 lg:py-14"
      aria-label="Trust indicators"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-line">
          {STATS.map(({ icon: Icon, value, decimals, suffix, label, sub, static: staticVal, color }) => (
            <div
              key={label}
              className="flex flex-col items-center text-center gap-2 lg:px-8"
            >
              <Icon size={22} className={`${color} mb-1`} aria-hidden />
              <p className="font-display font-bold text-forest text-3xl md:text-4xl leading-none tracking-tight">
                {staticVal ? (
                  staticVal
                ) : (
                  <AnimatedCounter
                    end={value!}
                    decimals={decimals ?? 0}
                    suffix={suffix ?? ""}
                    duration={1600}
                  />
                )}
              </p>
              <p className="font-body font-semibold text-charcoal text-sm">{label}</p>
              <p className="font-body text-mist text-xs">{sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
