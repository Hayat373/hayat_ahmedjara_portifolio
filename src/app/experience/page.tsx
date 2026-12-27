import React from 'react';
import type { Metadata } from 'next';
import { Awards, Timeline } from '@/components/Timeline';

export const metadata: Metadata = { title: 'Experience', description: 'Internships, education, awards and certificates of Hayat Ahmedjara.' };

export default function Page() {
  return <div className="wrap page"><header className="page-head"><h1>Experience</h1><p>Two AI internships, from biological networks to space weather.</p></header><Timeline /><h2 className="sub">Awards and certificates</h2><Awards /></div>;
}
