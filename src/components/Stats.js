import { stats } from '@/data/content';
import CountUp from './CountUp';
import Reveal from './Reveal';

export default function Stats() {
  return (
    <div className="container-page -mt-4 sm:-mt-8">
      <dl className="grid grid-cols-2 overflow-hidden rounded-3xl border border-line bg-[var(--line)] lg:grid-cols-4" style={{ gap: '1px' }}>
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08} className="flex flex-col-reverse justify-end bg-[var(--bg)] p-5 sm:p-8">
            <dt className="mt-2 text-xs text-muted sm:text-sm">{s.label}</dt>
            <dd className="font-display text-3xl font-bold tracking-tight text-gradient sm:text-5xl">
              <CountUp value={s.value} suffix={s.suffix} />
            </dd>
          </Reveal>
        ))}
      </dl>
    </div>
  );
}
