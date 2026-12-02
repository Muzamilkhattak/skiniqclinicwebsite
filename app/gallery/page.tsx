import React from 'react';
import type { Metadata } from 'next';
import GalleryClient from '@/components/GalleryClient';

export const metadata: Metadata = {
  title: 'Clinic Gallery | Architectural Elegance & Sterile Suites | SKIN-IQ Rawalpindi',
  description:
    'Explore the architectural tour and clinical suites of SKIN-IQ Clinic in Bahria Town, Rawalpindi. View our grand reception, VIP waiting lounges, and medical-grade laser and aesthetic treatment rooms.',
  openGraph: {
    title: 'Clinic Gallery | SKIN-IQ Aesthetic, Dermatology & Dental Clinic',
    description:
      'Step inside SKIN-IQ Clinic in Bahria Town, Rawalpindi. Discover our hospital-grade sterilization suites, VIP lounges, and cutting-edge aesthetic workstations.',
    images: ['/assets/clinic/skiniqentrance.webp'],
  },
};

export default function GalleryPage() {
  return (
    <main style={{ minHeight: '100vh', background: 'var(--bg)' }}>
      <GalleryClient />
    </main>
  );
}
