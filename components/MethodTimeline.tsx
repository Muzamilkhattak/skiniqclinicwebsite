'use client';

import React, { useState, useEffect, useRef } from 'react';

interface MethodStep {
  num: number;
  tag: string;
  title: string;
  desc: string;
}

const STEPS: MethodStep[] = [
  {
    num: 1,
    tag: 'CONSULTATION',
    title: 'Look closely first',
    desc: 'Multispectral diagnostic imaging maps hydration, elasticity, and structure.',
  },
  {
    num: 2,
    tag: 'CUSTOM PLAN',
    title: 'Written proposal',
    desc: 'Clear timeline, exact parameters, and honest transparent pricing before you decide.',
  },
  {
    num: 3,
    tag: 'PROCEDURE',
    title: 'Sterile & precise',
    desc: 'Doctor-administered treatments with pain-free cooling and single-use surgical kits.',
  },
  {
    num: 4,
    tag: 'AFTERCARE',
    title: 'Follow-up support',
    desc: 'Review appointments and dedicated WhatsApp Concierge support every day of the week.',
  },
];

export default function MethodTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState<number>(0);
  const [isIntersecting, setIsIntersecting] = useState<boolean>(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !isIntersecting) {
            setIsIntersecting(true);
            observer.unobserve(entry.target);

            // Progressive step activation
            setTimeout(() => setActiveStep(1), 200);
            setTimeout(() => setActiveStep(2), 900);
            setTimeout(() => setActiveStep(3), 1600);
            setTimeout(() => setActiveStep(4), 2300);
          }
        });
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [isIntersecting]);

  // Calculate line completion percentage:
  // 1 step active = 0%, 2 steps = 33.3%, 3 steps = 66.6%, 4 steps = 100%
  const progressPercent =
    activeStep <= 1 ? 0 : activeStep === 2 ? 33.33 : activeStep === 3 ? 66.66 : 100;

  return (
    <section id="method" className="method-section" ref={containerRef}>
      <div className="wrap">
        <div className="method-header">
          <span className="eyebrow dk">
            <i></i>The SKIN-IQ Method<i></i>
          </span>
          <h2 className="method-title">
            Four steps to your ideal result.
          </h2>
        </div>

        <div className="method-timeline-container">
          {/* Desktop/Tablet Horizontal Animated Track */}
          <div className="method-track-desktop" aria-hidden="true">
            <div className="method-track-base" />
            <div
              className="method-track-progress"
              style={{ width: `${progressPercent}%` }}
            >
              <div className="method-track-glow-dot" />
            </div>
            {/* Continuous traveling pulse beam once activated */}
            {activeStep >= 4 && <div className="method-track-pulse-beam" />}
          </div>

          {/* Steps Grid */}
          <div className="method-steps-grid">
            {STEPS.map((step, idx) => {
              const isActive = activeStep >= step.num;
              const isCurrent = activeStep === step.num;

              return (
                <div
                  key={step.num}
                  className={`method-step ${isActive ? 'is-active' : ''} ${isCurrent ? 'is-current' : ''}`}
                  onMouseEnter={() => setActiveStep(step.num)}
                >
                  {/* Step Node / Circle */}
                  <div className="method-node-wrapper">
                    <div className="method-node">
                      <span className="method-node-num">{step.num}</span>
                      {isActive && <div className="method-node-aura" />}
                      {isCurrent && <div className="method-node-ripple" />}
                    </div>
                  </div>

                  {/* Step Content */}
                  <div className="method-content">
                    <div className="method-step-tag">{step.tag}</div>
                    <h3 className="method-step-title">{step.title}</h3>
                    <p className="method-step-desc">{step.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
