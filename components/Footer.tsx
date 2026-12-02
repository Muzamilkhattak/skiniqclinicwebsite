import React from 'react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="fcols">
          <div className="footer-brand-col">
            <img
              src="/assets/fe806716b22fd15cb1de06b324b668de.png"
              alt="SKIN-IQ"
              width={190}
              height={40}
              className="footer-brand-logo"
              style={{ display: 'block', width: '190px', height: 'auto' }}
            />
            <p className="footer-lead">
              Intelligent skin care and aesthetics. Look closely, treat only what your skin needs.
            </p>
          </div>
          <div className="footer-nav-col">
            <div className="footer-col-title">TREATMENTS</div>
            <ul className="flinks">
              <li><Link href="/services/hydrafacial">HydraFacial &amp; Skin Care</Link></li>
              <li><Link href="/services/botox">Botox, Fillers &amp; Peels</Link></li>
              <li><Link href="/services/laser-hair-removal">Full Body Laser</Link></li>
              <li><Link href="/services/fue-hair-transplant">FUE &amp; Hair Restoration</Link></li>
              <li><Link href="/services/cosmetic-dentistry">Dental &amp; Smile Care</Link></li>
              <li><Link href="/services/physiotherapy">Physiotherapy &amp; Rehab</Link></li>
            </ul>
          </div>
          <div className="footer-nav-col">
            <div className="footer-col-title">CLINIC</div>
            <ul className="flinks">
              <li><Link href="/about">About us</Link></li>
              <li><Link href="/services">All Services</Link></li>
              <li><Link href="/gallery">Clinic Gallery</Link></li>
              <li><Link href="/#method">How it works</Link></li>
              <li><Link href="/#testimonials">Patient reviews</Link></li>
              <li><Link href="/#faq">FAQ</Link></li>
            </ul>
          </div>
          <div className="footer-nav-col">
            <div className="footer-col-title">CONTACT</div>
            <ul className="flinks">
              <li>
                <a
                  href="https://maps.app.goo.gl/smV5zKYP4moxstqXA"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: 'inherit', textDecoration: 'none' }}
                >
                  Plaza 28, Acantilado Commercial, Phase 7, Bahria Town, Rawalpindi
                </a>
              </li>
              <li>
                <a
                  href="tel:+923364411112"
                  style={{ color: 'inherit', textDecoration: 'none' }}
                >
                  +92 336 4411112
                </a>
              </li>
              <li>
                <a
                  href="mailto:skiniqaesthetics66@gmail.com"
                  style={{ color: 'inherit', textDecoration: 'none' }}
                >
                  skiniqaesthetics66@gmail.com
                </a>
              </li>
              <li>Mon – Sat: 11:00am – 9:00pm</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 SKIN-IQ. All rights reserved.</span>
          <span>Privacy · Terms</span>
        </div>
      </div>
      <div className="wrap" style={{ marginTop: 'auto', paddingTop: '48px' }}>
        <div className="wm" aria-hidden="true">
          SKIN-IQ
        </div>
      </div>
    </footer>
  );
}
