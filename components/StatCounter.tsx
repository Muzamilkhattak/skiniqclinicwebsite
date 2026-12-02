'use client';

import React, { useState, useEffect, useRef } from 'react';

interface StatItem {
  num: string;
  label: string;
  desc: string;
}

interface StatCounterProps {
  stats: [string, string, string][];
}

export default function StatCounter({ stats }: StatCounterProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [animated, setAnimated] = useState(false);
  const [currentValues, setCurrentValues] = useState<string[]>(stats.map(() => '0'));

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !animated) {
            setAnimated(true);
            observer.unobserve(entry.target);

            // Animate each stat
            stats.forEach(([raw], idx) => {
              const suffix = raw.replace(/[\d.-]/g, '');
              const target = parseFloat(raw.replace(/[^\d.-]/g, ''));
              if (isNaN(target)) {
                setCurrentValues((prev) => {
                  const next = [...prev];
                  next[idx] = raw;
                  return next;
                });
                return;
              }

              const isFloat = raw.includes('.');
              const duration = 1400;
              const startTime = performance.now();

              const update = (now: number) => {
                const t = Math.min((now - startTime) / duration, 1);
                const ease = 1 - Math.pow(1 - t, 3);
                const val = target * ease;
                const formatted = (isFloat ? val.toFixed(1) : Math.round(val)) + suffix;

                setCurrentValues((prev) => {
                  const next = [...prev];
                  next[idx] = formatted;
                  return next;
                });

                if (t < 1) requestAnimationFrame(update);
              };

              requestAnimationFrame(update);
            });
          }
        });
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [stats, animated]);

  return (
    <section className="sd-stats">
      <div className="wrap">
        <div ref={containerRef} className="sd-stats-grid">
          {stats.map(([num, label, desc], i) => (
            <div key={i} className="sd-stat">
              <div className="sd-stat-num">{currentValues[i] || num}</div>
              <div className="sd-stat-label">{label}</div>
              <div className="sd-stat-desc">{desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
