import { ogContentType, ogImage, ogSize } from '@/lib/og';

export const alt = 'Slate Student Success portals by Jared King';
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({ kicker: 'CRM & systems', title: 'Slate Portals', line: 'Advising portals: student search, check-in, queues and notes.', sky: 'lyra' });
}
