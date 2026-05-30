"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { GripVertical } from "lucide-react";

interface BeforeAfterSliderProps {
  before: string;
  after: string;
  label: string;
  beforeAlt?: string;
  afterAlt?: string;
  className?: string;
}

export function BeforeAfterSlider({
  before,
  after,
  label,
  beforeAlt = "Before",
  afterAlt = "After",
  className,
}: BeforeAfterSliderProps) {
  const [pos, setPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const updatePos = useCallback((clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const pct = Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100));
    setPos(pct);
  }, []);

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative select-none overflow-hidden rounded-2xl cursor-col-resize",
        !className?.includes("aspect-") && "aspect-[4/3] md:aspect-[16/9]",
        className
      )}
      onMouseDown={(e) => {
        dragging.current = true;
        updatePos(e.clientX);
      }}
      onMouseMove={(e) => dragging.current && updatePos(e.clientX)}
      onMouseUp={() => (dragging.current = false)}
      onMouseLeave={() => (dragging.current = false)}
      onTouchStart={(e) => updatePos(e.touches[0].clientX)}
      onTouchMove={(e) => updatePos(e.touches[0].clientX)}
      role="slider"
      aria-label={`Before/After slider for ${label}`}
      aria-valuenow={Math.round(pos)}
      aria-valuemin={0}
      aria-valuemax={100}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") setPos((p) => Math.max(0, p - 5));
        if (e.key === "ArrowRight") setPos((p) => Math.min(100, p + 5));
      }}
    >
      {/* After (full) */}
      <div className="absolute inset-0">
        <Image src={after} alt={afterAlt} fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
        <span className="absolute top-4 right-4 bg-fairway text-cream text-xs font-semibold font-body px-3 py-1 rounded-full uppercase tracking-wide">
          After
        </span>
      </div>

      {/* Before (clipped) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      >
        <Image src={before} alt={beforeAlt} fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
        <span className="absolute top-4 left-4 bg-charcoal/80 text-cream text-xs font-semibold font-body px-3 py-1 rounded-full uppercase tracking-wide">
          Before
        </span>
      </div>

      {/* Divider */}
      <div
        className="absolute inset-y-0 flex items-center justify-center"
        style={{ left: `${pos}%`, transform: "translateX(-50%)" }}
      >
        <div className="w-0.5 h-full bg-cream/80" />
        <div className="absolute w-10 h-10 bg-cream rounded-full shadow-lg flex items-center justify-center text-forest">
          <GripVertical size={18} aria-hidden />
        </div>
      </div>

      {/* Caption */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-forest/80 backdrop-blur-sm text-cream text-xs font-body font-semibold px-4 py-1.5 rounded-full whitespace-nowrap">
        {label}
      </div>
    </div>
  );
}
