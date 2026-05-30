import { Star, ShieldCheck, Clock, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import { BUSINESS } from "@/lib/constants";

interface TrustBadgesProps {
  className?: string;
  light?: boolean;
}

const badges = [
  { icon: Star, label: `${BUSINESS.googleRating}★ Google`, sub: `${BUSINESS.googleReviewCount} Reviews` },
  { icon: ShieldCheck, label: `BBB ${BUSINESS.bbbRating}`, sub: "Rated" },
  { icon: Clock, label: "Open 24/7", sub: "365 days" },
  { icon: Users, label: "Owner-Operated", sub: "Since 2021" },
];

export function TrustBadges({ className, light }: TrustBadgesProps) {
  return (
    <div className={cn("flex flex-wrap gap-4", className)}>
      {badges.map(({ icon: Icon, label, sub }) => (
        <div
          key={label}
          className={cn(
            "flex items-center gap-2 px-4 py-2 rounded-full border",
            light
              ? "border-cream/20 bg-cream/10 text-cream"
              : "border-line bg-cream text-charcoal"
          )}
        >
          <Icon
            size={16}
            className={light ? "text-lime" : "text-fairway"}
            aria-hidden
          />
          <div className="leading-tight">
            <span className="text-sm font-semibold font-body block">{label}</span>
            <span className={cn("text-xs font-body", light ? "text-cream/60" : "text-mist")}>
              {sub}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
