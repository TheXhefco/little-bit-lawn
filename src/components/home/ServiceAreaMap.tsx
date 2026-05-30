"use client";

import { motion } from "framer-motion";
import { MapPin, Clock, Phone } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BUSINESS } from "@/lib/constants";

export function ServiceAreaMap() {
  return (
    <section className="bg-sand py-20 lg:py-32" aria-labelledby="area-heading">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Map illustration — 7 cols */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="relative bg-cream rounded-3xl overflow-hidden border border-line aspect-[4/3]">
              {/* Stylized illustrated map */}
              <svg
                viewBox="0 0 600 450"
                className="w-full h-full"
                aria-label="Map of service area — Lake Wales and Polk County, Florida"
                role="img"
              >
                {/* Background */}
                <rect width="600" height="450" fill="#fbfaf7" />

                {/* Topo contour rings */}
                {[220, 185, 150, 115, 80].map((r, i) => (
                  <motion.ellipse
                    key={r}
                    cx="290"
                    cy="225"
                    rx={r * 1.3}
                    ry={r}
                    fill="none"
                    stroke="#dde3d8"
                    strokeWidth="1"
                    initial={{ pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
                  />
                ))}

                {/* "Lakes" */}
                <ellipse cx="200" cy="180" rx="40" ry="28" fill="#dde3d8" opacity="0.5" />
                <ellipse cx="380" cy="280" rx="30" ry="20" fill="#dde3d8" opacity="0.4" />
                <ellipse cx="130" cy="320" rx="25" ry="16" fill="#dde3d8" opacity="0.35" />

                {/* Road lines */}
                <line x1="0" y1="225" x2="600" y2="225" stroke="#c1c8c2" strokeWidth="1.5" strokeDasharray="8 4" />
                <line x1="290" y1="0" x2="290" y2="450" stroke="#c1c8c2" strokeWidth="1.5" strokeDasharray="8 4" />

                {/* Service area blob */}
                <motion.ellipse
                  cx="290"
                  cy="225"
                  rx="180"
                  ry="130"
                  fill="#2e7d4f"
                  opacity="0.08"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, ease: [0.34, 1.56, 0.64, 1] }}
                />

                {/* Lake Wales label */}
                <text x="280" y="215" textAnchor="middle" fontFamily="General Sans, sans-serif" fontSize="11" fill="#6e7b70" fontWeight="500" letterSpacing="1">
                  LAKE WALES
                </text>
                <text x="280" y="230" textAnchor="middle" fontFamily="General Sans, sans-serif" fontSize="9" fill="#6e7b70">
                  Polk County, FL
                </text>

                {/* Animated pin drop */}
                <motion.g
                  initial={{ y: -30, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
                >
                  <circle cx="290" cy="248" r="16" fill="#1b3a2b" />
                  <circle cx="290" cy="248" r="6" fill="#a8e063" />
                  <line x1="290" y1="264" x2="290" y2="272" stroke="#1b3a2b" strokeWidth="2" />
                  {/* Pulse ring */}
                  <motion.circle
                    cx="290"
                    cy="248"
                    r="16"
                    fill="none"
                    stroke="#a8e063"
                    strokeWidth="2"
                    animate={{ r: [16, 30], opacity: [0.6, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
                  />
                </motion.g>

                {/* Service area label */}
                <text x="290" y="340" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="10" fill="#2e7d4f" fontStyle="italic">
                  Service Area
                </text>
              </svg>
            </div>
          </motion.div>

          {/* Info — 5 cols */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            <SectionHeading
              eyebrow="Service Area"
              title="Proud to serve Lake Wales & Polk County."
              id="area-heading"
            />

            <p className="font-body text-mist text-base leading-relaxed">
              Based out of Lake Wales, we serve the surrounding communities throughout Polk County.
              If you&apos;re nearby, we can handle it.
            </p>

            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="text-fairway mt-0.5 shrink-0" aria-hidden />
                <div>
                  <p className="font-body font-semibold text-charcoal text-sm">Our base</p>
                  <address className="font-body text-mist text-sm not-italic">{BUSINESS.address}</address>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock size={18} className="text-fairway mt-0.5 shrink-0" aria-hidden />
                <div>
                  <p className="font-body font-semibold text-charcoal text-sm">Hours</p>
                  <p className="font-body text-mist text-sm">{BUSINESS.hours}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone size={18} className="text-fairway mt-0.5 shrink-0" aria-hidden />
                <div>
                  <p className="font-body font-semibold text-charcoal text-sm">Call or text</p>
                  <a href={BUSINESS.phoneHref} className="font-body text-fairway font-semibold text-sm hover:text-forest transition-colors">
                    {BUSINESS.phone}
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
