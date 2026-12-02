'use client';

import React from 'react';
import { IconWhatsAppSolid, IconPhoneSolid } from '@/components/SolidIcons';

export default function FloatingWhatsApp() {
  const whatsappUrl =
    'https://wa.me/923364411112?text=' +
    encodeURIComponent('Hi Skin IQ Clinic Bahria Town, I would like to book a consultation.');

  return (
    <aside className="floating-widgets-stack" aria-label="Quick call and WhatsApp contact">
      {/* Call Now Floating Button (Above WhatsApp) */}
      <a
        href="tel:+923364411112"
        className="floating-call-btn"
        aria-label="Call Skin IQ Clinic now (+92 336 4411112)"
      >
        <span className="floating-call-pulse" aria-hidden="true" />
        <span className="floating-whatsapp-icon" aria-hidden="true">
          <IconPhoneSolid size={24} />
        </span>
        <span className="floating-whatsapp-tooltip" aria-hidden="true">
          Call +92 336 4411112
        </span>
      </a>

      {/* WhatsApp Floating Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="floating-whatsapp-btn"
        aria-label="Chat with Skin IQ Clinic on WhatsApp (+92 336 4411112)"
      >
        <span className="floating-whatsapp-pulse" aria-hidden="true" />
        <span className="floating-whatsapp-icon" aria-hidden="true">
          <IconWhatsAppSolid size={32} />
        </span>
        <span className="floating-whatsapp-tooltip" aria-hidden="true">
          Chat on WhatsApp
        </span>
      </a>
    </aside>
  );
}
