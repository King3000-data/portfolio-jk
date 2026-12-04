'use client';

import Image from 'next/image';
import CovidInsight from './insights/CovidInsight';
import RfmInsight from './insights/RfmInsight';
import ResponsiveDemo from './demos/ResponsiveDemo';
import SlateDemo from './demos/SlateDemo';

function BrowserChrome({ children, url }) {
  return (
    <div className="overflow-hidden rounded-xl border border-line surface-2 shadow-xl">
      <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
        <span className="size-2 rounded-full bg-rose-400" />
        <span className="size-2 rounded-full bg-amber-400" />
        <span className="size-2 rounded-full bg-emerald-400" />
        {url && <span className="ml-2 truncate font-mono text-[9px] text-muted">{url}</span>}
      </div>
      {children}
    </div>
  );
}

export function ScreenshotVisual({ src, alt, url }) {
  return (
    <div className="flex h-full items-center justify-center p-5 sm:p-6">
      <div className="w-full transition-transform duration-700 group-hover:-translate-y-1 group-hover:scale-[1.02]">
        <BrowserChrome url={url}>
          <div className="relative aspect-[16/9]">
            <Image src={src} alt={alt} fill sizes="(max-width: 768px) 90vw, 30vw" className="object-cover object-top" />
          </div>
        </BrowserChrome>
      </div>
    </div>
  );
}

export const visuals = {
  rfm: RfmInsight,
  covid: CovidInsight,
  crm: SlateDemo,
  web: ResponsiveDemo,
};
