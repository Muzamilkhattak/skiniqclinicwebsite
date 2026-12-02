'use client';

import React, { useState, useEffect, useRef } from 'react';

interface CompareSliderProps {
  beforeImg: string;
  afterImg: string;
  beforeAlt?: string;
  afterAlt?: string;
}

export default function CompareSlider({
  beforeImg,
  afterImg,
  beforeAlt = 'Before treatment baseline',
  afterAlt = 'After treatment clinical result',
}: CompareSliderProps) {
  const [percent, setPercent] = useState<number>(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef<boolean>(false);

  useEffect(() => {
    // Check reduced motion preference
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated.current) {
            hasAnimated.current = true;
            observer.unobserve(entry.target);

            const startTime = performance.now();
            const duration = 1600;

            const wiggle = (now: number) => {
              const t = (now - startTime) / duration;
              if (t > 1) {
                setPercent(50);
                return;
              }
              const val = 50 + 25 * Math.sin(t * Math.PI * 2);
              setPercent(val);
              requestAnimationFrame(wiggle);
            };

            requestAnimationFrame(wiggle);
          }
        });
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="sd-compare"
      style={{ '--p': `${percent}%` } as React.CSSProperties}
    >
      {/* AFTER IMAGE (Base Layer) */}
      <img src={afterImg} alt={afterAlt} loading="lazy" />

      {/* BEFORE IMAGE (Clipped Layer) */}
      <div
        className="before-layer"
        style={{ clipPath: `inset(0 calc(100% - ${percent}%) 0 0)` }}
      >
        <img src={beforeImg} alt={beforeAlt} loading="lazy" />
      </div>

      {/* Dividing Gold Line */}
      <div
        className="sd-bar"
        style={{ left: `calc(${percent}% - 1.5px)` }}
      />

      {/* Draggable Knob */}
      <div
        className="sd-knob"
        style={{ left: `${percent}%` }}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#14110D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12h14M8 8l-4 4 4 4M16 8l4 4-4 4" />
        </svg>
      </div>

      {/* Hidden range input for full accessibility, touch, and mouse support */}
      <input
        type="range"
        min={5}
        max={95}
        value={Math.round(percent)}
        onChange={(e) => setPercent(Number(e.target.value))}
        aria-label="Before and after clinical comparison slider"
      />

      {/* Tags */}
      <span className="tag left">Before</span>
      <span className="tag right">After</span>
    </div>
  );
}
