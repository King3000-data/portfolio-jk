import { site } from '@/data/content';

const pages = ['/projects', '/experience', '/about', '/projects/data-workbench', '/projects/rfm', '/projects/covid', '/projects/vantrel', '/projects/slate'];

export default function sitemap() {
  return [
    { url: site.url, lastModified: new Date(), changeFrequency: 'monthly', priority: 1 },
    ...pages.map((p) => ({ url: `${site.url}${p}`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 })),
  ];
}
