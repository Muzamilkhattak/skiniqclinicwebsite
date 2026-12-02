'use client';

import React, { useState, useEffect } from 'react';

export default function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    // Check if user has already made a cookie choice
    try {
      const consent = localStorage.getItem('skiniq_cookie_consent');
      if (!consent) {
        // Subtle delay so it glides in elegantly after page load
        const timer = setTimeout(() => {
          setIsVisible(true);
        }, 800);
        return () => clearTimeout(timer);
      }
    } catch {
      // localStorage may fail in private mode; fallback to hidden
      setIsVisible(false);
    }
  }, []);

  const handleConsent = (choice: 'all' | 'essential') => {
    setIsClosing(true);
    try {
      localStorage.setItem('skiniq_cookie_consent', choice);
    } catch {
      // ignore
    }
    setTimeout(() => {
      setIsVisible(false);
    }, 350);
  };

  if (!isVisible) return null;

  return (
    <aside
      className={`cookie-consent-bar ${isClosing ? 'is-closing' : ''}`}
      role="region"
      aria-label="Cookie consent banner"
    >
      <div className="cookie-consent-inner">
        <div className="cookie-icon-wrap" aria-hidden="true">
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5" />
            <path d="M8.5 8.5v.01" />
            <path d="M7 13.5v.01" />
            <path d="M12 16.5v.01" />
            <path d="M16 13.5v.01" />
          </svg>
        </div>

        <div className="cookie-content">
          <div className="cookie-title">Cookie &amp; Privacy Preferences</div>
          <p className="cookie-desc">
            SKIN-IQ uses essential and analytical cookies to guarantee seamless appointment booking and clinical care.
          </p>
        </div>

        <div className="cookie-actions">
          <button
            type="button"
            className="cookie-btn cookie-btn-accept"
            onClick={() => handleConsent('all')}
          >
            Accept All
          </button>
          <button
            type="button"
            className="cookie-btn cookie-btn-essential"
            onClick={() => handleConsent('essential')}
          >
            Essential Only
          </button>
        </div>
      </div>
    </aside>
  );
}
