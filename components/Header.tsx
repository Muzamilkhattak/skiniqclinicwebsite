'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const isActive = (path: string) => {
    if (path === '/') return pathname === '/';
    if (path === '/services') return pathname.startsWith('/services');
    if (path === '/gallery') return pathname === '/gallery' || pathname.startsWith('/clinic');
    return pathname === path;
  };

  return (
    <header className="site-header">
      <div className="wrap header-wrap">
        <Link href="/" className="brand-link" onClick={() => setMobileMenuOpen(false)}>
          <img
            src="/assets/c334e950b42ba58b44bab811ea44f345.png"
            alt="SKIN-IQ Logo"
            width={46}
            height={46}
            className="brand-logo"
          />
          <span className="gold-text brand-name">SKIN-IQ</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="nav desktop-nav">
          <Link href="/" className={isActive('/') ? 'active' : ''}>
            Home
          </Link>
          <Link href="/about" className={isActive('/about') ? 'active' : ''}>
            About us
          </Link>
          <Link href="/services" className={isActive('/services') ? 'active' : ''}>
            Services
          </Link>
          <Link href="/gallery" className={isActive('/gallery') ? 'active' : ''}>
            Clinic Gallery
          </Link>
          <Link href="/contact" className={isActive('/contact') ? 'active' : ''}>
            Contact
          </Link>
        </nav>

        <div className="header-actions">
          <Link href="/contact" className="btn btn-gold header-cta">
            Book a consultation
          </Link>

          {/* Mobile circular toggle button */}
          <button
            className={`mobile-toggle-btn ${mobileMenuOpen ? 'is-open' : ''}`}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span className="toggle-box" aria-hidden="true">
              <span className="toggle-line toggle-line-top" />
              <span className="toggle-mid-cluster">
                <span className="toggle-line toggle-line-mid" />
                <span className="toggle-diamond" />
              </span>
              <span className="toggle-line toggle-line-bot" />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Menu Fullscreen Drawer */}
      {mobileMenuOpen && (
        <div className="mobile-menu-drawer" role="dialog" aria-modal="true">
          {/* Top Header inside fullscreen menu with Brand Logo & Close (X) Cross Button */}
          <div className="mobile-drawer-header">
            <Link href="/" className="brand-link" onClick={() => setMobileMenuOpen(false)}>
              <img
                src="/assets/c334e950b42ba58b44bab811ea44f345.png"
                alt="SKIN-IQ Logo"
                width={40}
                height={40}
                className="brand-logo"
              />
              <span className="gold-text brand-name" style={{ fontSize: '22px' }}>SKIN-IQ</span>
            </Link>

            <button
              className="mobile-close-btn"
              aria-label="Close navigation menu"
              onClick={() => setMobileMenuOpen(false)}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>

          <div className="mobile-nav-top">
            <nav className="mobile-nav-list">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className={`mobile-nav-link ${isActive('/') ? 'active' : ''}`}
                style={{ '--item-idx': 0 } as React.CSSProperties}
              >
                {isActive('/') && <span className="mobile-bullet">• </span>}
                Home
              </Link>

              <Link
                href="/about"
                onClick={() => setMobileMenuOpen(false)}
                className={`mobile-nav-link ${isActive('/about') ? 'active' : ''}`}
                style={{ '--item-idx': 1 } as React.CSSProperties}
              >
                {isActive('/about') && <span className="mobile-bullet">• </span>}
                About Us
              </Link>

              <div className="mobile-nav-divider" />

              <Link
                href="/services"
                onClick={() => setMobileMenuOpen(false)}
                className={`mobile-nav-link ${isActive('/services') ? 'active' : ''}`}
                style={{ '--item-idx': 2 } as React.CSSProperties}
              >
                {isActive('/services') && <span className="mobile-bullet">• </span>}
                All Services
              </Link>

              <div className="mobile-nav-divider" />

              <Link
                href="/gallery"
                onClick={() => setMobileMenuOpen(false)}
                className={`mobile-nav-link ${isActive('/gallery') ? 'active' : ''}`}
                style={{ '--item-idx': 3 } as React.CSSProperties}
              >
                {isActive('/gallery') && <span className="mobile-bullet">• </span>}
                Clinic Gallery
              </Link>

              <div className="mobile-nav-divider" />

              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className={`mobile-nav-link ${isActive('/contact') ? 'active' : ''}`}
                style={{ '--item-idx': 4 } as React.CSSProperties}
              >
                {isActive('/contact') && <span className="mobile-bullet">• </span>}
                Contact &amp; Location
              </Link>
            </nav>
          </div>

          <div className="mobile-nav-bottom">
            {/* Consultation CTA Button */}
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="mobile-menu-cta-btn"
            >
              <span>Book a Consultation</span>
              <span className="mobile-cta-arrow">↗</span>
            </Link>

            {/* Quick Contacts Bar: Phone on Left, WhatsApp on Right */}
            <div className="mobile-menu-contact-row">
              <a href="tel:+923364411112" className="mobile-menu-phone">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path fillRule="evenodd" d="M1.5 4.5a3 3 0 0 1 3-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 0 1-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 0 0 6.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 0 1 1.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 0 1-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5Z" clipRule="evenodd" />
                </svg>
                <span>+92 336 4411112</span>
              </a>

              <a
                href="https://wa.me/923364411112?text=Hi%20Skin%20IQ%20Clinic,%20I%20would%20like%20to%20book%20a%20consultation."
                target="_blank"
                rel="noopener noreferrer"
                className="mobile-menu-whatsapp-pill"
              >
                <span className="mobile-menu-wa-dot" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
