import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us | SKIN-IQ Intelligent Medical Aesthetics',
  description:
    'Discover SKIN-IQ clinic in Bahria Town, Rawalpindi. Learn about our doctor-led philosophy, diagnostic facial mapping, cellular longevity ethos, and medical leadership team.',
};

export default function AboutPage() {
  return (
    <div style={{ position: 'relative', width: '100%', minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--bg)' }}>
      {/* HERO SECTION */}
      <section className="about-hero">
        <div className="wrap about-hero-grid">
          <div>
            <span className="pill" style={{ animation: 'fadeup .8s .05s both' }}>
              <i className="dot" />
              Our Story &amp; Clinical Ethos
            </span>
            <h1 style={{ margin: '28px 0 0', fontSize: 'clamp(32px, 5vw, 76px)', lineHeight: 1.08, fontWeight: 500, letterSpacing: '-.035em' }}>
              Aesthetics guided by science.<br />
              <span className="gold-text">Restoring your natural harmony.</span>
            </h1>
            <p style={{ maxWidth: '540px', margin: '32px 0 0', fontSize: '18px', lineHeight: 1.65, color: 'rgba(251, 248, 242, 0.78)', animation: 'fadeup .9s .5s both' }}>
              SKIN-IQ was founded on a simple medical truth: the most breathtaking aesthetic results are the ones no one can detect. We combine state-of-the-art diagnostic imaging with anatomical restraint, ensuring every treatment honours your unique facial identity.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap', marginTop: '40px', animation: 'fadeup .9s .7s both' }}>
              <Link className="btn btn-gold" href="/contact">
                Book consultation
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M7 17 17 7M8 7h9v9" />
                </svg>
              </Link>
              <a className="btn btn-ghost" href="#clinic-space">
                The Clinic Space
              </a>
            </div>
          </div>

          {/* Hero Interactive Visual Frame with Floating Badges */}
          <div className="about-hero-visual-col">
            <div className="hero-visual-frame" style={{ animation: 'fadeup 1.1s .3s both' }}>
              <img
                src="https://images.pexels.com/photos/3762871/pexels-photo-3762871.jpeg?auto=compress&cs=tinysrgb&w=1000"
                alt="Clinical aesthetic skin consultation"
              />
              <div className="hero-visual-overlay" />
            </div>
            <div className="about-hero-chips">
              <span className="chipf chipf-1">
                <i />
                100% Doctor &amp; Clinician Led
              </span>
              <span className="chipf chipf-2">
                <i />
                Cellular Longevity Focus
              </span>
              <span className="chipf chipf-3">
                <i />
                Diagnostic Facial Mapping
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* CLINIC STATS BANNER */}
      <section style={{ marginTop: '-32px', position: 'relative', zIndex: 5 }}>
        <div className="wrap">
          <div className="stats-banner">
            <div>
              <div style={{ fontSize: '48px', lineHeight: 1, fontWeight: 700, color: 'var(--gold-light)' }}>1,400+</div>
              <div style={{ marginTop: '12px', fontSize: '14px', color: 'rgba(251,248,242,.75)', lineHeight: 1.5 }}>
                Bespoke treatment protocols safely completed
              </div>
            </div>
            <div>
              <div style={{ fontSize: '48px', lineHeight: 1, fontWeight: 700, color: 'var(--gold-light)' }}>
                4.98<span style={{ fontSize: '26px', color: 'var(--gold)' }}>/5</span>
              </div>
              <div style={{ marginTop: '12px', fontSize: '14px', color: 'rgba(251,248,242,.75)', lineHeight: 1.5 }}>
                Independent verified patient satisfaction score
              </div>
            </div>
            <div>
              <div style={{ fontSize: '48px', lineHeight: 1, fontWeight: 700, color: 'var(--gold-light)' }}>14</div>
              <div style={{ marginTop: '12px', fontSize: '14px', color: 'rgba(251,248,242,.75)', lineHeight: 1.5 }}>
                Dermal metrics evaluated in your 3D facial scan
              </div>
            </div>
            <div>
              <div style={{ fontSize: '48px', lineHeight: 1, fontWeight: 700, color: 'var(--gold-light)' }}>0%</div>
              <div style={{ marginTop: '12px', fontSize: '14px', color: 'rgba(251,248,242,.75)', lineHeight: 1.5 }}>
                Commission sales scripts or pre-packaged pressure
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OUR PHILOSOPHY */}
      <section id="philosophy" style={{ padding: '56px 0', background: 'var(--bg)' }}>
        <div className="wrap">
          <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto' }}>
            <span className="eyebrow">
              <i />
              The SKIN-IQ Standard
              <i />
            </span>
            <h2 style={{ fontSize: 'clamp(32px, 4vw, 54px)', lineHeight: 1.15, fontWeight: 500, letterSpacing: '-.03em', marginTop: '18px' }}>
              Three principles that shape every treatment.
            </h2>
            <p style={{ margin: '20px 0 0', fontSize: '17px', lineHeight: 1.65, color: 'var(--muted)' }}>
              We reject the cookie-cutter aesthetic model. Everything we formulate begins with your anatomy and finishes with your natural expression.
            </p>
          </div>

          <div className="p-cards">
            {/* Pillar 1 */}
            <article className="p-card">
              <div>
                <div className="p-num">01 / DIAGNOSTIC RIGOR</div>
                <div className="p-thumb">
                  <img
                    src="https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=800"
                    alt="Facial skin mapping"
                  />
                </div>
                <h3 style={{ margin: '0 0 14px', fontSize: '24px', lineHeight: 1.2, fontWeight: 600 }}>Diagnosis Before Design</h3>
                <p style={{ margin: 0, fontSize: '15px', lineHeight: 1.65, color: 'var(--muted)' }}>
                  We never inject or treat on impulse. Using multispectral skin analysis, we measure hydration, dermal depth, melanin dispersion, and subcutaneous volume loss first. Your treatment plan is built on facts, not guesswork.
                </p>
              </div>
            </article>

            {/* Pillar 2 */}
            <article className="p-card">
              <div>
                <div className="p-num">02 / ANATOMICAL HARMONY</div>
                <div className="p-thumb">
                  <img
                    src="https://images.pexels.com/photos/3762453/pexels-photo-3762453.jpeg?auto=compress&cs=tinysrgb&w=800"
                    alt="Natural aesthetic balance"
                  />
                </div>
                <h3 style={{ margin: '0 0 14px', fontSize: '24px', lineHeight: 1.2, fontWeight: 600 }}>The Golden Ratio of Restraint</h3>
                <p style={{ margin: 0, fontSize: '15px', lineHeight: 1.65, color: 'var(--muted)' }}>
                  True elegance is invisible. We practice micro-dosing and targeted structural support rather than aggressive volumization. Your face remains emotive, vibrant, and expressive—never frozen or overfilled.
                </p>
              </div>
            </article>

            {/* Pillar 3 */}
            <article className="p-card">
              <div>
                <div className="p-num">03 / CELLULAR LONGEVITY</div>
                <div className="p-thumb">
                  <img
                    src="https://plus.unsplash.com/premium_photo-1661573078797-2126237e4de7?auto=format&fit=crop&w=800&q=80"
                    alt="Laser resurfacing and cellular regeneration"
                  />
                </div>
                <h3 style={{ margin: '0 0 14px', fontSize: '24px', lineHeight: 1.2, fontWeight: 600 }}>Cellular Longevity</h3>
                <p style={{ margin: 0, fontSize: '15px', lineHeight: 1.65, color: 'var(--muted)' }}>
                  Quick fixes fade fast. We treat aging at the cellular root with medical lasers, bio-stimulators, and barrier restoration protocols designed to trigger your skin&apos;s own natural collagen synthesis year after year.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* THE CLINIC SPACE (WITH TREATMENTAREA2 BG & TRANSPARENT CARDS) */}
      <section id="clinic-space" className="about-clinic-space-section">
        <div className="clinic-space-bg-overlay" aria-hidden="true" />
        <div className="wrap" style={{ position: 'relative', zIndex: 2 }}>
          <div className="clinic-space-header">
            <span className="eyebrow dk">
              <i />
              The Clinic Space
              <i />
            </span>
            <h2 className="clinic-space-title">
              Designed for calm, clarity &amp; <span className="gold-text">comfort.</span>
            </h2>
            <p className="clinic-space-lead">
              Our private suites at Plaza 28, Acantilado Commercial, Phase 7, Bahria Town, Rawalpindi are tailored to feel tranquil rather than clinical—ensuring your appointments are moments of self-care, reflection, and quiet confidence.
            </p>
          </div>

          <div className="clinic-space-grid">
            {/* Transparent Card 1 */}
            <div className="clinic-space-card">
              <div>
                <div className="clinic-space-card-badge">01 / SUITE</div>
                <div className="clinic-space-tag">Consultation Room</div>
                <h3 className="clinic-space-card-title">Private &amp; Confidential Consultation</h3>
                <p className="clinic-space-card-desc">
                  Dedicated soundproof suites designed for unhurried discussions with our physicians, facial mapping biometrics, and bespoke treatment planning.
                </p>
              </div>
              <div className="clinic-space-card-footer">
                <span className="clinic-space-chip">• Acoustic Privacy</span>
                <span className="clinic-space-chip">• Facial AI Mapping</span>
              </div>
            </div>

            {/* Transparent Card 2 */}
            <div className="clinic-space-card">
              <div>
                <div className="clinic-space-card-badge">02 / STERILE</div>
                <div className="clinic-space-tag">Aesthetic Suite</div>
                <h3 className="clinic-space-card-title">Hospital-Grade Sterility &amp; Care</h3>
                <p className="clinic-space-card-desc">
                  Surgically sanitized procedure suites equipped with advanced laser workstations, ergonomic hydraulic beds, and medical autoclave sterilization.
                </p>
              </div>
              <div className="clinic-space-card-footer">
                <span className="clinic-space-chip">• Hospital-Grade Hygiene</span>
                <span className="clinic-space-chip">• Advanced Lasers</span>
              </div>
            </div>

            {/* Transparent Card 3 */}
            <div className="clinic-space-card">
              <div>
                <div className="clinic-space-card-badge">03 / APOTHECARY</div>
                <div className="clinic-space-tag">Diagnostic Apothecary</div>
                <h3 className="clinic-space-card-title">Custom Compounded Formulations</h3>
                <p className="clinic-space-card-desc">
                  Tailored skin infusions, clinical mesotherapy cocktails, and medical-grade active formulations blended specifically to honor your skin&apos;s unique biometrics.
                </p>
              </div>
              <div className="clinic-space-card-footer">
                <span className="clinic-space-chip">• Targeted Actives</span>
                <span className="clinic-space-chip">• Tailored Infusions</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section style={{ padding: '48px 0 56px', background: 'var(--bg)' }}>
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
              Start Your Journey
            </span>
            <h2 style={{ position: 'relative', maxWidth: '760px', margin: '24px 0 0', fontSize: 'clamp(36px, 5vw, 74px)', lineHeight: 1.08, fontWeight: 500, letterSpacing: '-.035em' }}>
              Your most confident skin begins with a conversation.
            </h2>
            <p style={{ position: 'relative', maxWidth: '500px', margin: '24px 0 0', fontSize: '18px', lineHeight: 1.6, color: '#2a2116' }}>
              Schedule your comprehensive facial mapping with our lead clinicians. We will listen to your goals, analyze your dermal metrics, and build a plan tailored to you alone.
            </p>
            <div style={{ position: 'relative', display: 'flex', gap: '14px', flexWrap: 'wrap', marginTop: '36px' }}>
              <Link className="btn btn-ink" href="/contact">
                Book a consultation
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M7 17 17 7M8 7h9v9" />
                </svg>
              </Link>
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
