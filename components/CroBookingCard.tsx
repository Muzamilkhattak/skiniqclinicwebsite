'use client';

import React, { useState } from 'react';
import {
  IconWhatsAppSolid,
  IconCheckCircleSolid,
  IconArrowRightSolid,
} from '@/components/SolidIcons';

interface CroBookingCardProps {
  serviceTitle: string;
}

export default function CroBookingCard({ serviceTitle }: CroBookingCardProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [slot, setSlot] = useState('afternoon');
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || fullName.trim().length < 2) {
      setErrorMsg('Please enter your full name');
      return;
    }
    const cleanPhone = phone.replace(/\D/g, '');
    if (!cleanPhone || cleanPhone.length < 10) {
      setErrorMsg('Please enter a valid WhatsApp or mobile number');
      return;
    }

    setErrorMsg('');
    setIsSubmitting(true);

    try {
      await fetch('https://formsubmit.co/ajax/skiniqaesthetics66@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          Name: fullName,
          Phone: phone,
          Treatment: serviceTitle,
          Preferred_Time: slot,
          _subject: `New Service Booking: ${serviceTitle} - ${fullName}`,
          _template: 'table',
          _captcha: 'false',
        }),
      });
    } catch (err) {
      console.error('Form submission notice:', err);
    } finally {
      setIsSubmitting(false);
      setSubmitted(true);
    }
  };

  const whatsappDirectUrl = `https://wa.me/923364411112?text=${encodeURIComponent(
    `Hi Skin IQ Clinic Bahria Town,\n\nI want to book a consultation for:\n*Treatment:* ${serviceTitle}\n*Name:* ${fullName || 'Patient'}\n*Phone:* ${phone || 'WhatsApp'}\n*Preferred Time:* ${slot}\nPlease share available slots.`
  )}`;

  return (
    <div className="cro-card" id="book-consultation">
      <div className="cro-card-header">
        <h3 className="cro-card-title">Book Your Consultation</h3>
        <p className="cro-card-subtitle">
          Bahria Town Phase 7 · Confirm via WhatsApp
        </p>
      </div>

      {!submitted ? (
        <form onSubmit={handleSubmit} className="cro-form">
          {errorMsg && (
            <div className="cro-error-alert" role="alert">
              {errorMsg}
            </div>
          )}

          <div className="cro-form-group">
            <label htmlFor="cro-name">Full Name *</label>
            <input
              id="cro-name"
              type="text"
              placeholder="e.g. Ayesha Malik"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />
          </div>

          <div className="cro-form-row">
            <div className="cro-form-group">
              <label htmlFor="cro-phone">WhatsApp Number *</label>
              <input
                id="cro-phone"
                type="tel"
                placeholder="+92 336 4411112"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>

            <div className="cro-form-group">
              <label htmlFor="cro-slot">Preferred Time</label>
              <select id="cro-slot" value={slot} onChange={(e) => setSlot(e.target.value)}>
                <option value="morning">Morning (11 AM – 2 PM)</option>
                <option value="afternoon">Afternoon (2 PM – 5 PM)</option>
                <option value="evening">Evening (5 PM – 9 PM)</option>
              </select>
            </div>
          </div>

          <button type="submit" className="btn-solid-gold cro-submit-btn" disabled={isSubmitting}>
            <span>{isSubmitting ? 'Submitting Request...' : 'Confirm Appointment'}</span>
            <IconArrowRightSolid size={16} />
          </button>

          <a
            href={whatsappDirectUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-solid-whatsapp cro-wa-btn"
          >
            <IconWhatsAppSolid size={18} />
            <span>Book Directly on WhatsApp</span>
          </a>
        </form>
      ) : (
        <div className="cro-success-box">
          <div className="cro-success-icon">
            <IconCheckCircleSolid size={36} />
          </div>
          <h4>Consultation Request Logged</h4>
          <p>
            Thank you, <strong>{fullName}</strong>. Our clinic concierge will confirm your slot on WhatsApp at <strong>{phone}</strong>.
          </p>
          <a
            href={whatsappDirectUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-solid-whatsapp cro-wa-btn"
            style={{ marginTop: '18px' }}
          >
            <IconWhatsAppSolid size={18} />
            <span>Open WhatsApp Chat</span>
            <IconArrowRightSolid size={15} />
          </a>
          <button
            type="button"
            className="cro-reset-btn"
            onClick={() => {
              setSubmitted(false);
              setFullName('');
              setPhone('');
            }}
          >
            Submit another inquiry
          </button>
        </div>
      )}
    </div>
  );
}
