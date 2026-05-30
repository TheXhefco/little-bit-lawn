import Link from "next/link";
import { Phone, FileText } from "lucide-react";
import { BUSINESS } from "@/lib/constants";

export function MobileActionBar() {
  return (
    <div
      className="fixed bottom-0 inset-x-0 z-50 lg:hidden bg-forest/95 backdrop-blur-md border-t border-cream/10 flex safe-area-bottom"
      role="navigation"
      aria-label="Quick actions"
    >
      <a
        href={BUSINESS.phoneHref}
        className="flex-1 flex flex-col items-center justify-center gap-1 py-3 text-cream hover:text-lime transition-colors active:bg-cream/5"
      >
        <Phone size={20} aria-hidden />
        <span className="font-body font-semibold text-xs">Call Now</span>
      </a>

      <div className="w-px bg-cream/10 my-3" aria-hidden />

      <Link
        href="/contact"
        className="flex-1 flex flex-col items-center justify-center gap-1 py-3 bg-lime/10 hover:bg-lime/20 transition-colors active:bg-lime/30"
      >
        <FileText size={20} className="text-lime" aria-hidden />
        <span className="font-body font-bold text-xs text-lime">Free Quote</span>
      </Link>
    </div>
  );
}
