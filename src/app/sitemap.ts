import type { MetadataRoute } from 'next';
import { site } from '@/data/content';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/projects', '/skills', '/experience', '/contact', '/recruiter'].map((p) => ({ url: `${site.url}${p}`, lastModified: new Date(), priority: p ? 0.7 : 1 }));
}
