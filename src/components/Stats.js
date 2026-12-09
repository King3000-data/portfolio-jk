import { stats } from '@/data/content';
import CountUp from './CountUp';
import Reveal from './Reveal';

export default function Stats() {
  return (
    <div className="container-page">
      <Reveal>
        <dl className="card grid grid-cols-2 gap-x-6 gap-y-8 p-6 sm:p-8 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse justify-end border-l-2 border-accent/60 pl-4">
              <dt className="mt-2 max-w-[16rem] text-sm text-muted text-pretty">{s.label}</dt>
              <dd className="font-display text-4xl font-medium tracking-tight sm:text-5xl">
                <CountUp value={s.value} suffix={s.suffix} />
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </div>
  );
}
