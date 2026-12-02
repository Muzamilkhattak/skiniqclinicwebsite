import type { Metadata } from 'next';
import { Manrope } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import CookieBanner from '@/components/CookieBanner';

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['200', '300', '400', '500', '600', '700'],
  variable: '--font-manrope',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'SKIN-IQ Clinic | Aesthetic, Dermatology, Dental & Wellness | Bahria Town, Rawalpindi',
  description:
    'Skin IQ Clinic is an advanced aesthetic, dermatology, dental and wellness clinic in Bahria Town, Rawalpindi. Offering HydraFacial, Botox, Laser Hair Removal, Hair PRP, and Dental Implants.',
  icons: {
    icon: '/assets/c334e950b42ba58b44bab811ea44f345.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={manrope.variable}>
      <body style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Header />
        <main style={{ flex: 1, paddingTop: 'var(--header-height, 104px)' }}>{children}</main>
        <Footer />
        <FloatingWhatsApp />
        <CookieBanner />
      </body>
    </html>
  );
}
