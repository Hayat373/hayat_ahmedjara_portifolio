import React from 'react';
import Link from 'next/link';
import Flight from '@/components/games/Flight';
import SkillPit from '@/components/games/SkillPit';
import SwarmLab from '@/components/games/SwarmLab';
import DetectorGame from '@/components/games/DetectorGame';
import { ProjectLinks } from '@/components/ProjectList';
import { project, projects, site } from '@/data/content';

const featured = ['rescue-drone', 'swarmcda', 'nuliang', 'smart-traffic', 'dst'].map(project);

export default function HomePage() {
  return (
    <>
      <Flight />

      <section className="wrap work" id="work">
        <h2>Selected work</h2>
        <ol className="index">
          {featured.map((p) => (
            <li key={p.id}>
              <h3><Link href={`/projects#${p.id}`}>{p.title}</Link></h3>
              <div><p>{p.line}{p.status && <em> {p.status}.</em>}</p><ProjectLinks p={p} /></div>
            </li>
          ))}
        </ol>
        <Link className="btn btn-main" href="/projects">See all {projects.length} projects</Link>
      </section>

      <SkillPit />

      <section id="swarm" className="wrap lab">
        <div className="lab-text">
          <h2>My research keeps AI working when the world changes</h2>
          <p>A classifier trained on clear photos struggles in fog, blur or noise. SwarmCDA uses a particle swarm to keep retuning it while the images change, with no labels to learn from.</p>
          <p>Across 30 runs, it had the lowest error on CIFAR-100-C under a matched compute budget: <b>32.77%</b>, against 33.40% for the strongest baseline. It came second on CIFAR-10-C.</p>
          <p>I wrote the paper with Blen Nigussie, Eleni Abebe, Feven Muluken and Sinsine Wono at Addis Ababa University.</p>
          <div className="row"><a className="btn" href="https://doi.org/10.5281/zenodo.25462014" target="_blank" rel="noreferrer">Read the paper</a><a className="btn btn-quiet" href={project('swarmcda').code} target="_blank" rel="noreferrer">See the code</a></div>
        </div>
        <div>
          <SwarmLab />
          <p className="quiet">A small working swarm. Move its target three times and watch it recover.</p>
        </div>
      </section>

      <section id="detector" className="band">
        <div className="wrap">
          <div className="split-head">
            <h2>Can you see like a detector?</h2>
            <p>My vision projects use YOLO11 to box people, cars and falls in real footage. Here you do its job, scored the way detectors are: by how well your box overlaps the true one.</p>
          </div>
          <DetectorGame />
        </div>
      </section>

      <section className="call">
        <div className="wrap">
          <h2>Looking for an AI engineering intern?</h2>
          <p>I graduate in June 2027 and I am open to internships now.</p>
          <div className="row"><Link className="btn btn-ink" href="/contact">Contact me</Link><a className="btn btn-line" href={site.cv} download>Download my CV</a></div>
        </div>
      </section>
    </>
  );
}
