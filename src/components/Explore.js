import Link from 'next/link';
import { experience } from '@/data/content';
import { ArrowUpRight } from './Icons';
import Reveal from './Reveal';

// Two clear doors from the home page to the pages with the detail.
const doors = [
  {
    href: '/experience',
    title: 'Experience',
    body: experience.map((j) => `${j.role.split(',')[0]}, ${j.org} (${j.short})`).join(' · '),
  },
  {
    href: '/about',
    title: 'About me',
    body: 'How I got from Navy aviation fuels to data and software, and a skills explorer that links every skill to where I used it.',
  },
];

export default function Explore() {
  return (
    <div className="container-page">
      <ul className="grid gap-4 md:grid-cols-2">
        {doors.map((d, i) => (
          <Reveal as="li" key={d.href} delay={i * 0.06}>
            <Link href={d.href} className="card group flex h-full flex-col p-6 transition hover:-translate-y-1 hover:border-accent/50 sm:p-8">
              <span className="flex items-center justify-between gap-4">
                <span className="font-display text-3xl font-medium tracking-tight">{d.title}</span>
                <ArrowUpRight className="size-5 text-accent transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
              <span className="mt-3 text-sm leading-relaxed text-muted text-pretty">{d.body}</span>
            </Link>
          </Reveal>
        ))}
      </ul>
    </div>
  );
}
