import { ogContentType, ogImage, ogSize } from '@/lib/og';

export const alt = 'Data Workbench by Jared King';
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({ kicker: 'Featured project', title: 'Data Workbench', line: '15× faster cleaning, 540+ tests, results checked against the old scripts.', sky: 'taurus' });
}
