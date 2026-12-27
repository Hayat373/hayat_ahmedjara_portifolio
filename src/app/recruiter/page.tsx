import React from 'react';
import type { Metadata } from 'next';
import { ProjectLinks } from '@/components/ProjectList';
import { Awards, Timeline } from '@/components/Timeline';
import { project, site } from '@/data/content';

export const metadata: Metadata = { title: 'Recruiter view', description: 'A one-page summary of Hayat Ahmedjara: AI engineer, computer vision, LLMs and full-stack development.' };

const top = ['swarmcda', 'rescue-drone', 'smart-traffic', 'ethiopian-assistant', 'nuliang', 'futurenest'].map(project);
const skills = [
  ['AI and ML', 'Python, PyTorch, TensorFlow, CNNs, LSTMs, statistical evaluation'],
  ['Vision and robotics', 'YOLO11, OpenCV, Depth-Anything V2, ByteTrack, MediaPipe, ROS 2, PX4, Gazebo'],
  ['LLMs', 'RAG, LoRA fine-tuning, multi-agent systems, Hugging Face, FAISS, Gradio'],
  ['Backend', 'FastAPI, NestJS, Laravel, Flask, PostgreSQL, MySQL, Docker'],
  ['Frontend', 'React, Next.js, TypeScript, Three.js, Tailwind CSS'],
];

export default function Page() {
  return (
    <div className="wrap page brief">
      <header className="page-head">
        <h1>Hayat Ahmedjara</h1>
        <p>AI engineer and final-year software engineering student at Addis Ababa University. Looking for an AI engineering internship. Graduating June 2027.</p>
        <div className="row"><a className="btn btn-main" href={site.cv} download>Download CV</a><a className="btn" href={`mailto:${site.email}`}>{site.email}</a><a className="btn" href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn</a><a className="btn" href={site.github} target="_blank" rel="noreferrer">GitHub</a></div>
      </header>
      <section><h2>Selected work</h2><ul className="brief-work">{top.map((p) => <li key={p.id}><div><h3>{p.title}</h3><p>{p.line}</p></div><ProjectLinks p={p} /></li>)}</ul></section>
      <section><h2>Experience and education</h2><Timeline level={3} /></section>
      <section><h2>Skills</h2><dl className="brief-skills">{skills.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></section>
      <section><h2>Awards and certificates</h2><Awards /></section>
    </div>
  );
}
