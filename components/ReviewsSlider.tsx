'use client';

import React from 'react';
import Script from 'next/script';

export default function ReviewsSlider() {
  return (
    <section className="sd-reviews" id="testimonials" style={{ padding: '56px 0' }}>
      <div className="wrap">
        <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 32px' }}>
          <span className="eyebrow">
            <i />Google Reviews
          </span>
          <h2 style={{ fontSize: 'clamp(2rem, 3.8vw, 48px)', fontWeight: 500, letterSpacing: '-.03em', margin: '16px 0 0' }}>
            What patients wrote on Google
          </h2>
        </div>

        {/* Elfsight Google Reviews Platform Script */}
        <Script
          src="https://elfsightcdn.com/platform.js"
          strategy="lazyOnload"
        />

        {/* Elfsight Google Reviews Widget */}
        <div
          className="elfsight-app-31f76b01-5374-49e7-8ab5-e495daba1b47"
          data-elfsight-app-lazy
          style={{ minHeight: '350px' }}
        />
      </div>
    </section>
  );
}
