"use client";

import Link from "next/link";
import { Phone, MapPin, Clock, ExternalLink, Leaf, Star, ShieldCheck } from "lucide-react";
import { BUSINESS, SERVICES, NAV_LINKS } from "@/lib/constants";
import { useEffect, useRef } from "react";

function LeafParticle({ style }: { style: React.CSSProperties }) {
  return (
    <span
      aria-hidden
      className="leaf-particle absolute text-lime/20 text-lg pointer-events-none select-none"
      style={style}
    >
      ✦
    </span>
  );
}

export function Footer() {
  const particles = Array.from({ length: 8 }, (_, i) => ({
    style: {
      left: `${10 + i * 12}%`,
      animationDuration: `${6 + i * 1.5}s`,
      animationDelay: `${i * 0.8}s`,
      fontSize: `${10 + (i % 3) * 6}px`,
    },
  }));

  return (
    <footer className="relative bg-forest overflow-hidden">
      {/* Leaf particles */}
      {particles.map((p, i) => (
        <LeafParticle key={i} style={p.style} />
      ))}

      {/* Topo background */}
      <div className="absolute inset-0 topo-bg opacity-5 pointer-events-none" aria-hidden />

      <div className="relative max-w-7xl mx-auto px-6 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Col 1 — Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 bg-lime rounded-lg flex items-center justify-center">
                <Leaf size={18} className="text-forest" aria-hidden />
              </div>
              <div>
                <span className="font-display font-bold text-cream text-sm block">
                  A Little Bit Of Everything
                </span>
                <span className="font-body text-cream/50 text-xs tracking-wide uppercase">
                  Lawncare LLC
                </span>
              </div>
            </div>
            <p className="font-accent italic text-cream/70 text-base mb-5 leading-relaxed">
              &ldquo;{BUSINESS.tagline}&rdquo;
            </p>
            <p className="font-body text-cream/50 text-xs mb-5">
              Owner: {BUSINESS.owner}
            </p>
            <div className="flex gap-3">
              <span className="flex items-center gap-1 text-xs font-body text-cream/70 bg-cream/10 rounded-full px-3 py-1">
                <Star size={11} className="text-lime" aria-hidden />
                5.0 Google
              </span>
              <span className="flex items-center gap-1 text-xs font-body text-cream/70 bg-cream/10 rounded-full px-3 py-1">
                <ShieldCheck size={11} className="text-lime" aria-hidden />
                BBB A+
              </span>
            </div>
          </div>

          {/* Col 2 — Services */}
          <div>
            <h3 className="font-body font-semibold text-cream text-sm uppercase tracking-widest mb-5">
              Services
            </h3>
            <ul className="flex flex-col gap-2">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="font-body text-cream/60 text-sm hover:text-lime transition-colors"
                  >
                    {s.name}
                    {"isNew" in s && s.isNew && (
                      <span className="ml-2 text-clay text-xs font-semibold">New</span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 — Company */}
          <div>
            <h3 className="font-body font-semibold text-cream text-sm uppercase tracking-widest mb-5">
              Company
            </h3>
            <ul className="flex flex-col gap-2">
              {NAV_LINKS.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="font-body text-cream/60 text-sm hover:text-lime transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 — Contact */}
          <div>
            <h3 className="font-body font-semibold text-cream text-sm uppercase tracking-widest mb-5">
              Get in Touch
            </h3>
            <ul className="flex flex-col gap-4">
              <li>
                <a
                  href={BUSINESS.phoneHref}
                  className="flex items-start gap-3 text-cream/70 hover:text-lime transition-colors group"
                >
                  <Phone size={15} className="mt-0.5 shrink-0 group-hover:text-lime" aria-hidden />
                  <span className="font-body text-sm">{BUSINESS.phone}</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-cream/60">
                <MapPin size={15} className="mt-0.5 shrink-0 text-lime" aria-hidden />
                <address className="font-body text-sm not-italic leading-relaxed">
                  {BUSINESS.address}
                </address>
              </li>
              <li className="flex items-start gap-3 text-cream/60">
                <Clock size={15} className="mt-0.5 shrink-0 text-lime" aria-hidden />
                <span className="font-body text-sm">{BUSINESS.hours}</span>
              </li>
              <li>
                <a
                  href={BUSINESS.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-cream/60 hover:text-lime transition-colors"
                >
                  <ExternalLink size={15} aria-hidden />
                  <span className="font-body text-sm">Facebook</span>
                </a>
              </li>
            </ul>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center justify-center w-full bg-lime text-forest font-body font-bold text-sm px-5 py-3 rounded-xl hover:bg-lime/90 transition-colors"
            >
              Get a Free Quote
            </Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-cream/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="font-body text-cream/40 text-xs text-center">
            © {new Date().getFullYear()} A Little Bit Of Everything Lawncare LLC · Lake Wales, FL
          </p>
          <p className="font-body text-cream/40 text-xs">
            Serving Polk County with pride since 2021
          </p>
        </div>
      </div>
    </footer>
  );
}
