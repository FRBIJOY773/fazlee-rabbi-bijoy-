import { Suspense } from 'react';
import Navbar from '@/components/Navbar';
import ContactSection from '@/components/sections/ContactSection';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Contact — Bijoy.dev',
  description: 'Get in touch with Bijoy for web development services.',
};

export default function ContactPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="pt-20">
        <Suspense fallback={<div className="py-24 text-center text-[var(--text-secondary)]">Loading...</div>}>
          <ContactSection />
        </Suspense>
      </div>
      <Footer />
    </main>
  );
}
