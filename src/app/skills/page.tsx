import React from 'react';
import type { Metadata } from 'next';
import SkillTrails from '@/components/SkillTrails';

export const metadata: Metadata = { title: 'Skills', description: 'The tools Hayat Ahmedjara works with, each linked to the projects that use it.' };

export default function Page() {
  return <div className="wrap page"><header className="page-head"><h1>Skills</h1><p>No percentages here. Pick a skill and see what I built with it.</p></header><SkillTrails /></div>;
}
