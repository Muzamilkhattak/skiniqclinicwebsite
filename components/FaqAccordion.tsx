'use client';

import React, { useState } from 'react';

interface FaqAccordionProps {
  faqs: [string, string][];
  title?: string;
  waLink?: boolean;
}

export default function FaqAccordion({
  faqs,
  title = 'Questions we hear most',
  waLink = true,
}: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="sd-faq" id="faq">
      <div className="wrap">
        <div className="sd-faq-grid">
          <div>
            <h2>{title}</h2>
            {waLink && (
              <p className="wa-link">
                Can&apos;t find yours?{' '}
                <a
                  href="https://wa.me/923364411112?text=Hi%20Skin%20IQ%20Clinic"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Ask us on WhatsApp.
                </a>
              </p>
            )}
          </div>
          <div>
            {faqs.map(([q, a], idx) => {
              const isOpen = openIndex === idx;
              return (
                <details key={idx} open={isOpen} onClick={(e) => { e.preventDefault(); toggle(idx); }}>
                  <summary>
                    {q}
                    <span className="plus" aria-hidden="true">+</span>
                  </summary>
                  {isOpen && <p>{a}</p>}
                </details>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
