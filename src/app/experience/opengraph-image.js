import { ogContentType, ogImage, ogSize } from '@/lib/og';

export const alt = 'Experience of Jared King';
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({ kicker: 'Experience', title: 'Experience', line: 'Three years in university data, after four in Navy aviation fuels.', sky: 'scorpius' });
}
