import React from 'react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { SERVICES_DATA, ALL_SERVICE_SLUGS } from '@/data/servicesData';
import ProcessTimeline from '@/components/ProcessTimeline';
import CompareSlider from '@/components/CompareSlider';
import FaqAccordion from '@/components/FaqAccordion';
import CroBookingCard from '@/components/CroBookingCard';
import MotionReveal from '@/components/MotionReveal';
import {
  IconCheckCircleSolid,
  IconClockSolid,
  IconCalendarSolid,
  IconMapPinSolid,
  IconPhoneSolid,
  IconMedicalUserSolid,
  IconSparkleSolid,
  IconHeartSolid,
  IconArrowRightSolid,
} from '@/components/SolidIcons';

interface ServiceClinicalMeta {
  hero: string;
  procedureBadge: string;
  duration: string;
  downtime: string;
  comfort: string;
}

const SERVICE_META: Record<string, ServiceClinicalMeta> = {
  'hydrafacial': {
    hero: '/assets/services/ai-hydrafacial.jpg',
    procedureBadge: 'Patented Vortex-Fusion®',
    duration: '30 – 45 Mins',
    downtime: 'Zero Downtime',
    comfort: 'Cooling & Pain-Free',
  },
  'botox': {
    hero: '/assets/services/ai-botox.jpg',
    procedureBadge: 'FDA-Approved Allergan',
    duration: '15 – 25 Mins',
    downtime: 'Zero Downtime',
    comfort: 'Topical Cooling + Micro-Needle',
  },
  'skin-rejuvenation': {
    hero: '/assets/services/ai-skin-rejuvenation.jpg',
    procedureBadge: 'Melanin-Safe Protocol',
    duration: '35 Mins',
    downtime: 'Minimal (1–2 Days)',
    comfort: 'Gentle Tingling Only',
  },
  'acne-scar-care': {
    hero: '/assets/services/ai-acne-scar-care.jpg',
    procedureBadge: 'Subcision + RF Remodeling',
    duration: '45 Mins',
    downtime: '24 – 48 Hours Pinkness',
    comfort: 'Prescription Numbing',
  },
  'facial-prp': {
    hero: '/assets/services/ai-facial-prp.jpg',
    procedureBadge: 'Swiss Centrifuged PRP',
    duration: '40 Mins',
    downtime: '24 Hours Light Flush',
    comfort: 'Topical Anaesthetic',
  },
  'laser-hair-removal': {
    hero: '/assets/services/ai-laser-hair-removal.jpg',
    procedureBadge: '-4°C Sapphire Ice Cooling',
    duration: '15 – 40 Mins',
    downtime: 'Zero Downtime',
    comfort: 'Sub-Zero Sapphire Chill',
  },
  'fue-hair-transplant': {
    hero: '/assets/services/ai-fue-hair-transplant.jpg',
    procedureBadge: 'Micro-Sapphire FUE',
    duration: '1 Day Session',
    downtime: '3 – 5 Days Recovery',
    comfort: 'Local Anaesthesia',
  },
  'hair-prp': {
    hero: '/assets/services/ai-hair-prp.jpg',
    procedureBadge: 'Autologous GFC + PRP',
    duration: '45 Mins',
    downtime: 'Zero Downtime',
    comfort: 'Topical Numbing',
  },
  'hair-fall-consultation': {
    hero: '/assets/services/ai-hair-fall-consultation.jpg',
    procedureBadge: '50x Digital Trichoscopy',
    duration: '25 – 30 Mins',
    downtime: 'None',
    comfort: 'Non-Invasive Imaging',
  },
  'dental-implants': {
    hero: '/assets/services/ai-dental-implants.jpg',
    procedureBadge: 'Swiss Titanium + CBCT 3D',
    duration: '45 – 60 Mins',
    downtime: '24 Hours Mild Tenderness',
    comfort: 'Local Anaesthetic',
  },
  'cosmetic-dentistry': {
    hero: '/assets/services/ai-cosmetic-dentistry.jpg',
    procedureBadge: 'e.max® Porcelain & Zoom',
    duration: '45 – 60 Mins',
    downtime: 'Zero Downtime',
    comfort: 'Minimally Invasive Prep',
  },
  'physiotherapy': {
    hero: '/assets/services/ai-physiotherapy.jpg',
    procedureBadge: 'Computerized Decompression',
    duration: '30 – 45 Mins',
    downtime: 'Zero Downtime',
    comfort: 'Gentle Therapeutic Release',
  },
};

const FALLBACK_META: ServiceClinicalMeta = {
  hero: '/assets/services/ai-hydrafacial.jpg',
  procedureBadge: 'Doctor-Led Excellence',
  duration: '30 – 45 Mins',
  downtime: 'Minimal / None',
  comfort: 'Clinical Comfort Protocol',
};

interface PageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return ALL_SERVICE_SLUGS.map((slug) => ({
    slug,
  }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const service = SERVICES_DATA[params.slug];
  if (!service) {
    return { title: 'Service Not Found | Skin IQ Clinic' };
  }
  return {
    title: `${service.title} | Skin IQ Clinic Bahria Town`,
    description: service.lead,
  };
}

export default function ServiceDetailPage({ params }: PageProps) {
  const service = SERVICES_DATA[params.slug];
  if (!service) {
    notFound();
  }

  const meta = SERVICE_META[params.slug] || FALLBACK_META;

  return (
    <div className="cro-service-page">
      {/* ── 1. TO-THE-POINT HERO SECTION ── */}
      <section className="cro-hero">
        <div className="wrap">
          <nav className="cro-breadcrumb cro-anim-fadeup" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span className="cro-bc-sep">/</span>
            <Link href="/services">{service.breadcrumb[0]}</Link>
            <span className="cro-bc-sep">/</span>
            <span>{service.breadcrumb[1]}</span>
          </nav>

          <div className="cro-hero-grid">
            <div className="cro-hero-left">
              <div className="cro-location-pill cro-anim-fadeup" style={{ animationDelay: '50ms' }}>
                <IconMapPinSolid size={14} />
                <span>Bahria Town · Phase 7 · Rawalpindi</span>
              </div>

              <h1 className="cro-hero-h1 cro-anim-fadeup" style={{ animationDelay: '110ms' }}>
                {service.h1_1}
                <br />
                <span className="gold-text">{service.h1_2}</span>
              </h1>

              <p className="cro-hero-lead cro-anim-fadeup" style={{ animationDelay: '170ms' }}>
                {service.lead}
              </p>

              <ul className="cro-benefit-list cro-anim-fadeup" style={{ animationDelay: '230ms' }}>
                {service.ticks.map((tick, i) => (
                  <li key={i}>
                    <IconCheckCircleSolid size={19} className="cro-benefit-icon" />
                    <span>{tick}</span>
                  </li>
                ))}
              </ul>

              <div className="cro-hero-cta-group cro-anim-fadeup" style={{ animationDelay: '290ms' }}>
                <Link href="/contact" className="btn-solid-gold cro-btn-lg">
                  <IconCalendarSolid size={17} />
                  <span>Book Consultation</span>
                  <IconArrowRightSolid size={16} />
                </Link>

                <a href="tel:+923364411112" className="btn-solid-ink cro-btn-lg">
                  <IconPhoneSolid size={16} />
                  <span>Call Now: +92 336 4411112</span>
                </a>
              </div>
            </div>

            <div className="cro-hero-right cro-anim-scale" style={{ animationDelay: '140ms' }}>
              <div className="cro-hero-image-frame">
                <img
                  src={meta.hero}
                  alt={`${service.breadcrumb[1]} treatment at Skin IQ Clinic`}
                  className="cro-hero-card-img"
                />
                <div className="cro-hero-img-gradient" />

                <div className="cro-floating-badge cro-badge-bottom">
                  <div className="cro-badge-icon-box">
                    <IconSparkleSolid size={18} />
                  </div>
                  <div>
                    <strong>{meta.procedureBadge}</strong>
                    <small>PMDC Doctor-Led Care</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. TREATMENT SPECIFICATIONS BAR ── */}
      <section className="cro-snapshot-bar" aria-label="Treatment specifications">
        <div className="wrap">
          <div className="cro-snapshot-grid">
            <div className="cro-snapshot-item">
              <div className="cro-snap-icon-box">
                <IconClockSolid size={20} />
              </div>
              <div>
                <small>Duration</small>
                <strong>{meta.duration}</strong>
              </div>
            </div>

            <div className="cro-snapshot-item">
              <div className="cro-snap-icon-box">
                <IconSparkleSolid size={20} />
              </div>
              <div>
                <small>Downtime</small>
                <strong>{meta.downtime}</strong>
              </div>
            </div>

            <div className="cro-snapshot-item">
              <div className="cro-snap-icon-box">
                <IconMedicalUserSolid size={20} />
              </div>
              <div>
                <small>Specialist</small>
                <strong>PMDC Registered Doctor</strong>
              </div>
            </div>

            <div className="cro-snapshot-item">
              <div className="cro-snap-icon-box">
                <IconHeartSolid size={20} />
              </div>
              <div>
                <small>Comfort</small>
                <strong>{meta.comfort}</strong>
              </div>
            </div>

            <div className="cro-snapshot-item">
              <div className="cro-snap-icon-box">
                <IconMapPinSolid size={20} />
              </div>
              <div>
                <small>Location</small>
                <strong>Bahria Town Phase 7</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. ANIMATED 4-STEP PROCESS ── */}
      <ProcessTimeline
        title={service.process_title}
        sub={service.process_sub}
        steps={service.process}
      />

      {/* ── 4. BEFORE / AFTER PROOF & CASE CARD ── */}
      <section className="cro-section cro-results-section" id="results">
        <div className="wrap">
          <MotionReveal>
            <div className="cro-results-layout">
              <div className="cro-slider-wrapper">
                <CompareSlider
                  beforeImg={service.compare_before_img}
                  afterImg={service.compare_after_img}
                  beforeAlt="Before clinical baseline"
                  afterAlt="After treatment result"
                />
                <span className="cro-slider-hint">Drag slider to compare baseline vs. result</span>
              </div>

              <div className="sd-case-card cro-dossier-card">
                <h3>{service.case_title}</h3>
                <dl>
                  {service.case_data.map(([dt, dd], idx) => (
                    <React.Fragment key={idx}>
                      <dt>{dt}</dt>
                      <dd>{dd}</dd>
                    </React.Fragment>
                  ))}
                </dl>
                <Link
                  href="/contact"
                  className="btn-solid-gold cro-dossier-btn"
                  style={{ marginTop: '24px' }}
                >
                  <span>Get My Treatment Plan</span>
                  <IconArrowRightSolid size={16} />
                </Link>
                <p className="fine">
                  Illustrative verified outcome. Results vary from person to person.
                </p>
              </div>
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* ── 5. DIRECT BOOKING SECTION ── */}
      <section className="cro-section cro-booking-section">
        <div className="wrap">
          <MotionReveal>
            <div className="cro-booking-container">
              <div className="cro-booking-intro">
                <span className="eyebrow"><i />Appointments</span>
                <h2>{service.cta_h2}</h2>
                <p>{service.cta_text}</p>

                <div className="cro-clinic-meta">
                  <div className="cro-clinic-meta-row">
                    <IconMapPinSolid size={17} className="cro-gold-icon" />
                    <span>Plaza 28, Acantilado Commercial, Phase 7, Bahria Town, Rawalpindi</span>
                  </div>
                  <div className="cro-clinic-meta-row">
                    <IconPhoneSolid size={16} className="cro-gold-icon" />
                    <a href="tel:+923364411112" style={{ color: 'inherit', textDecoration: 'none' }}>+92 336 4411112</a>
                  </div>
                  <div className="cro-clinic-meta-row">
                    <IconClockSolid size={16} className="cro-gold-icon" />
                    <span>Mon – Sat: 11:00 AM – 9:00 PM</span>
                  </div>
                </div>

                <div style={{ marginTop: '24px' }}>
                  <a href="tel:+923364411112" className="btn-solid-ink cro-btn-lg" style={{ width: '100%', justifyContent: 'center' }}>
                    <IconPhoneSolid size={16} />
                    <span>Call Now: +92 336 4411112</span>
                  </a>
                </div>
              </div>

              <div className="cro-booking-form-wrapper">
                <CroBookingCard serviceTitle={service.breadcrumb[1]} />
              </div>
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* ── 6. FAQ ACCORDION ── */}
      <FaqAccordion faqs={service.faqs} />
    </div>
  );
}
