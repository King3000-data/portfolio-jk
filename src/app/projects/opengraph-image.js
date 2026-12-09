import { ogContentType, ogImage, ogSize } from '@/lib/og';

export const alt = 'Projects by Jared King';
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({ kicker: 'Projects', title: 'Things I built', line: 'A Python analytics app, two analyses, a CRM build and a live store.', sky: 'orion' });
}
