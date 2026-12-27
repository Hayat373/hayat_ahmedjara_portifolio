import React from 'react';
import Link from 'next/link';
import { site } from '@/data/content';

export default function Footer() {
  return (
    <footer className="foot">
      <p>Hayat Ahmedjara, Addis Ababa</p>
      <nav aria-label="Footer">
        <a href={site.github} target="_blank" rel="noreferrer">GitHub</a>
        <a href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        <a href={`mailto:${site.email}`}>Email</a>
        <a href={site.cv} download>Download CV</a>
        <Link href="/recruiter">Recruiter view</Link>
      </nav>
    </footer>
  );
}
