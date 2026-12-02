'use client';

import React, { useState, useEffect, useCallback } from 'react';

const CLINIC_IMAGES = [
  {
    id: 'entrance',
    src: '/assets/clinic/skiniqentrance.webp',
    alt: 'SKIN-IQ Clinic Entrance & Facade',
  },
  {
    id: 'reception',
    src: '/assets/clinic/skiniqreeception.webp',
    alt: 'SKIN-IQ Clinic Reception & Welcome Lounge',
  },
  {
    id: 'waiting-area',
    src: '/assets/clinic/gallery3.webp',
    alt: 'SKIN-IQ Clinic VIP Waiting Lounge',
  },
  {
    id: 'clinic-corridor',
    src: '/assets/clinic/skiniqclinic.webp',
    alt: 'SKIN-IQ Clinic Interior Suites',
  },
  {
    id: 'consultation-suite',
    src: '/assets/clinic/gallery5.webp',
    alt: "SKIN-IQ Doctor's Consultation Suite",
  },
  {
    id: 'treatment-area-1',
    src: '/assets/clinic/treatmentarea.webp',
    alt: 'SKIN-IQ Advanced Laser & Treatment Suite',
  },
  {
    id: 'treatment-area-2',
    src: '/assets/clinic/treatmentarea2.webp',
    alt: 'SKIN-IQ Clinical Procedure Suite',
  },
  {
    id: 'dental-skin-suite',
    src: '/assets/clinic/skintreatment-and-dental.webp',
    alt: 'SKIN-IQ Aesthetic & Dental Suite',
  },
];

export default function GalleryClient() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  // Keyboard navigation for Lightbox
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (selectedIndex === null) return;

      if (e.key === 'Escape') {
        setSelectedIndex(null);
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev !== null ? (prev + 1) % CLINIC_IMAGES.length : null));
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev !== null ? (prev - 1 + CLINIC_IMAGES.length) % CLINIC_IMAGES.length : null
        );
      }
    },
    [selectedIndex]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    if (selectedIndex !== null) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [handleKeyDown, selectedIndex]);

  const activeImage = selectedIndex !== null ? CLINIC_IMAGES[selectedIndex] : null;

  return (
    <div className="clean-gallery-container">
      {/* HERO SECTION ONLY */}
      <section className="clean-gallery-hero">
        <div className="wrap">
          <span className="pill clean-gallery-pill">
            <i className="dot" />
            CLINIC GALLERY · BAHRIA TOWN, RAWALPINDI
          </span>

          <h1 className="clean-gallery-title">
            Our Clinic <span className="gold-text">Gallery.</span>
          </h1>

          <p className="clean-gallery-lead">
            Take a visual tour inside SKIN-IQ Clinic in Bahria Town, Rawalpindi.
          </p>
        </div>
      </section>

      {/* CLEAN IMAGES GRID (NO TEXT ON IMAGES) */}
      <section className="clean-gallery-section">
        <div className="wrap">
          <div className="clean-gallery-grid">
            {CLINIC_IMAGES.map((img, idx) => (
              <div
                key={img.id}
                className="clean-gallery-item"
                onClick={() => setSelectedIndex(idx)}
                style={{ animationDelay: `${idx * 25}ms` }}
              >
                <div className="clean-gallery-frame">
                  <img
                    src={img.src}
                    alt={img.alt}
                    loading="eager"
                    decoding="async"
                    fetchPriority={idx < 4 ? 'high' : 'auto'}
                    className="clean-gallery-img"
                  />
                  {/* Subtle interactive hover highlight, no text */}
                  <div className="clean-gallery-hover-overlay">
                    <span className="clean-gallery-zoom-badge" aria-label="View photo">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="11" cy="11" r="8" />
                        <line x1="21" y1="21" x2="16.65" y2="16.65" />
                        <line x1="11" y1="8" x2="11" y2="14" />
                        <line x1="8" y1="11" x2="14" y2="11" />
                      </svg>
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CLEAN FULLSCREEN LIGHTBOX */}
      {activeImage && selectedIndex !== null && (
        <div
          className="clean-lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedIndex(null)}
        >
          <div className="clean-lightbox-content" onClick={(e) => e.stopPropagation()}>
            {/* Top Bar with Counter & Close */}
            <div className="clean-lightbox-top-bar">
              <span className="clean-lightbox-counter">
                {String(selectedIndex + 1).padStart(2, '0')} / {String(CLINIC_IMAGES.length).padStart(2, '0')}
              </span>

              <button
                type="button"
                className="clean-lightbox-close-btn"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              </button>
            </div>

            {/* Main Image with Navigation Arrows */}
            <div className="clean-lightbox-stage">
              <button
                type="button"
                className="clean-lightbox-arrow prev"
                onClick={() =>
                  setSelectedIndex(
                    (selectedIndex - 1 + CLINIC_IMAGES.length) % CLINIC_IMAGES.length
                  )
                }
                aria-label="Previous image"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>

              <div className="clean-lightbox-img-box">
                <img
                  src={activeImage.src}
                  alt={activeImage.alt}
                  className="clean-lightbox-main-img"
                />
              </div>

              <button
                type="button"
                className="clean-lightbox-arrow next"
                onClick={() =>
                  setSelectedIndex((selectedIndex + 1) % CLINIC_IMAGES.length)
                }
                aria-label="Next image"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
