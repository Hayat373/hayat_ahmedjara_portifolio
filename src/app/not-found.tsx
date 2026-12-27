import React from 'react';
import Link from 'next/link';

export default function NotFound() {
  return <div className="wrap page"><header className="page-head"><h1>Off the map</h1><p>This page does not exist, or it has moved.</p><div className="row"><Link className="btn btn-main" href="/">Back to base</Link><Link className="btn" href="/projects">See projects</Link></div></header></div>;
}
