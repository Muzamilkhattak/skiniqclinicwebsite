'use client';

import React, { useState } from 'react';
import Link from 'next/link';

interface Subcategory {
  title: string;
  items: { name: string; href: string }[];
}

interface MainCategory {
  id: string;
  num: string;
  title: string;
  subtitle: string;
  badge: string;
  bgImage: string;
  primaryHref: string;
  subcategories: Subcategory[];
}

const CATEGORIES: MainCategory[] = [
  {
    id: 'aesthetic-skin',
    num: '01',
    title: 'Aesthetic & Skin Treatments',
    subtitle: 'Doctor-led clinical dermatology, laser aesthetics & dermal restoration',
    badge: '3 Subcategories',
    bgImage: '/assets/services/ai-hydrafacial.jpg',
    primaryHref: '/services/hydrafacial',
    subcategories: [
      {
        title: 'Facials & Peels',
        items: [
          { name: 'HydraFacial', href: '/services/hydrafacial' },
          { name: 'Deep Cleansing Facials', href: '/services/hydrafacial' },
          { name: 'Chemical Peels', href: '/services/skin-rejuvenation' },
        ],
      },
      {
        title: 'Injectables & Rejuvenation',
        items: [
          { name: 'Botox', href: '/services/botox' },
          { name: 'Dermal Fillers', href: '/services/botox' },
          { name: 'PRP for Face', href: '/services/facial-prp' },
          { name: 'Skin Rejuvenation', href: '/services/skin-rejuvenation' },
          { name: 'Acne & Acne Scar Care', href: '/services/acne-scar-care' },
          { name: 'Glow & Anti-Aging', href: '/services/botox' },
        ],
      },
      {
        title: 'Laser Services',
        items: [
          { name: 'Laser Hair Removal (Face, Body, Full Face, Full Body)', href: '/services/laser-hair-removal' },
          { name: 'Q-Switch Laser Treatments', href: '/services/laser-hair-removal' },
          { name: 'Genesis Laser Treatments', href: '/services/laser-hair-removal' },
        ],
      },
    ],
  },
  {
    id: 'hair-restoration',
    num: '02',
    title: 'Hair Restoration',
    subtitle: 'Surgical FUE transplantation, growth factor therapy & follicular planning',
    badge: '2 Subcategories',
    bgImage: '/assets/services/ai-fue-hair-transplant.jpg',
    primaryHref: '/services/fue-hair-transplant',
    subcategories: [
      {
        title: 'Surgical & Non-Surgical',
        items: [
          { name: 'FUE Hair Transplants', href: '/services/fue-hair-transplant' },
          { name: 'Beard & Eyebrow Restoration', href: '/services/fue-hair-transplant' },
          { name: 'Hair Transplant Consultations', href: '/services/fue-hair-transplant' },
          { name: 'Restoration Planning', href: '/services/hair-fall-consultation' },
        ],
      },
      {
        title: 'Scalp & Growth',
        items: [
          { name: 'Hair PRP Therapy', href: '/services/hair-prp' },
          { name: 'Non-Surgical Treatments', href: '/services/hair-prp' },
          { name: 'Hair Fall Consultations', href: '/services/hair-fall-consultation' },
        ],
      },
    ],
  },
  {
    id: 'dental-physiotherapy',
    num: '03',
    title: 'Dental & Physiotherapy',
    subtitle: 'Cosmetic smile transformations, dental implants & physical rehabilitation',
    badge: '2 Subcategories',
    bgImage: '/assets/services/ai-cosmetic-dentistry.jpg',
    primaryHref: '/services/dental-implants',
    subcategories: [
      {
        title: 'Dental Clinic',
        items: [
          { name: 'General Dental Consultations', href: '/services/dental-implants' },
          { name: 'Scaling & Polishing', href: '/services/cosmetic-dentistry' },
          { name: 'Teeth Whitening', href: '/services/cosmetic-dentistry' },
          { name: 'Implants', href: '/services/dental-implants' },
          { name: 'Braces', href: '/services/dental-implants' },
          { name: 'Smile Makeovers', href: '/services/cosmetic-dentistry' },
          { name: 'Cosmetic Dental Care', href: '/services/cosmetic-dentistry' },
        ],
      },
      {
        title: 'Physiotherapy Clinic',
        items: [
          { name: 'Rehabilitation Therapy', href: '/services/physiotherapy' },
          { name: 'Pain Management', href: '/services/physiotherapy' },
          { name: 'Sports Injury Recovery', href: '/services/physiotherapy' },
          { name: 'Post-Surgical Programs', href: '/services/physiotherapy' },
          { name: 'Functional Recovery Support', href: '/services/physiotherapy' },
        ],
      },
    ],
  },
];

export default function CategoryHoverDeck() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [mobileExpandedId, setMobileExpandedId] = useState<string | null>(null);

  const toggleMobile = (id: string) => {
    setMobileExpandedId(mobileExpandedId === id ? null : id);
  };

  return (
    <div className="cat-deck-container" onMouseLeave={() => setHoveredId(null)}>
      {CATEGORIES.map((cat) => {
        const isHovered = hoveredId === cat.id;
        const isMobileExpanded = mobileExpandedId === cat.id;

        return (
          <article
            key={cat.id}
            className={`cat-deck-panel ${isHovered ? 'is-expanded' : ''} ${
              hoveredId && !isHovered ? 'is-shrunk' : ''
            } ${isMobileExpanded ? 'is-mobile-open' : ''}`}
            onMouseEnter={() => setHoveredId(cat.id)}
            onClick={() => toggleMobile(cat.id)}
          >
            {/* Background image & gradient overlay */}
            <div
              className="cat-deck-bg"
              style={{ backgroundImage: `url('${cat.bgImage}')` }}
            />
            <div className="cat-deck-overlay" />

            {/* Content wrapper */}
            <div className="cat-deck-content">
              {/* Header Row: Number + Arrow Button */}
              <div className="cat-deck-header-row">
                <div className="cat-deck-num-pill">
                  <span>{cat.num}</span>
                  <span className="cat-deck-badge-sub">{cat.badge}</span>
                </div>
                <Link
                  href={cat.primaryHref}
                  className="cat-deck-arr-btn"
                  aria-label={`Explore ${cat.title}`}
                  onClick={(e) => e.stopPropagation()}
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M7 17 17 7M8 7h9v9" />
                  </svg>
                </Link>
              </div>

              {/* Main Category Info (Always Visible in Default View) */}
              <div className="cat-deck-main-block">
                <h3 className="cat-deck-title">{cat.title}</h3>
                <p className="cat-deck-subtitle">{cat.subtitle}</p>

                {/* Subtle hint when not hovered */}
                <div className="cat-deck-hover-hint">
                  <span className="cat-deck-hint-desktop">Hover to view subcategories</span>
                  <span className="cat-deck-hint-mobile">Tap to view treatments</span>
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </div>
              </div>

              {/* Subcategories Container (Revealed ONLY on Hover / Tap) */}
              <div className="cat-deck-subcategories-drawer">
                <div className="cat-deck-subcategories-grid">
                  {cat.subcategories.map((sub, sIdx) => (
                    <div key={sIdx} className="cat-deck-sub-group">
                      <div className="cat-deck-sub-title">
                        <span className="cat-deck-gold-dot" />
                        <h4>{sub.title}</h4>
                      </div>
                      <ul className="cat-deck-sub-list">
                        {sub.items.map((item, iIdx) => (
                          <li key={iIdx}>
                            <Link
                              href={item.href}
                              className="cat-deck-sub-item-link"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <span>{item.name}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
