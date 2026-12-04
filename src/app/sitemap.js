import { site } from '@/data/content';

export default function sitemap() {
  return [
    { url: site.url, lastModified: new Date(), changeFrequency: 'monthly', priority: 1 },
    { url: `${site.url}/projects/rfm`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${site.url}/projects/covid`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
  ];
}
