import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import FaqAccordion from '@/components/FaqAccordion';
import ReviewsSlider from '@/components/ReviewsSlider';
import TypewriterHero from '@/components/TypewriterHero';
import MethodTimeline from '@/components/MethodTimeline';
import CategoryHoverDeck from '@/components/CategoryHoverDeck';

export const metadata: Metadata = {
  title: 'SKIN-IQ Clinic | Aesthetic, Dermatology, Dental & Wellness | Bahria Town Rawalpindi',
  description:
    'Skin IQ Clinic is an aesthetic, dermatology, dental and wellness clinic in Bahria Town, Rawalpindi. Offering HydraFacial, Botox, Laser Hair Removal, Hair PRP, and Dental Implants.',
};

const HOME_FAQS: [string, string][] = [
  [
    'What happens during my first consultation?',
    'We perform a comprehensive 3D digital facial or dental assessment. Our medical specialists examine your concerns and present a written, pressure-free treatment plan before you commit to anything.',
  ],
  [
    'Are your treatments doctor-led?',
    'Yes, 100%. All injectable, laser, and dental procedures are prescribed and performed by licensed aesthetic doctors, dental surgeons, and senior certified clinicians.',
  ],
  [
    'Where is the clinic located in Bahria Town?',
    'We are located centrally in Bahria Town, Rawalpindi, offering easy access, dedicated patient parking, and complete clinical privacy.',
  ],
  [
    'How do I book an appointment or check slots?',
    'You can book directly via our online booking form, call our clinic reception at +92 336 4411112, or chat with our 24/7 WhatsApp Concierge.',
  ],
];

export default function HomePage() {
  return (
    <>
      {/* 1. HERO SECTION WITH SPEED RAMPS VIDEO BACKGROUND */}
      <section className="hero">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="hero-video-bg"
        >
          <source src="/assets/hero-video/speed-ramps.webm" type="video/webm" />
          <source src="/assets/speed-ramps.webm" type="video/webm" />
        </video>
        <div className="hero-video-overlay" />

        <div className="wrap" style={{ position: 'relative', zIndex: 2 }}>
          <div className="hero-centered">
            <span className="pill" style={{ animation: 'fadeup .8s .05s both' }}>
              <i className="dot" />
              Bahria Town · Phase 7 · Rawalpindi
            </span>
            <h1 className="hero-h1" style={{ textAlign: 'center', marginTop: '24px' }}>
              <span className="ln" style={{ display: 'block', textAlign: 'center' }}>
                <span className="w">Advanced Care in</span>
              </span>
              <span className="ln" style={{ display: 'block', textAlign: 'center', minHeight: '1.15em' }}>
                <TypewriterHero />
              </span>
            </h1>

            <div className="hero-cta-group" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px', flexWrap: 'wrap', marginTop: '36px', animation: 'fadeup .9s .4s both' }}>
              <Link href="/contact" className="btn btn-gold">
                Book consultation
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M7 17 17 7M8 7h9v9" />
                </svg>
              </Link>
              <Link href="/services" className="btn btn-ghost">
                Explore treatments
              </Link>
            </div>
          </div>
        </div>
        <div className="mouse" aria-hidden="true" />
      </section>

      {/* 2. TICKER BANNER */}
      <div className="ticker" aria-hidden="true">
        <div className="marq">
          <span>HydraFacial &amp; Deep Cleansing</span>
          <span>Botox &amp; Dermal Fillers</span>
          <span>Skin Brightening &amp; Chemical Peels</span>
          <span>Acne &amp; Scar Care</span>
          <span>Facial PRP</span>
          <span>Face &amp; Full Body Laser</span>
          <span>FUE Hair, Beard &amp; Eyebrow</span>
          <span>Hair PRP &amp; Planning</span>
          <span>Dental Implants &amp; Braces</span>
          <span>Teeth Whitening &amp; Smile Makeovers</span>
          <span>Physiotherapy &amp; Rehab</span>
          <span>HydraFacial &amp; Deep Cleansing</span>
          <span>Botox &amp; Dermal Fillers</span>
          <span>FUE Hair, Beard &amp; Eyebrow</span>
        </div>
      </div>

      {/* 3. ABOUT SECTION & 3 PILLARS */}
      <section className="home-about-section">
        <div className="wrap">
          <div className="home-about-intro">
            <div>
              <span className="eyebrow"><i></i>About SKIN-IQ</span>
              <p style={{ margin: '28px 0 0', fontSize: 'clamp(1.75rem, 3.6vw, 44px)', lineHeight: 1.25, fontWeight: 300, letterSpacing: '-.025em' }}>
                We look closely before we treat. Every plan blends medical precision with an artist’s eye, so your results are balanced, natural and entirely yours.
              </p>
              <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', marginTop: '36px' }}>
                <Link href="/about" className="btn btn-ink">
                  About our clinic &amp; team
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M7 17 17 7M8 7h9v9" />
                  </svg>
                </Link>
                <Link href="/#method" className="btn btn-outline" style={{ borderRadius: '999px' }}>
                  How we work
                </Link>
              </div>
            </div>

            <div className="home-about-badge">
              <svg viewBox="0 0 240 240" width="240" height="240" aria-hidden="true" style={{ position: 'absolute', inset: 0, animation: 'spin 22s linear infinite' }}>
                <defs>
                  <path id="skiniq-circ" d="M120,120 m-100,0 a100,100 0 1,1 200,0 a100,100 0 1,1 -200,0" />
                </defs>
                <text fontSize="14" fontWeight="600" fill="#8A6420">
                  <textPath href="#skiniq-circ" textLength="618" lengthAdjust="spacing">
                    SKIN-IQ · INTELLIGENT SKIN CARE · SKIN-IQ · INTELLIGENT SKIN CARE ·
                  </textPath>
                </text>
              </svg>
              <img
                src="/assets/c334e950b42ba58b44bab811ea44f345.png"
                alt="SKIN-IQ Logo Badge"
                style={{ position: 'absolute', left: '50%', top: '50%', width: '104px', height: '104px', margin: '-52px 0 0 -52px', objectFit: 'contain' }}
              />
            </div>
          </div>

          <div className="home-pillars-grid">
            <article className="fc">
              <div className="fc-thumb">
                <img src="https://images.pexels.com/photos/3985331/pexels-photo-3985331.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Medical-led clinical care" loading="lazy" />
              </div>
              <div className="fc-head">
                <span className="ic">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 3 4.5 6v5.5c0 4.6 3.1 8.1 7.5 9.5 4.4-1.4 7.5-4.9 7.5-9.5V6L12 3z" />
                    <path d="m8.5 12 2.5 2.5 4.5-5" />
                  </svg>
                </span>
                <span style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '.12em', color: 'var(--gold-deep)' }}>CLINICAL</span>
              </div>
              <h3 style={{ margin: '16px 0 10px', fontSize: '24px', lineHeight: 1.2, fontWeight: 600, letterSpacing: '-.02em' }}>Medical-led</h3>
              <p style={{ margin: 0, fontSize: '15px', lineHeight: 1.6, color: 'var(--muted)' }}>Every plan is designed and reviewed by qualified clinicians, never by a sales script.</p>
            </article>

            <article className="fc">
              <div className="fc-thumb">
                <img src="https://images.pexels.com/photos/3764013/pexels-photo-3764013.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Natural-looking aesthetic results" loading="lazy" />
              </div>
              <div className="fc-head">
                <span className="ic">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18" />
                  </svg>
                </span>
                <span style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '.12em', color: 'var(--gold-deep)' }}>NATURAL</span>
              </div>
              <h3 style={{ margin: '16px 0 10px', fontSize: '24px', lineHeight: 1.2, fontWeight: 600, letterSpacing: '-.02em' }}>Natural-looking</h3>
              <p style={{ margin: 0, fontSize: '15px', lineHeight: 1.6, color: 'var(--muted)' }}>Subtle, balanced results that leave you looking rested and still entirely like you.</p>
            </article>

            <article className="fc">
              <div className="fc-thumb">
                <img src="https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Personalized skin plan and care" loading="lazy" />
              </div>
              <div className="fc-head">
                <span className="ic">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="8" r="4" />
                    <path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" />
                  </svg>
                </span>
                <span style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '.12em', color: 'var(--gold-deep)' }}>PERSONAL</span>
              </div>
              <h3 style={{ margin: '16px 0 10px', fontSize: '24px', lineHeight: 1.2, fontWeight: 600, letterSpacing: '-.02em' }}>Personal from day one</h3>
              <p style={{ margin: 0, fontSize: '15px', lineHeight: 1.6, color: 'var(--muted)' }}>Clear plans, honest pricing and follow-up care that fits your skin and your life.</p>
            </article>
          </div>
        </div>
      </section>

      {/* 4. SIGNATURE SUITES (EXPANDABLE PANELS) */}
      <section id="treatments" style={{ padding: '56px 0', background: 'var(--sand)' }}>
        <div className="wrap">
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: '24px', flexWrap: 'wrap' }}>
            <div>
              <span className="eyebrow"><i></i>Treatments</span>
              <h2 style={{ fontSize: 'clamp(2rem, 3.8vw, 52px)', fontWeight: 300, letterSpacing: '-.03em', margin: '18px 0 0' }}>
                Care, tailored to your skin.
              </h2>
            </div>
            <Link href="/services" className="btn btn-ink" style={{ height: '48px', fontSize: '14px' }}>
              View all treatments
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M7 17 17 7M8 7h9v9" />
              </svg>
            </Link>
          </div>

          <CategoryHoverDeck />
        </div>
      </section>

      {/* 5. HOW WE WORK (METHOD - ANIMATED PROCESS TIMELINE) */}
      <MethodTimeline />

      {/* 6. AI FACIAL MAPPING & SKIN AI ANALYZER */}
      <section id="mapping" className="home-scanner-section">
        <div className="wrap">
          <div className="home-scanner-grid">
            <div>
              <span className="eyebrow"><i></i>Facial Mapping</span>
              <h2 style={{ fontSize: 'clamp(2rem, 3.8vw, 50px)', fontWeight: 300, letterSpacing: '-.03em', margin: '18px 0 0' }}>
                Advanced Skin AI Analyzer &amp; Clinical Diagnostics.
              </h2>
              <p style={{ margin: '24px 0 0', fontSize: '17px', lineHeight: 1.65, color: 'var(--muted)' }}>
                Powered by our medical-grade Skin AI Analyzer, our optical imaging system precisely scans and decodes deep dermal layers before any treatment. In just minutes, it evaluates 14 critical biomarkers including subsurface pigmentation, UV damage, pore congestion, skin age, and cellular hydration levels.
              </p>

              <div style={{ marginTop: '36px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ padding: '16px 20px', borderRadius: '14px', background: 'var(--sand)', border: '1px solid var(--line)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 600, fontSize: '14px', marginBottom: '6px' }}>
                    <span>Skin AI Dermal Hydration Score</span>
                    <span style={{ color: 'var(--gold-deep)' }}>94% Optimal</span>
                  </div>
                  <div className="meter" style={{ height: '6px', borderRadius: '99px', overflow: 'hidden', background: 'rgba(20,17,13,.1)' }}>
                    <div style={{ width: '84%', height: '100%', background: 'linear-gradient(90deg,#B88A3C,#D8B66A)' }} />
                  </div>
                </div>

                <div style={{ padding: '16px 20px', borderRadius: '14px', background: 'var(--sand)', border: '1px solid var(--line)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 600, fontSize: '14px', marginBottom: '6px' }}>
                    <span>AI Sub-surface Melanin &amp; Vascular Map</span>
                    <span style={{ color: 'var(--gold-deep)' }}>Clear &amp; Balanced</span>
                  </div>
                  <div className="meter" style={{ height: '6px', borderRadius: '99px', overflow: 'hidden', background: 'rgba(20,17,13,.1)' }}>
                    <div style={{ width: '92%', height: '100%', background: 'linear-gradient(90deg,#B88A3C,#D8B66A)' }} />
                  </div>
                </div>
              </div>
            </div>

            {/* Diagnostic Scanner Frame */}
            <div className="scan">
              <div className="gridbg" />
              <div className="scanline" />
              <img
                src="/assets/skinaianalyzer.jpg"
                alt="Skin AI Analyzer diagnostic mapping"
                style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.95 }}
              />
              <div className="br" style={{ top: '24px', left: '24px', borderRight: 'none', borderBottom: 'none' }} />
              <div className="br" style={{ top: '24px', right: '24px', borderLeft: 'none', borderBottom: 'none' }} />
              <div className="br" style={{ bottom: '24px', left: '24px', borderRight: 'none', borderTop: 'none' }} />
              <div className="br" style={{ bottom: '24px', right: '24px', borderLeft: 'none', borderTop: 'none' }} />
              <span className="chipf" style={{ bottom: '32px', left: '32px' }}>
                <i></i>Skin AI Analyzer Live
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 7. GOOGLE REVIEWS SLIDER */}
      <ReviewsSlider />

      {/* 8. FAQ SECTION */}
      <FaqAccordion faqs={HOME_FAQS} title="Frequently asked questions" />

      {/* 9. BIG LUXURY CTA BANNER */}
      <section id="book" style={{ padding: '32px 0 56px' }}>
        <div className="wrap">
          <div className="ctap">
            <h2 className="cta-h" style={{ margin: 0, fontSize: 'clamp(2.4rem, 5vw, 64px)', lineHeight: 1.05, fontWeight: 300, letterSpacing: '-.03em' }}>
              Ready to look and feel your absolute best?
            </h2>
            <p style={{ maxWidth: '480px', margin: '24px 0 0', fontSize: '18px', lineHeight: 1.6, color: 'rgba(20,17,13,.82)' }}>
              Complimentary 20-minute diagnostic consultation slots are open this week at Plaza 28, Acantilado Commercial, Phase 7, Bahria Town, Rawalpindi.
            </p>
            <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', marginTop: '36px' }}>
              <a
                href="https://wa.me/923364411112?text=Hi%20Skin%20IQ%20Clinic,%20I%20would%20like%20to%20book%20a%20consultation."
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ink"
              >
                Book via WhatsApp
              </a>
              <a href="tel:+923364411112" className="btn btn-ghost" style={{ color: '#14110D', borderColor: 'rgba(20,17,13,.3)' }}>
                Call +92 336 4411112
              </a>
            </div>
            <img
              src="/assets/fe806716b22fd15cb1de06b324b668de.png"
              alt=""
              className="ctamark"
              aria-hidden="true"
            />
          </div>
        </div>
      </section>
    </>
  );
}
