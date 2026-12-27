import React from 'react';
import type { Metadata } from 'next';
import ProjectList from '@/components/ProjectList';

export const metadata: Metadata = { title: 'Projects', description: 'Computer vision, robotics, LLM, machine learning and web projects by Hayat Ahmedjara, with code and live demos.' };

export default function Page() {
  return <div className="wrap page"><header className="page-head"><h1>Projects</h1><p>Open any project for details. Each one you open adds 5 XP to your log.</p></header><ProjectList /></div>;
}
