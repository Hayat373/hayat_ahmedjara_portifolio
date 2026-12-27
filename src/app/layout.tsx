import React from 'react';
import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import '../styles/site.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Guide from '@/components/Guide';
import { ProgressProvider } from '@/lib/progress';
import { site } from '@/data/content';

// Stored in the project (SIL Open Font License), so builds never wait on Google Fonts.
const archivo = localFont({ src: '../fonts/archivo-latin.woff2', weight: '100 900', declarations: [{ prop: 'font-stretch', value: '62% 125%' }], variable: '--font-archivo', display: 'swap' });
const gabarito = localFont({ src: '../fonts/gabarito-latin.woff2', weight: '400 900', variable: '--font-gabarito', display: 'swap' });
// Holds only the letters of the guide's greeting.
const ethiopic = localFont({ src: '../fonts/ethiopic-greeting.woff2', weight: '700', variable: '--font-ethiopic', display: 'swap', preload: false });

export const viewport: Viewport = {
  width: 'device-width', initialScale: 1,
  themeColor: [{ media: '(prefers-color-scheme: light)', color: '#E6E3FF' }, { media: '(prefers-color-scheme: dark)', color: '#120A36' }],
};

const description = 'AI engineer in Addis Ababa working on computer vision, LLMs, robotics and full-stack apps. Fly a drone through a 3D highland, or go straight to the work.';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: 'Hayat Ahmedjara, AI Engineer', template: '%s | Hayat Ahmedjara' },
  description,
  openGraph: { title: 'Hayat Ahmedjara, AI Engineer', description, url: '/', type: 'website', images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Hayat Ahmedjara: I build AI that sees, reasons and flies' }] },
  twitter: { card: 'summary_large_image' },
};

// Runs before paint so the saved theme never flashes.
const themeScript = `try{var t=localStorage.getItem('theme')}catch(e){}document.documentElement.dataset.theme=t||(matchMedia('(prefers-color-scheme: dark)').matches?'night':'day')`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${archivo.variable} ${gabarito.variable} ${ethiopic.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <ProgressProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <Guide />
        </ProgressProvider>
      </body>
    </html>
  );
}
