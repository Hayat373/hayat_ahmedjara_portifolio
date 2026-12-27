# Hayat Ahmedjara: portfolio

An interactive portfolio. Visitors fly a rescue drone through a 3D highland, throw skill balls around, steer a particle swarm and compete with an object detector, earning XP on the way. `/recruiter` is a one-page summary without the games.

Next.js 15, React 19, TypeScript, Three.js and plain CSS.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build, includes the type check
```

## Where things are

| To change | Edit |
|---|---|
| Projects, skills, experience, awards, contact details | `src/data/content.ts` |
| CV file | `public/Hayat_Ahmedjara_CV.pdf` |
| Missions, XP and ranks | `src/lib/progress.tsx` |
| 3D scenes (flight, skill balls) | `src/three/` |
| Games and their buttons | `src/components/games/` |
| Projects shown as gates in the flight | `gates` in `src/components/games/Flight.tsx` |
| Colours and layout | `src/styles/site.css` |

Skills on the skills page link to projects through each project's `stack` list, so spellings must match.

## Contact form

Get a free access key at [web3forms.com](https://web3forms.com) and set `NEXT_PUBLIC_WEB3FORMS_KEY` in Vercel (Settings, Environment Variables), then redeploy. Until then, the form opens the visitor's email app with the message filled in.
