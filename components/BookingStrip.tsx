'use client';

import React, { useState } from 'react';

export default function BookingStrip() {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [time, setTime] = useState('afternoon');
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [nameError, setNameError] = useState(false);
  const [phoneError, setPhoneError] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    let valid = true;

    if (fullName.trim().length < 2) {
      setNameError(true);
      valid = false;
    } else {
      setNameError(false);
    }

    const cleanPhone = phone.replace(/\D/g, '');
    if (cleanPhone.length < 10) {
      setPhoneError(true);
      valid = false;
    } else {
      setPhoneError(false);
    }

    if (valid) {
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
            Preferred_Time: time,
            _subject: `New Slot Inquiry - ${fullName}`,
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
    }
  };

  return (
    <div className="wrap">
      <div className="sd-booking">
        {!submitted ? (
          <form onSubmit={handleSubmit}>
            <div className="sd-booking-grid">
              <div>
                <label htmlFor="booking-name">Full name</label>
                <input
                  id="booking-name"
                  type="text"
                  name="fullname"
                  placeholder="Your name"
                  autoComplete="name"
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    if (nameError) setNameError(false);
                  }}
                  className={nameError ? 'error' : ''}
                />
              </div>
              <div>
                <label htmlFor="booking-phone">Phone or WhatsApp</label>
                <input
                  id="booking-phone"
                  type="tel"
                  name="phone"
                  placeholder="+92 336 4411112"
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (phoneError) setPhoneError(false);
                  }}
                  className={phoneError ? 'error' : ''}
                />
              </div>
              <div>
                <label htmlFor="booking-time">Preferred time</label>
                <select
                  id="booking-time"
                  name="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                >
                  <option value="morning">Morning</option>
                  <option value="afternoon">Afternoon</option>
                  <option value="evening">Evening</option>
                </select>
              </div>
              <button type="submit" className="btn btn-gold sd-book-btn" disabled={isSubmitting}>
                {isSubmitting ? 'Checking...' : 'Check slots'}
              </button>
            </div>
            <p className="note">
              Free 20-minute visit. We reply within 30 minutes in clinic hours.{' '}
              <a href="#" style={{ color: 'var(--accent)' }}>Privacy policy</a>
            </p>
          </form>
        ) : (
          <div className="success-msg">
            Request received. We will call you shortly to confirm your slot.
          </div>
        )}
      </div>
    </div>
  );
}
