import { ogContentType, ogImage, ogSize } from '@/lib/og';

export const alt = 'Jared King';
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({ kicker: 'Portfolio', title: 'Jared King', line: 'A data analyst who writes software.', sky: 'leo', foot: 'Python · SQL · Machine learning · Slate CRM · Next.js · U.S. Navy veteran' });
}
