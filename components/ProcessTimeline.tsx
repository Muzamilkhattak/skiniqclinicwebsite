'use client';

import React, { useState, useEffect, useRef } from 'react';

interface ProcessTimelineProps {
  title: string;
  sub: string;
  steps: [string, string, string, string][];
}

export default function ProcessTimeline({ title, sub, steps }: ProcessTimelineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [lineDrawn, setLineDrawn] = useState(false);
  const [filledCircles, setFilledCircles] = useState<boolean[]>(steps.map(() => false));

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !lineDrawn) {
            setLineDrawn(true);
            observer.unobserve(entry.target);

            // Sequentially fill circles
            steps.forEach((_, idx) => {
              setTimeout(() => {
                setFilledCircles((prev) => {
                  const next = [...prev];
                  next[idx] = true;
                  return next;
                });
              }, 100 + idx * 600);
            });
          }
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [steps, lineDrawn]);

  return (
    <section className="sd-process">
      <div className="wrap">
        <h2>{title}</h2>
        <p className="sub">{sub}</p>
        <div ref={containerRef} className="sd-timeline">
          <div className={`sd-timeline-line ${lineDrawn ? 'drawn' : ''}`} />
          {steps.map(([stitle, dur, desc, num], idx) => (
            <div key={idx} className="sd-step">
              <div className={`sd-step-circle ${filledCircles[idx] ? 'filled' : ''}`}>
                {num || idx + 1}
              </div>
              <div>
                <div className="sd-step-dur">{dur}</div>
                <div className="sd-step-title">{stitle}</div>
                <div className="sd-step-desc">{desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
