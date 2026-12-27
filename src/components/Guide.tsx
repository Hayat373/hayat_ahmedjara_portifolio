'use client';

import React, { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { X } from 'lucide-react';
import { missions, useProgress } from '@/lib/progress';

const RobotCanvas = dynamic(() => import('@/components/RobotCanvas'), { ssr: false });

export default function Guide() {
  const path = usePathname();
  const { log, notice, ready } = useProgress();
  const [load, setLoad] = useState(false);
  const [open, setOpen] = useState(false);
  const [say, setSay] = useState('');
  const next = missions.find((m) => !log.missions.includes(m.id) && m.id !== 'contact') ?? missions.find((m) => !log.missions.includes(m.id));

  // The 3D library waits until the page is usable.
  useEffect(() => {
    const go = () => setLoad(true);
    const id = 'requestIdleCallback' in window ? requestIdleCallback(go, { timeout: 5000 }) : setTimeout(go, 2500);
    return () => { if ('cancelIdleCallback' in window) cancelIdleCallback(id as number); else clearTimeout(id as number); };
  }, []);

  useEffect(() => {
    if (!notice) return;
    setSay(notice.text); setOpen(true);
    window.dispatchEvent(new Event('robot:cheer'));
    const id = setTimeout(() => setOpen(false), 6000);
    return () => clearTimeout(id);
  }, [notice]);

  if (path === '/recruiter' || !ready) return null;

  const talk = () => { setSay(''); setOpen(!open || !!say); window.dispatchEvent(new Event('robot:cheer')); };
  return (
    <aside className="guide" aria-label="Guide">
      <div className="guide-say" data-open={open} role="status">
        {open && (
          <>
            {say ? <p><strong>{say}</strong></p> : <p><strong lang="am">ሰላም!</strong> {next ? next.task : 'Every mission is done. Thank you for exploring.'}</p>}
            {next && <Link href={next.href} onClick={() => setOpen(false)}>{say ? `Next: ${next.name}` : `Go to ${next.name}`}</Link>}
            <button className="icon-btn" onClick={() => setOpen(false)} aria-label="Close message"><X size={16} /></button>
          </>
        )}
      </div>
      <button className="guide-bot" onClick={talk} aria-label="Ask the robot what to do next" aria-expanded={open}>{load && <RobotCanvas />}</button>
    </aside>
  );
}
