import React from 'react';
import type { Metadata } from 'next';
import ContactForm from '@/components/ContactForm';
import { site } from '@/data/content';

export const metadata: Metadata = { title: 'Contact', description: 'Get in touch with Hayat Ahmedjara about internships, research or projects.' };

export default function Page() {
  return (
    <div className="wrap page contact">
      <header className="page-head"><h1>Contact</h1><p>Tell me about the role, the research or the problem you want solved.</p>
        <dl className="facts">
          <div><dt>Email</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd></div>
          <div><dt>Phone</dt><dd><a href={`tel:${site.phone.replace(/ /g, '')}`}>{site.phone}</a></dd></div>
          <div><dt>LinkedIn</dt><dd><a href={site.linkedin} target="_blank" rel="noreferrer">hayat-ahmedjara</a></dd></div>
          <div><dt>GitHub</dt><dd><a href={site.github} target="_blank" rel="noreferrer">Hayat373</a></dd></div>
        </dl>
      </header>
      <ContactForm />
    </div>
  );
}
