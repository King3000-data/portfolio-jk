import { projects } from '@/data/content';
import { Block, Footer, Hero, Panel, ProjectHeader } from '@/components/projects/ui';
import VantrelGallery from '@/components/VantrelGallery';

const p = projects.find((x) => x.slug === 'vantrel');

export const metadata = {
  title: 'Vantrel: Multi-Store Commerce',
  description: p.summary,
  alternates: { canonical: '/projects/vantrel' },
};

const stat = (s) => ({ value: s.text ?? String(s.value), label: s.label });

export default function VantrelPage() {
  return (
    <>
      <ProjectHeader />
      <main id="main">
        <Hero
          kind={`Web app · ${p.kind}`}
          title="Vantrel: a store and its admin"
          lede={p.summary}
          links={p.links.map((l) => ({ ...l, icon: l.label === 'Code' ? 'github' : undefined }))}
          stats={p.stats.map(stat)}
        />

        <Block id="tour" title="A look at both apps" intro="Real screenshots of the deployed store and admin. Swipe, use the arrow keys or let it play.">
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-line sm:aspect-[16/9]">
            <VantrelGallery />
          </div>
        </Block>

        <Block id="how" title="How it fits together">
          <div className="grid gap-4 md:grid-cols-2">
            <Panel title="Two apps, one API">
              <p className="leading-relaxed text-muted text-pretty">{p.finding}</p>
            </Panel>
            <Panel title="Built with">
              <ul className="flex flex-wrap gap-1.5">
                {p.stack.map((t) => (
                  <li key={t} className="rounded border border-line px-2 py-0.5 font-mono text-xs text-muted">
                    {t}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-muted text-pretty">
                Checkout runs in Stripe test mode, so no real payments are taken. Use card 4242 4242 4242 4242 with any future date.
              </p>
            </Panel>
            <Panel title="Where it started" className="md:col-span-2">
              <p className="leading-relaxed text-muted text-pretty">{p.credit}</p>
            </Panel>
          </div>
        </Block>
      </main>
      <Footer note="Demo store with sample products. Stripe is in test mode." />
    </>
  );
}
