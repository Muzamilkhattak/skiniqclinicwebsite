'use client';

import React, { useState } from 'react';
import {
  IconCheckCircleSolid,
  IconArrowRightSolid,
  IconCalendarSolid,
  IconWhatsAppSolid,
} from '@/components/SolidIcons';

const SERVICES_LIST = [
  'HydraFacial & Deep Cleansing',
  'Botox & Dermal Fillers',
  'Skin Rejuvenation & Chemical Peels',
  'Acne & Acne Scar Care',
  'Facial PRP Therapy',
  'Laser Hair Removal',
  'FUE Hair Transplant',
  'Hair PRP & Restoration',
  'Hair Fall Consultation',
  'Dental Implants & Braces',
  'Cosmetic Dentistry & Smile Makeover',
  'Physiotherapy & Rehabilitation',
  'General Skin AI Consultation',
];

export default function ContactBookingForm() {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(SERVICES_LIST[0]);
  const [slot, setSlot] = useState('afternoon');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || fullName.trim().length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    const cleanPhone = phone.replace(/\D/g, '');
    if (!cleanPhone || cleanPhone.length < 10) {
      setErrorMsg('Please enter a valid mobile or WhatsApp number.');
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
          Service: service,
          Preferred_Time: slot,
          Notes: notes || 'None',
          _subject: `New Booking Request: ${service} - ${fullName}`,
          _template: 'table',
          _captcha: 'false',
        }),
      });
    } catch (err) {
      // Continue even if network error so patient experience is smooth
      console.error('Form submission notice:', err);
    } finally {
      setIsSubmitting(false);
      setSubmitted(true);
    }
  };

  const whatsappConfirmUrl = `https://wa.me/923364411112?text=${encodeURIComponent(
    `Hi Skin IQ Clinic Bahria Town,\n\nI would like to book an appointment:\n*Service:* ${service}\n*Name:* ${fullName || 'Patient'}\n*Phone:* ${phone}\n*Preferred Time:* ${slot}${notes ? `\n*Notes:* ${notes}` : ''}`
  )}`;

  return (
    <div className="contact-form-card" id="booking-form">
      <div className="contact-form-header">
        <div className="contact-form-eyebrow">
          <IconCalendarSolid size={15} />
          <span>Instant Appointment Request</span>
        </div>
        <h3>Book Your Consultation</h3>
        <p>Plaza 28, Acantilado Commercial, Phase 7, Bahria Town, Rawalpindi</p>
      </div>

      {!submitted ? (
        <form onSubmit={handleSubmit} className="contact-solid-form" noValidate>
          {errorMsg && (
            <div className="cro-error-alert" role="alert">
              {errorMsg}
            </div>
          )}

          <div className="cro-form-group">
            <label htmlFor="contact-name">Full Name *</label>
            <input
              id="contact-name"
              type="text"
              placeholder="e.g. Ayesha Malik"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />
          </div>

          <div className="cro-form-row">
            <div className="cro-form-group">
              <label htmlFor="contact-phone">Phone / WhatsApp *</label>
              <input
                id="contact-phone"
                type="tel"
                placeholder="+92 336 4411112"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>

            <div className="cro-form-group">
              <label htmlFor="contact-slot">Preferred Time</label>
              <select
                id="contact-slot"
                value={slot}
                onChange={(e) => setSlot(e.target.value)}
              >
                <option value="morning">Morning (11 AM – 2 PM)</option>
                <option value="afternoon">Afternoon (2 PM – 5 PM)</option>
                <option value="evening">Evening (5 PM – 9 PM)</option>
              </select>
            </div>
          </div>

          <div className="cro-form-group">
            <label htmlFor="contact-service">Treatment / Department</label>
            <select
              id="contact-service"
              value={service}
              onChange={(e) => setService(e.target.value)}
            >
              {SERVICES_LIST.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className="cro-form-group">
            <label htmlFor="contact-notes">Message / Skin Goal (Optional)</label>
            <textarea
              id="contact-notes"
              rows={3}
              placeholder="Share any questions or preferred dates..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>

          <button type="submit" className="btn-solid-gold contact-submit-btn" disabled={isSubmitting}>
            <span>{isSubmitting ? 'Submitting Request...' : 'Confirm Booking Request'}</span>
            <IconArrowRightSolid size={16} />
          </button>
        </form>
      ) : (
        <div className="cro-success-box">
          <div className="cro-success-icon">
            <IconCheckCircleSolid size={40} />
          </div>
          <h4>Booking Request Received</h4>
          <p>
            Thank you, <strong>{fullName}</strong>. Our clinic coordinator in Bahria Town Phase 7 will contact you at <strong>{phone}</strong> shortly to confirm your slot for <strong>{service}</strong>.
          </p>
          <a
            href={whatsappConfirmUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-solid-whatsapp"
            style={{ width: '100%', justifyContent: 'center', marginTop: '14px' }}
          >
            <IconWhatsAppSolid size={18} />
            <span>Confirm Instantly on WhatsApp</span>
          </a>
          <button
            type="button"
            className="cro-reset-btn"
            onClick={() => {
              setSubmitted(false);
              setNotes('');
            }}
          >
            Book Another Appointment
          </button>
        </div>
      )}
    </div>
  );
}
