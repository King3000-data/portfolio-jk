import { stats } from '@/data/content';
import Reveal from './Reveal';

const fmt = (n) => n.toLocaleString('en-US');

export default function Stats() {
  return (
    <div className="container-page">
      <Reveal>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-8 border-y border-line py-8 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse justify-end">
              <dt className="mt-2 max-w-[16rem] text-sm text-muted text-pretty">{s.label}</dt>
              <dd className="font-display text-4xl font-medium tracking-tight sm:text-5xl">
                {fmt(s.value)}
                {s.suffix}
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </div>
  );
}
