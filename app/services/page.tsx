'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import FaqAccordion from '@/components/FaqAccordion';

type CategoryKey = 'skin' | 'laser' | 'hair' | 'dental-physio';

interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  category: CategoryKey;
  categoryLabel: string;
  lead: string;
  highlights?: string[];
  image: string;
  iconSvg: React.ReactNode;
}

interface CategoryMeta {
  key: CategoryKey;
  eyebrow: string;
  title: string;
  subtitle: string;
}

const CATEGORIES: CategoryMeta[] = [
  {
    key: 'skin',
    eyebrow: '01 · Dermatology & Aesthetics',
    title: 'Aesthetic & Skin Treatments',
    subtitle: 'HydraFacial, injectables, skin brightening peels, acne scar remodeling, and facial PRP.',
  },
  {
    key: 'laser',
    eyebrow: '02 · Medical Laser',
    title: 'Laser Services',
    subtitle: 'Triple-wavelength cooled diode laser hair removal tailored safely for every skin tone.',
  },
  {
    key: 'hair',
    eyebrow: '03 · Trichology & Surgery',
    title: 'Hair Restoration',
    subtitle: 'Surgical FUE transplants, beard & eyebrow sculpting, PRP therapy, and hair fall planning.',
  },
  {
    key: 'dental-physio',
    eyebrow: '04 · Dentistry & Rehabilitation',
    title: 'Dental & Physiotherapy Services',
    subtitle: 'Comprehensive general & cosmetic dental care alongside targeted orthopedic physiotherapy.',
  },
];

const servicesList: ServiceItem[] = [
  // AESTHETIC & SKIN TREATMENTS
  {
    id: 'hydrafacial',
    slug: 'hydrafacial',
    title: 'HydraFacial & Deep Cleansing Facials',
    category: 'skin',
    categoryLabel: 'AESTHETIC & SKIN',
    lead: 'Patented 3-step vortex extraction, deep pore cleansing, and antioxidant peptide infusion for glass-skin luminosity with zero downtime.',
    image: '/assets/service-hydrafacial.jpg',
    iconSvg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    ),
  },
  {
    id: 'botox',
    slug: 'botox',
    title: 'Botox, Dermal Fillers & Anti-Aging',
    category: 'skin',
    categoryLabel: 'INJECTABLES & ANTI-AGING',
    lead: 'Physician-administered Botox micro-dosing, hyaluronic dermal fillers, and natural facial contouring for youthful anti-aging harmony.',
    image: '/assets/service-botox.jpg',
    iconSvg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 3 4.5 6v5.5c0 4.6 3.1 8.1 7.5 9.5 4.4-1.4 7.5-4.9 7.5-9.5V6L12 3z" />
      </svg>
    ),
  },
  {
    id: 'skin-rejuvenation',
    slug: 'skin-rejuvenation',
    title: 'Skin Rejuvenation, Brightening & Peels',
    category: 'skin',
    categoryLabel: 'REJUVENATION & PEELS',
    lead: 'Melanin-safe chemical peels, clinical skin brightening boosters, and cellular rejuvenation for even tone and glowing clarity.',
    image: '/assets/hero-skin-glow.jpg',
    iconSvg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18" />
      </svg>
    ),
  },
  {
    id: 'acne-scar-care',
    slug: 'acne-scar-care',
    title: 'Acne & Acne Scar Care',
    category: 'skin',
    categoryLabel: 'DERMATOLOGY CARE',
    lead: 'Dermatologist active acne control alongside subcision, TCA Cross, and RF microneedling to remodel deep acne scars.',
    image: '/assets/service-acne.jpg',
    iconSvg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="m8.5 12 2.5 2.5 4.5-5" />
        <circle cx="12" cy="12" r="9" />
      </svg>
    ),
  },
  {
    id: 'facial-prp',
    slug: 'facial-prp',
    title: 'PRP (Platelet-Rich Plasma) for the Face',
    category: 'skin',
    categoryLabel: 'REGENERATIVE SKIN',
    lead: 'Autologous platelet-rich plasma facial therapy to stimulate collagen, refine pores, tighten fine lines, and revive under-eye brightness.',
    image: '/assets/treatment-injectables.jpg',
    iconSvg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
      </svg>
    ),
  },

  // LASER SERVICES
  {
    id: 'laser',
    slug: 'laser-hair-removal',
    title: 'Laser Hair Removal — Face, Body, Full Face & Full Body',
    category: 'laser',
    categoryLabel: 'LASER SERVICES',
    lead: 'Triple-wavelength diode laser with -4°C sapphire contact cooling for fast, pain-free hair removal across facial zones, targeted body areas, full face, and full body packages.',
    highlights: ['Face', 'Body', 'Full Face', 'Full Body'],
    image: '/assets/service-laser.jpg',
    iconSvg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="5" />
        <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
      </svg>
    ),
  },

  // HAIR RESTORATION
  {
    id: 'fue-hair-transplant',
    slug: 'fue-hair-transplant',
    title: 'FUE Hair Transplants, Beard & Eyebrow Restoration',
    category: 'hair',
    categoryLabel: 'SURGICAL HAIR RESTORATION',
    lead: 'Scarless micro-FUE hair transplantation paired with natural-angle artistry for fuller scalp density, sculpted beards, and shapely eyebrows.',
    image: '/assets/compare-hair-after.jpg',
    iconSvg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 3v18M5 10c3-4 11-4 14 0M7 16c2-3 8-3 10 0" />
      </svg>
    ),
  },
  {
    id: 'hair-prp',
    slug: 'hair-prp',
    title: 'Hair PRP Therapy & Non-Surgical Treatments',
    category: 'hair',
    categoryLabel: 'NON-SURGICAL HAIR CARE',
    lead: 'Swiss-centrifuged Hair PRP, Growth Factor Concentrate (GFC), and targeted non-surgical scalp boosters to halt shedding and thicken thinning hair.',
    image: '/assets/service-prp-hair.jpg',
    iconSvg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
      </svg>
    ),
  },
  {
    id: 'hair-fall-consultation',
    slug: 'hair-fall-consultation',
    title: 'Hair Fall Consultations & Restoration Planning',
    category: 'hair',
    categoryLabel: 'DIAGNOSTIC PLANNING',
    lead: '50x digital trichoscopy scalp analysis, nutritional & hormonal trigger evaluation, and written long-term restoration planning.',
    image: '/assets/service-consultation.jpg',
    iconSvg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
      </svg>
    ),
  },

  // DENTAL & PHYSIOTHERAPY SERVICES
  {
    id: 'dental-implants',
    slug: 'dental-implants',
    title: 'General Dental, Implants & Braces',
    category: 'dental-physio',
    categoryLabel: 'DENTAL SERVICES',
    lead: 'Comprehensive general dental consultations, Swiss titanium dental implants, and modern orthodontic braces for lasting oral function and alignment.',
    highlights: ['General Consultations', 'Implants', 'Braces'],
    image: '/assets/service-dental.jpg',
    iconSvg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    ),
  },
  {
    id: 'dental-cosmetic',
    slug: 'cosmetic-dentistry',
    title: 'Cosmetic Dental, Whitening & Smile Makeovers',
    category: 'dental-physio',
    categoryLabel: 'COSMETIC DENTISTRY',
    lead: 'Cosmetic dental artistry featuring Philips Zoom teeth whitening, composite bonding, e.max porcelain veneers, and complete Digital Smile Makeovers.',
    highlights: ['Cosmetic Care', 'Teeth Whitening', 'Smile Makeovers'],
    image: '/assets/service-dental-smile.jpg',
    iconSvg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z" />
        <path d="M8 13s1.5 2 4 2 4-2 4-2" />
      </svg>
    ),
  },
  {
    id: 'physio',
    slug: 'physiotherapy',
    title: 'Physiotherapy, Rehab & Pain Management',
    category: 'dental-physio',
    categoryLabel: 'PHYSIOTHERAPY SERVICES',
    lead: 'Structured rehabilitation therapy, non-invasive pain management, sports injury recovery, and guided post-surgical physiotherapy programs.',
    highlights: ['Rehabilitation', 'Pain Management', 'Sports Recovery', 'Post-Surgical'],
    image: '/assets/service-physio.jpg',
    iconSvg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
      </svg>
    ),
  },
];

const generalFaqs: [string, string][] = [
  [
    'Are all procedures at Skin IQ Clinic performed by medical doctors?',
    'Yes. Every clinical aesthetic, dental implant, injectable, FUE transplant, and surgical procedure is performed or directly supervised by board-certified physicians, aesthetic doctors, and qualified dental surgeons.',
  ],
  [
    'How do I choose between treatments like HydraFacial, Chemical Peels, or Facial PRP?',
    'During your initial consultation, our clinicians conduct multispectral 3D skin mapping to assess dermal moisture, pigmentation depth, acne scarring, and barrier strength before recommending a tailored plan.',
  ],
  [
    'Do you offer both full body and targeted facial laser hair removal?',
    'Yes. Our triple-wavelength ice-cooled diode laser offers dedicated sessions for face, underarms, limbs, full face, and complete full body hair removal.',
  ],
  [
    'What dental and physiotherapy options can I book in one clinic?',
    'Our Dental wing covers general consultations, teeth whitening, braces, implants, and smile makeovers, while our Physiotherapy team leads pain management, rehabilitation, sports injury recovery, and post-surgical care.',
  ],
];

export default function ServicesPage() {
  const [activeCategory, setActiveCategory] = useState<'all' | CategoryKey>('all');

  const visibleCategories = CATEGORIES.filter(
    (cat) => activeCategory === 'all' || cat.key === activeCategory
  );

  return (
    <div style={{ position: 'relative', width: '100%', minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--bg)' }}>
      {/* ALL-SERVICES HERO SECTION */}
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <span className="pill" style={{ animation: 'fadeup .8s .05s both' }}>
              <i className="dot" />
              Bahria Town · Phase 7 · Rawalpindi
            </span>

            <h1 className="hero-h1" style={{ margin: '28px 0 0' }}>
              <span className="ln">
                <span className="w" style={{ animationDelay: '.15s' }}>Intelligent</span>
              </span>
              <span className="ln">
                <span className="w" style={{ animationDelay: '.3s' }}>care for skin,</span>
              </span>
              <span className="ln">
                <span className="w" style={{ animationDelay: '.45s' }}>
                  <span className="gold-text">hair &amp; smile.</span>
                </span>
              </span>
            </h1>

            <p style={{ maxWidth: '540px', margin: '28px 0 0', fontSize: '18px', lineHeight: 1.6, color: 'rgba(251,248,242,.85)', animation: 'fadeup .8s .6s both' }}>
              Complete Aesthetic &amp; Skin treatments, Laser hair removal, Hair Restoration (FUE &amp; PRP), and Dental &amp; Physiotherapy care — 100% doctor-led, sterile, and natural.
            </p>

            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'center', margin: '36px 0 0', animation: 'fadeup .8s .75s both' }}>
              <Link className="btn btn-gold" href="/contact">
                Book appointment
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 17 17 7M8 7h9v9" />
                </svg>
              </Link>
              <a className="btn btn-ghost" href="#treatments">
                Explore categories
              </a>
            </div>
          </div>

          {/* ANIMATED ORBIT WITH SERVICE CHIPS */}
          <div className="orbit">
            <div className="ring a" />
            <div className="ring b" />
            <div className="ring c" />
            <div className="sat">
              <i />
            </div>
            <div className="sat rev">
              <i />
            </div>
            <div className="glow" />

            <div className="orbit-subject">
              <img src="/assets/clinic/skiniqreeception.webp" alt="SKIN-IQ Clinic Reception Lounge" />
            </div>

            <div className="chipf" style={{ top: '4%', left: '2%', animationDelay: '.2s' }}>
              <i />
              HydraFacial &amp; Peels
            </div>
            <div className="chipf" style={{ bottom: '8%', left: '0', animationDelay: '1.5s' }}>
              <i />
              Full Body Laser
            </div>
            <div className="chipf" style={{ top: '26%', right: '-8%', animationDelay: '.9s' }}>
              <i />
              FUE &amp; Hair PRP
            </div>
            <div className="chipf" style={{ bottom: '18%', right: '-4%', animationDelay: '2.1s' }}>
              <i />
              Dental &amp; Physio
            </div>
          </div>
        </div>
      </section>

      {/* GOLD MARQUEE TICKER */}
      <div className="ticker" aria-hidden="true">
        <div className="marq">
          <span>HydraFacial &amp; Deep Cleansing</span>
          <span>Botox &amp; Dermal Fillers</span>
          <span>Skin Brightening &amp; Peels</span>
          <span>Acne &amp; Scar Care</span>
          <span>Facial PRP</span>
          <span>Face &amp; Full Body Laser</span>
          <span>FUE Hair, Beard &amp; Eyebrow</span>
          <span>Hair PRP &amp; Planning</span>
          <span>Dental Implants &amp; Braces</span>
          <span>Teeth Whitening &amp; Smile Makeovers</span>
          <span>Rehab &amp; Sports Physiotherapy</span>
          <span>HydraFacial &amp; Deep Cleansing</span>
          <span>Botox &amp; Dermal Fillers</span>
        </div>
      </div>

      {/* PANELS ACCORDION SECTION (TO-THE-POINT SUITES) */}
      <section id="suites" style={{ padding: '56px 0', background: '#14110D', color: '#FBF8F2' }}>
        <div className="wrap">
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: '24px', flexWrap: 'wrap' }}>
            <div>
              <span className="eyebrow" style={{ color: 'var(--gold-light)' }}>
                <i />
                Clinical Suites
              </span>
              <h2 style={{ margin: '16px 0 0', fontSize: '38px', letterSpacing: '-.025em' }}>
                Hover to expand our speciality suites.
              </h2>
            </div>
            <a className="btn btn-gold" href="#treatments" style={{ height: '46px', fontSize: '13.5px' }}>
              Browse all categories ↓
            </a>
          </div>

          <div className="panels" style={{ marginTop: '44px' }}>
            {/* 01 AESTHETIC & SKIN */}
            <article className="panel">
              <div className="panel-bg" style={{ backgroundImage: "url('/assets/service-hydrafacial.jpg')" }} />
              <div className="panel-overlay" />
              <div className="panel-content">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: '15px', fontWeight: 600, letterSpacing: '.14em', color: 'var(--gold-light)' }}>01</span>
                  <Link href="/services/hydrafacial" className="arr" aria-label="View Aesthetic & Skin Treatments">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M7 17 17 7M8 7h9v9" />
                    </svg>
                  </Link>
                </div>
                <div>
                  <h3 style={{ margin: '0 0 10px', fontSize: '28px', lineHeight: 1.15, fontWeight: 500, letterSpacing: '-.02em' }}>
                    <Link href="/services/hydrafacial" style={{ color: 'inherit' }}>Aesthetic &amp; Skin</Link>
                  </h3>
                  <p className="desc" style={{ margin: '0 0 14px', fontSize: '14px', lineHeight: 1.55, color: 'rgba(251,248,242,.88)' }}>
                    HydraFacial, Botox, dermal fillers, chemical peels, acne scar care &amp; facial PRP.
                  </p>
                  <div className="tags">
                    <Link href="/services/hydrafacial"><span>HydraFacial</span></Link>
                    <Link href="/services/botox"><span>Botox &amp; Fillers</span></Link>
                    <Link href="/services/skin-rejuvenation"><span>Peels</span></Link>
                    <Link href="/services/facial-prp"><span>Facial PRP</span></Link>
                  </div>
                </div>
              </div>
            </article>

            {/* 02 LASER SERVICES */}
            <article className="panel">
              <div className="panel-bg" style={{ backgroundImage: "url('/assets/service-laser.jpg')" }} />
              <div className="panel-overlay" />
              <div className="panel-content">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: '15px', fontWeight: 600, letterSpacing: '.14em', color: 'var(--gold-light)' }}>02</span>
                  <Link href="/services/laser-hair-removal" className="arr" aria-label="View Laser Services">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M7 17 17 7M8 7h9v9" />
                    </svg>
                  </Link>
                </div>
                <div>
                  <h3 style={{ margin: '0 0 10px', fontSize: '28px', lineHeight: 1.15, fontWeight: 500, letterSpacing: '-.02em' }}>
                    <Link href="/services/laser-hair-removal" style={{ color: 'inherit' }}>Laser Services</Link>
                  </h3>
                  <p className="desc" style={{ margin: '0 0 14px', fontSize: '14px', lineHeight: 1.55, color: 'rgba(251,248,242,.88)' }}>
                    Cooled diode laser hair removal for face, body, full face &amp; full body smoothness.
                  </p>
                  <div className="tags">
                    <Link href="/services/laser-hair-removal"><span>Face &amp; Full Face</span></Link>
                    <Link href="/services/laser-hair-removal"><span>Body &amp; Full Body</span></Link>
                  </div>
                </div>
              </div>
            </article>

            {/* 03 HAIR RESTORATION */}
            <article className="panel">
              <div className="panel-bg" style={{ backgroundImage: "url('/assets/service-prp-hair.jpg')" }} />
              <div className="panel-overlay" />
              <div className="panel-content">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: '15px', fontWeight: 600, letterSpacing: '.14em', color: 'var(--gold-light)' }}>03</span>
                  <Link href="/services/fue-hair-transplant" className="arr" aria-label="View Hair Restoration">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M7 17 17 7M8 7h9v9" />
                    </svg>
                  </Link>
                </div>
                <div>
                  <h3 style={{ margin: '0 0 10px', fontSize: '28px', lineHeight: 1.15, fontWeight: 500, letterSpacing: '-.02em' }}>
                    <Link href="/services/fue-hair-transplant" style={{ color: 'inherit' }}>Hair Restoration</Link>
                  </h3>
                  <p className="desc" style={{ margin: '0 0 14px', fontSize: '14px', lineHeight: 1.55, color: 'rgba(251,248,242,.88)' }}>
                    FUE hair transplants, beard &amp; eyebrow restoration, hair PRP &amp; restoration planning.
                  </p>
                  <div className="tags">
                    <Link href="/services/fue-hair-transplant"><span>FUE &amp; Beard</span></Link>
                    <Link href="/services/hair-prp"><span>Hair PRP</span></Link>
                    <Link href="/services/hair-fall-consultation"><span>Planning</span></Link>
                  </div>
                </div>
              </div>
            </article>

            {/* 04 DENTAL CARE */}
            <article className="panel">
              <div className="panel-bg" style={{ backgroundImage: "url('/assets/service-dental-smile.jpg')" }} />
              <div className="panel-overlay" />
              <div className="panel-content">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: '15px', fontWeight: 600, letterSpacing: '.14em', color: 'var(--gold-light)' }}>04</span>
                  <Link href="/services/cosmetic-dentistry" className="arr" aria-label="View Dental Care">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M7 17 17 7M8 7h9v9" />
                    </svg>
                  </Link>
                </div>
                <div>
                  <h3 style={{ margin: '0 0 10px', fontSize: '28px', lineHeight: 1.15, fontWeight: 500, letterSpacing: '-.02em' }}>
                    <Link href="/services/cosmetic-dentistry" style={{ color: 'inherit' }}>Dental Care</Link>
                  </h3>
                  <p className="desc" style={{ margin: '0 0 14px', fontSize: '14px', lineHeight: 1.55, color: 'rgba(251,248,242,.88)' }}>
                    Consultations, cosmetic care, teeth whitening, implants, braces &amp; smile makeovers.
                  </p>
                  <div className="tags">
                    <Link href="/services/cosmetic-dentistry"><span>Smile Makeovers</span></Link>
                    <Link href="/services/dental-implants"><span>Implants &amp; Braces</span></Link>
                  </div>
                </div>
              </div>
            </article>

            {/* 05 PHYSIOTHERAPY */}
            <article className="panel">
              <div className="panel-bg" style={{ backgroundImage: "url('/assets/service-physio.jpg')" }} />
              <div className="panel-overlay" />
              <div className="panel-content">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: '15px', fontWeight: 600, letterSpacing: '.14em', color: 'var(--gold-light)' }}>05</span>
                  <Link href="/services/physiotherapy" className="arr" aria-label="View Physiotherapy">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M7 17 17 7M8 7h9v9" />
                    </svg>
                  </Link>
                </div>
                <div>
                  <h3 style={{ margin: '0 0 10px', fontSize: '28px', lineHeight: 1.15, fontWeight: 500, letterSpacing: '-.02em' }}>
                    <Link href="/services/physiotherapy" style={{ color: 'inherit' }}>Physiotherapy</Link>
                  </h3>
                  <p className="desc" style={{ margin: '0 0 14px', fontSize: '14px', lineHeight: 1.55, color: 'rgba(251,248,242,.88)' }}>
                    Rehabilitation therapy, pain management, sports injury recovery &amp; post-surgical care.
                  </p>
                  <div className="tags">
                    <Link href="/services/physiotherapy"><span>Rehab &amp; Pain</span></Link>
                    <Link href="/services/physiotherapy"><span>Sports &amp; Post-Op</span></Link>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* FILTERABLE DIRECTORY BY EXACT CATEGORY */}
      <div className="filter-bar">
        <div className="wrap">
          <div className="filter-track" role="tablist">
            <button
              className={`f-btn ${activeCategory === 'all' ? 'active' : ''}`}
              onClick={() => setActiveCategory('all')}
              role="tab"
            >
              All Categories <span className="badge">{servicesList.length}</span>
            </button>
            <button
              className={`f-btn ${activeCategory === 'skin' ? 'active' : ''}`}
              onClick={() => setActiveCategory('skin')}
              role="tab"
            >
              Aesthetic &amp; Skin Treatments <span className="badge">5</span>
            </button>
            <button
              className={`f-btn ${activeCategory === 'laser' ? 'active' : ''}`}
              onClick={() => setActiveCategory('laser')}
              role="tab"
            >
              Laser Services <span className="badge">1</span>
            </button>
            <button
              className={`f-btn ${activeCategory === 'hair' ? 'active' : ''}`}
              onClick={() => setActiveCategory('hair')}
              role="tab"
            >
              Hair Restoration <span className="badge">3</span>
            </button>
            <button
              className={`f-btn ${activeCategory === 'dental-physio' ? 'active' : ''}`}
              onClick={() => setActiveCategory('dental-physio')}
              role="tab"
            >
              Dental &amp; Physiotherapy Services <span className="badge">3</span>
            </button>
          </div>
        </div>
      </div>

      <section id="treatments" style={{ padding: '48px 0 64px', background: 'var(--bg)' }}>
        <div className="wrap" style={{ display: 'flex', flexDirection: 'column', gap: '48px' }}>
          {visibleCategories.map((cat) => {
            const catItems = servicesList.filter((item) => item.category === cat.key);
            return (
              <div key={cat.key}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'flex-end',
                    justifyContent: 'space-between',
                    gap: '20px',
                    flexWrap: 'wrap',
                    paddingBottom: '20px',
                    marginBottom: '32px',
                    borderBottom: '1px solid var(--line)',
                  }}
                >
                  <div>
                    <span className="eyebrow">
                      <i />
                      {cat.eyebrow}
                    </span>
                    <h2 style={{ margin: '10px 0 6px', fontSize: 'clamp(1.6rem, 2.8vw, 32px)', fontWeight: 600, letterSpacing: '-.025em' }}>
                      {cat.title}
                    </h2>
                    <p style={{ margin: 0, fontSize: '15px', color: 'var(--muted)' }}>{cat.subtitle}</p>
                  </div>
                </div>

                <div className="services-grid">
                  {catItems.map((service) => (
                    <article key={service.id} className="fc">
                      <div className="fc-thumb">
                        <Link href={`/services/${service.slug}`}>
                          <img src={service.image} alt={service.title} />
                        </Link>
                      </div>
                      <div className="fc-head">
                        <span className="ic">{service.iconSvg}</span>
                        <span style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '.12em', color: 'var(--gold-deep)' }}>
                          {service.categoryLabel}
                        </span>
                      </div>
                      <h3 style={{ margin: '14px 0 8px', fontSize: '21px', lineHeight: 1.25, fontWeight: 600 }}>
                        <Link href={`/services/${service.slug}`}>{service.title}</Link>
                      </h3>
                      <p style={{ margin: '0 0 16px', fontSize: '14.5px', lineHeight: 1.6, color: 'var(--muted)' }}>
                        {service.lead}
                      </p>
                      {service.highlights && (
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '18px' }}>
                          {service.highlights.map((tag) => (
                            <span
                              key={tag}
                              style={{
                                fontSize: '11.5px',
                                fontWeight: 600,
                                padding: '4px 10px',
                                borderRadius: '999px',
                                background: 'var(--ivory)',
                                border: '1px solid var(--line)',
                                color: 'var(--gold-deep)',
                              }}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                      <div style={{ display: 'flex', gap: '10px', marginTop: 'auto', flexWrap: 'wrap' }}>
                        <Link
                          className="btn btn-ink"
                          href={`/services/${service.slug}`}
                          style={{ height: '44px', padding: '0 20px', fontSize: '13.5px' }}
                        >
                          View details
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M7 17 17 7M8 7h9v9" />
                          </svg>
                        </Link>
                        <Link
                          className="btn btn-gold"
                          href="/contact"
                          style={{ height: '44px', padding: '0 20px', fontSize: '13.5px' }}
                        >
                          Book
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* BOOK APPOINTMENT BUTTON */}
      <section style={{ padding: '36px 0', background: 'var(--bg-alt)', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)', textAlign: 'center' }}>
        <div className="wrap">
          <Link
            href="/contact"
            className="btn btn-gold"
            style={{
              height: '52px',
              padding: '0 38px',
              fontSize: '15.5px',
              fontWeight: 700,
              borderRadius: '999px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              boxShadow: '0 6px 20px rgba(184, 138, 60, 0.28)',
            }}
          >
            <span>Book Appointment</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M7 17 17 7M8 7h9v9" />
            </svg>
          </Link>
        </div>
      </section>

      {/* FREQUENTLY ASKED QUESTIONS */}
      <FaqAccordion faqs={generalFaqs} title="Questions we hear most" waLink={true} />

      {/* FINAL CRO CTA BANNER */}
      <section id="book" style={{ padding: '36px 0 56px', background: 'var(--bg)' }}>
        <div className="wrap">
          <div className="ctap">
            <div
              style={{
                position: 'absolute',
                right: 0,
                top: 0,
                bottom: 0,
                width: '55%',
                backgroundImage: 'radial-gradient(ellipse at center, rgba(216,182,106,.2), transparent 75%), url("https://images.pexels.com/photos/3865712/pexels-photo-3865712.jpeg?auto=compress&cs=tinysrgb&w=1200")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                opacity: 0.28,
                mixBlendMode: 'luminosity',
                pointerEvents: 'none',
              }}
            />
            <img
              className="ctamark"
              src="/assets/c334e950b42ba58b44bab811ea44f345.png"
              alt=""
            />
            <span className="eyebrow" style={{ color: '#14110D' }}>
              <i />
              Book your visit
            </span>
            <h2 className="cta-h" style={{ position: 'relative', maxWidth: '760px', margin: '24px 0 0', fontSize: 'clamp(36px, 5vw, 76px)', lineHeight: 1.05, fontWeight: 500, letterSpacing: '-.035em' }}>
              Your most confident self starts here.
            </h2>
            <p style={{ position: 'relative', maxWidth: '480px', margin: '24px 0 0', fontSize: '18px', lineHeight: 1.55, color: '#2a2116' }}>
              Book your appointment with our medical, dental and aesthetic team at Plaza 28, Acantilado Commercial, Phase 7, Bahria Town, Rawalpindi today.
            </p>
            <div style={{ position: 'relative', display: 'flex', gap: '14px', flexWrap: 'wrap', marginTop: '36px' }}>
              <a
                className="btn btn-ink"
                href="https://wa.me/923364411112?text=Hi%20Skin%20IQ%20Clinic%20Bahria%20Town,%20I%20would%20like%20to%20book%20an%20appointment."
                target="_blank"
                rel="noopener noreferrer"
              >
                Book via WhatsApp
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M7 17 17 7M8 7h9v9" />
                </svg>
              </a>
              <a className="btn btn-ghost" href="tel:+923364411112" style={{ color: '#14110D', borderColor: '#14110D' }}>
                +92 336 4411112
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
