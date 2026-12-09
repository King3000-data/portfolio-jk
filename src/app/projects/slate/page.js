import { experience, projects } from '@/data/content';
import { Block, Footer, Hero, Panel, ProjectHeader } from '@/components/projects/ui';
import SlateDemo from '@/components/demos/SlateDemo';

const p = projects.find((x) => x.slug === 'slate');
// The resume lines about the CRM build, from the Lamar role.
const crmPoints = experience[0].points.filter((pt) => /Slate|scheduling|record identity|alerts/i.test(pt));

export const metadata = {
  title: 'Slate Student Success Portals',
  description: p.summary,
  alternates: { canonical: '/projects/slate' },
};

const stat = (s) => ({ value: s.text ?? String(s.value), label: s.label });

export default function SlatePage() {
  return (
    <>
      <ProjectHeader />
      <main id="main">
        <Hero kind={`CRM & systems · ${p.kind}`} title={p.name} lede={p.summary} stats={p.stats.map(stat)} />

        <Block
          id="demo"
          title="What advisors use"
          intro="The real portals are internal to the university, so this is a small working mock-up with made-up students. Switch between check-in and scheduling."
        >
          <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-start">
            <Panel>
              <div className="h-[19rem] sm:h-[21rem]">
                <SlateDemo />
              </div>
            </Panel>
            <div>
              <h3 className="font-display text-2xl font-medium tracking-tight">My part</h3>
              <ul className="mt-3 border-b border-line">
                {crmPoints.map((pt) => (
                  <li key={pt} className="border-t border-line py-4 leading-relaxed text-muted text-pretty">
                    {pt}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm text-muted">Built with {p.stack.join(', ')}.</p>
            </div>
          </div>
        </Block>
      </main>
      <Footer note={p.note} />
    </>
  );
}
