'use client';

import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';

export type MissionId = 'rescue' | 'swarm' | 'detector' | 'skills' | 'contact';

export const missions: { id: MissionId; name: string; task: string; xp: number; href: string }[] = [
  { id: 'rescue', name: 'Highland Rescue', task: 'Find the hiker, drop the kit, land on the pad.', xp: 100, href: '/#rescue' },
  { id: 'swarm', name: 'Swarm Lab', task: 'Help the swarm recover from three shifts.', xp: 75, href: '/#swarm' },
  { id: 'detector', name: 'Beat the Detector', task: 'Box at least four objects before time runs out.', xp: 100, href: '/#detector' },
  { id: 'skills', name: 'Trail Finder', task: 'Tap five different skill balls.', xp: 50, href: '/#skills' },
  { id: 'contact', name: 'First Contact', task: 'Open the contact page.', xp: 25, href: '/contact' },
];

const PROJECT_XP = 5;
const KEY = 'hayat-flight-log-v1';
const ranks = [
  { at: 0, name: 'Visitor' },
  { at: 75, name: 'Scout' },
  { at: 200, name: 'Pilot' },
  { at: 350, name: 'Mission lead' },
];

interface Log { missions: MissionId[]; projects: string[]; skills: string[] }
const empty: Log = { missions: [], projects: [], skills: [] };

interface Ctx {
  log: Log; xp: number; rank: string; nextRankAt: number | null; ready: boolean;
  complete: (id: MissionId) => void;
  openProject: (id: string) => void;
  lightSkill: (name: string) => void;
  reset: () => void;
  notice: { text: string; key: number } | null;
}

const ProgressContext = createContext<Ctx | null>(null);

function read(): Log {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || 'null');
    const list = (x: unknown) => (Array.isArray(x) ? x.filter((i) => typeof i === 'string') : []);
    if (v) return { missions: list(v.missions) as MissionId[], projects: list(v.projects), skills: list(v.skills) };
  } catch { /* storage blocked or corrupt: start fresh */ }
  return empty;
}

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [log, setLog] = useState<Log>(empty);
  const [ready, setReady] = useState(false);
  const [notice, setNotice] = useState<Ctx['notice']>(null);
  const ref = useRef<Log>(empty);

  const commit = useCallback((next: Log) => {
    ref.current = next;
    setLog(next);
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* progress lasts for this visit only */ }
  }, []);

  // Actions can run before this provider's effect, so read storage on first use.
  const loaded = useRef(false);
  const load = useCallback(() => {
    if (loaded.current) return;
    loaded.current = true;
    ref.current = read();
  }, []);

  useEffect(() => { load(); setLog(ref.current); setReady(true); }, [load]);

  const complete = useCallback((id: MissionId) => {
    load();
    if (ref.current.missions.includes(id)) return;
    const m = missions.find((x) => x.id === id)!;
    commit({ ...ref.current, missions: [...ref.current.missions, id] });
    setNotice({ text: `${m.name} complete. +${m.xp} XP`, key: Date.now() });
  }, [commit, load]);

  const openProject = useCallback((id: string) => {
    load();
    if (ref.current.projects.includes(id)) return;
    commit({ ...ref.current, projects: [...ref.current.projects, id] });
  }, [commit, load]);

  const lightSkill = useCallback((name: string) => {
    load();
    if (ref.current.skills.includes(name)) return;
    commit({ ...ref.current, skills: [...ref.current.skills, name] });
    if (ref.current.skills.length >= 5) complete('skills');
  }, [commit, complete, load]);

  const reset = useCallback(() => { load(); commit(empty); setNotice(null); }, [commit, load]);

  const value = useMemo<Ctx>(() => {
    const xp = log.projects.length * PROJECT_XP
      + missions.filter((m) => log.missions.includes(m.id)).reduce((s, m) => s + m.xp, 0);
    return {
      log, xp, ready, notice, complete, openProject, lightSkill, reset,
      rank: [...ranks].reverse().find((r) => xp >= r.at)!.name,
      nextRankAt: ranks.find((r) => r.at > xp)?.at ?? null,
    };
  }, [log, ready, notice, complete, openProject, lightSkill, reset]);

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress() {
  const c = useContext(ProgressContext);
  if (!c) throw new Error('useProgress needs ProgressProvider');
  return c;
}
