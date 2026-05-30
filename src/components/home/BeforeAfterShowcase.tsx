"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { BeforeAfterSlider } from "@/components/ui/BeforeAfterSlider";
import { GALLERY_IMAGES } from "@/lib/constants";
import { motion } from "framer-motion";

export function BeforeAfterShowcase() {
  return (
    <section className="bg-cream py-20 lg:py-32" aria-labelledby="ba-heading">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          eyebrow="Our Work"
          title="See the difference."
          subtitle="Drag the slider to compare before and after. Real results, no filters."
          align="center"
          className="mb-12 items-center text-center"
          id="ba-heading"
        />

        {/* Row 1 — two equal sliders side by side */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {GALLERY_IMAGES.slice(0, 2).map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <BeforeAfterSlider
                before={item.before}
                after={item.after}
                label={item.label}
                beforeAlt={`Before ${item.label}`}
                afterAlt={`After ${item.label}`}
              />
            </motion.div>
          ))}
        </div>

        {/* Row 2 — full-width slider */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <BeforeAfterSlider
            before={GALLERY_IMAGES[2].before}
            after={GALLERY_IMAGES[2].after}
            label={GALLERY_IMAGES[2].label}
            beforeAlt={`Before ${GALLERY_IMAGES[2].label}`}
            afterAlt={`After ${GALLERY_IMAGES[2].label}`}
            className="aspect-[21/7]"
          />
        </motion.div>
      </div>
    </section>
  );
}
