import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ContactHero from '@/app/contact/components/ContactHero';
import ContactCards from '@/app/contact/components/ContactCards';
import ContactForm from '@/app/contact/components/ContactForm';

export default function ContactPage() {
  return (
    <main className="min-h-screen" style={{ background: 'var(--background)' }}>
      <Header />
      <ContactHero />
      <ContactCards />
      <ContactForm />
      <Footer />
    </main>
  );
}