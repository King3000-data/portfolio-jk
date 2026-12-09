import { ogContentType, ogImage, ogSize } from '@/lib/og';

export const alt = 'RFM customer segmentation by Jared King';
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({ kicker: 'Machine learning', title: 'RFM Segmentation', line: '16% of customers drive 64% of revenue.', sky: 'sagittarius' });
}
