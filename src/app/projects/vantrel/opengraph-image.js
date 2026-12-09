import { ogContentType, ogImage, ogSize } from '@/lib/og';

export const alt = 'Vantrel commerce app by Jared King';
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({ kicker: 'Full-stack app', title: 'Vantrel', line: 'A live store and admin dashboard that share one API.', sky: 'aries' });
}
