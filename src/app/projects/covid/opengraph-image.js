import { ogContentType, ogImage, ogSize } from '@/lib/og';

export const alt = 'COVID-19 mortality analysis by Jared King';
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({ kicker: 'Statistics', title: 'COVID-19 Mortality', line: 'People 85+ died at about 1,170× the rate of under-25s.', sky: 'cancer' });
}
