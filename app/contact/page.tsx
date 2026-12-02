import React from 'react';
import type { Metadata } from 'next';
import ContactBookingForm from '@/components/ContactBookingForm';
import {
  IconPhoneSolid,
  IconWhatsAppSolid,
  IconMapPinSolid,
  IconArrowRightSolid,
} from '@/components/SolidIcons';

export const metadata: Metadata = {
  title: 'Contact Us | SKIN-IQ Clinic Bahria Town, Rawalpindi',
  description:
    'Book a consultation, call +92 336 4411112, or chat on WhatsApp with Skin IQ Clinic at Plaza 28, Acantilado Commercial, Phase 7, Bahria Town, Rawalpindi.',
};

export default function ContactPage() {
  const whatsappUrl =
    'https://wa.me/923364411112?text=Hi%20Skin%20IQ%20Clinic%20Bahria%20Town,%20I%20would%20like%20to%20book%20a%20consultation.';

  return (
    <div className="contact-page">
      <section className="contact-direct-section">
        <div className="wrap">
          <div className="contact-split-grid">
            {/* Left Side: Three Divs in One Column (Call Now, WhatsApp Now, Address) */}
            <div className="contact-left-stack">
              {/* Div 1: Call Now */}
              <div className="contact-hero-card">
                <div className="contact-card-top">
                  <div className="contact-card-icon-box">
                    <IconPhoneSolid size={22} />
                  </div>
                  <div className="contact-card-body">
                    <span className="contact-card-label">Direct Reception</span>
                    <h2>Call Now</h2>
                    <p>+92 336 4411112</p>
                    <span className="contact-card-meta">Mon – Sat: 11:00 AM – 9:00 PM</span>
                  </div>
                </div>
                <a href="tel:+923364411112" className="btn-solid-gold contact-card-btn">
                  <IconPhoneSolid size={15} />
                  <span>Call +92 336 4411112</span>
                </a>
              </div>

              {/* Div 2: WhatsApp Now */}
              <div className="contact-hero-card">
                <div className="contact-card-top">
                  <div className="contact-card-icon-box contact-icon-whatsapp">
                    <IconWhatsAppSolid size={24} />
                  </div>
                  <div className="contact-card-body">
                    <span className="contact-card-label">Instant Concierge</span>
                    <h2>WhatsApp Now</h2>
                    <p>Quick slots &amp; guidance</p>
                    <span className="contact-card-meta">Fast response from our care team</span>
                  </div>
                </div>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-solid-whatsapp contact-card-btn"
                >
                  <IconWhatsAppSolid size={17} />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>

              {/* Div 3: Address */}
              <div className="contact-hero-card">
                <div className="contact-card-top">
                  <div className="contact-card-icon-box">
                    <IconMapPinSolid size={22} />
                  </div>
                  <div className="contact-card-body">
                    <span className="contact-card-label">Clinic Location</span>
                    <h2>Our Address</h2>
                    <p>Plaza 28, Acantilado Commercial, Phase 7, Bahria Town, Rawalpindi</p>
                    <span className="contact-card-meta">Dedicated patient parking &amp; privacy</span>
                  </div>
                </div>
                <a
                  href="https://maps.app.goo.gl/smV5zKYP4moxstqXA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-solid-ink contact-card-btn contact-btn-outline-gold"
                >
                  <IconMapPinSolid size={15} />
                  <span>Open in Google Maps</span>
                  <IconArrowRightSolid size={14} />
                </a>
              </div>
            </div>

            {/* Right Side: Direct Booking Form */}
            <div className="contact-form-col">
              <ContactBookingForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
