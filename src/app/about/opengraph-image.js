import { ogContentType, ogImage, ogSize } from '@/lib/og';

export const alt = 'About Jared King';
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({ kicker: 'About', title: 'About Jared', line: 'From Navy aviation fuels to data and software.', sky: 'gemini' });
}
