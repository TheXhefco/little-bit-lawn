import Link from "next/link";
import { Home, Phone, Leaf } from "lucide-react";
import { BUSINESS } from "@/lib/constants";

export default function NotFound() {
  return (
    <section className="min-h-screen bg-forest flex items-center justify-center px-6 pt-24 pb-12 relative overflow-hidden">
      <div className="absolute inset-0 topo-bg opacity-[0.07] pointer-events-none" aria-hidden />

      {/* Floating leaf particles */}
      {[...Array(5)].map((_, i) => (
        <span
          key={i}
          aria-hidden
          className="leaf-particle absolute text-lime/20 text-2xl pointer-events-none"
          style={{
            left: `${15 + i * 18}%`,
            animationDuration: `${6 + i * 1.5}s`,
            animationDelay: `${i * 0.7}s`,
          }}
        >
          ✦
        </span>
      ))}

      <div className="relative max-w-lg w-full text-center flex flex-col items-center gap-6">
        {/* Logo */}
        <div className="w-14 h-14 bg-lime/20 rounded-2xl flex items-center justify-center mb-2">
          <Leaf size={26} className="text-lime" aria-hidden />
        </div>

        <p className="font-body text-xs font-semibold tracking-[0.18em] uppercase text-lime/70">
          404 — Page Not Found
        </p>

        <h1 className="font-display font-bold text-cream text-4xl md:text-5xl leading-tight">
          Looks like this lawn needs some work.
        </h1>

        <p className="font-accent italic text-cream/70 text-xl leading-relaxed">
          The page you&apos;re looking for has wandered off — but we&apos;re still here.
        </p>

        <div className="flex flex-wrap gap-3 justify-center mt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-lime text-forest font-body font-bold px-7 py-4 rounded-full hover:bg-lime/90 hover:-translate-y-0.5 transition-all duration-200"
          >
            <Home size={16} aria-hidden />
            Back to Home
          </Link>
          <a
            href={BUSINESS.phoneHref}
            className="inline-flex items-center gap-2 border-2 border-cream/30 text-cream font-body font-semibold px-7 py-4 rounded-full hover:border-cream/60 hover:bg-cream/5 transition-all duration-200"
          >
            <Phone size={16} aria-hidden />
            {BUSINESS.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
