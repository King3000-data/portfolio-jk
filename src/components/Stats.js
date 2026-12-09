import { stats } from '@/data/content';
import CountUp from './CountUp';

// The home hero's right column: verified results first, so the numbers sit beside the name.
export default function Stats({ className = '', style }) {
  return (
    <dl className={`card grid gap-6 p-6 sm:grid-cols-3 sm:p-8 lg:grid-cols-1 lg:gap-7 ${className}`} style={style}>
      {stats.map((s) => (
        <div key={s.label} className="flex flex-col-reverse justify-end border-l-2 border-accent/60 pl-4">
          <dt className="mt-1.5 max-w-[18rem] text-sm text-muted text-pretty">{s.label}</dt>
          <dd className="font-display text-4xl font-medium tracking-tight sm:text-5xl">
            <CountUp value={s.value} suffix={s.suffix} />
          </dd>
        </div>
      ))}
    </dl>
  );
}
