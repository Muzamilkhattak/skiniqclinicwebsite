'use client';

import React, { useState, useEffect } from 'react';

interface HeroVisualProps {
  heroPhoto: string;
  heroBadges: [string, string][];
  svgMarkup: string;
  captions: [string, string, string];
  altText?: string;
}

export default function HeroVisual({
  heroPhoto,
  heroBadges,
  svgMarkup,
  captions,
  altText = 'Clinical treatment at Skin IQ Clinic',
}: HeroVisualProps) {
  const [view, setView] = useState<'photo' | 'blueprint'>('photo');
  const [activeCaption, setActiveCaption] = useState<number>(0);

  useEffect(() => {
    // Sync captions with 10s procedure loop
    const interval = setInterval(() => {
      const t = (Date.now() / 1000) % 10;
      if (t >= 0 && t <= 3.4) {
        setActiveCaption(0);
      } else if (t > 3.4 && t <= 6.6) {
        setActiveCaption(1);
      } else {
        setActiveCaption(2);
      }
    }, 200);

    return () => clearInterval(interval);
  }, []);

  const parseBadgeStyle = (styleStr: string): React.CSSProperties => {
    const styleObj: Record<string, string> = {};
    styleStr.split(';').forEach((part) => {
      const [k, v] = part.split(':');
      if (k && v) {
        const camel = k.trim().replace(/-([a-z])/g, (_, g) => g.toUpperCase());
        styleObj[camel] = v.trim();
      }
    });
    return styleObj as React.CSSProperties;
  };

  return (
    <div className="sd-hero-visual">
      {/* Dual Views Switcher */}
      <div className="sd-visual-tabs" role="tablist">
        <button
          className={`sd-tab-btn ${view === 'photo' ? 'active' : ''}`}
          onClick={() => setView('photo')}
          role="tab"
          aria-selected={view === 'photo'}
        >
          ✦ Clinical Treatment
        </button>
        <button
          className={`sd-tab-btn ${view === 'blueprint' ? 'active' : ''}`}
          onClick={() => setView('blueprint')}
          role="tab"
          aria-selected={view === 'blueprint'}
        >
          ⚙ Procedure Blueprint
        </button>
      </div>

      <div className="sd-visual-stage">
        {/* 01 REAL TIME CLINICAL PHOTOGRAPHY VIEW */}
        <div className={`sd-visual-panel sd-panel-photo ${view !== 'photo' ? 'hide' : ''}`}>
          <div className="sd-live-badge">
            <span className="live-dot" />
            Clinical Suite · Bahria Town
          </div>
          <img
            className="sd-hero-photo"
            src={heroPhoto}
            alt={altText}
            loading="eager"
          />
          <div className="sd-photo-overlay" />
          <div className="sd-scanline" />
          {heroBadges.map(([pos, text], idx) => (
            <span key={idx} className="chipf" style={parseBadgeStyle(pos)}>
              <i />
              {text}
            </span>
          ))}
        </div>

        {/* 02 ANIMATED CLINICAL PROCEDURE BLUEPRINT */}
        <div
          className={`sd-visual-panel sd-panel-blueprint ${view !== 'blueprint' ? 'hide' : ''}`}
          dangerouslySetInnerHTML={{ __html: svgMarkup }}
        />
      </div>

      {/* Synchronized 3-step Captions */}
      <div className="sd-svg-captions">
        {captions.map((cap, i) => (
          <span key={i} className={activeCaption === i ? 'lit' : ''}>
            {cap}
          </span>
        ))}
      </div>
    </div>
  );
}
