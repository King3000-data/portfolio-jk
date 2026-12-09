import { experience, projects } from '@/data/content';
import { Block, Footer, Hero, Panel, ProjectHeader } from '@/components/projects/ui';
import SlateDemo from '@/components/demos/SlateDemo';

const p = projects.find((x) => x.slug === 'slate');
const demoSummary = p.summary + ' Explore the independent JK Student Success Suite using fictional records.';
const demoLinks = [
  { label: 'Open interactive demo', href: '/demos/jk-student-success-suite/index.html' },
  { label: 'Demo source code', href: 'https://github.com/King3000-data/jk-student-success-suite', icon: 'github' },
];
const crmPoints = experience[0].points.filter((pt) => /Slate|scheduling|record identity|alerts/i.test(pt));

export const metadata = {
  title: 'Slate Student Success Portals',
  description: demoSummary,
  alternates: { canonical: '/projects/slate' },
};

const stat = (s) => ({ value: s.text ?? String(s.value), label: s.label });

const journeys = [
  {
    title: 'Advisor operations',
    text: 'Switch to shared intake, open an upcoming appointment, check in the student, then follow the same record through the waiting lobby, session completion and advising notes.',
  },
  {
    title: 'Student scheduling',
    text: 'Select a fictional student and a prospective program, change meeting preference, choose an available provider and time, then complete the registration form. Reschedule to see its saved information carry forward.',
  },
  {
    title: 'Academic coaching',
    text: 'Explore the in-office coaching calendar, student intake, distinct scheduled and walk-in queues, and coaching notes using the same fictional student identities.',
  },
];

export default function SlatePage() {
  return (
    <>
      <ProjectHeader />
      <main id="main">
        <Hero kind={`CRM & systems · ${p.kind}`} title={p.name} lede={demoSummary} stats={p.stats.map(stat)} links={demoLinks} />

        <Block
          id="demo"
          title="JK Student Success Suite"
          intro="A complete interactive portfolio demonstration of the advising and academic support workflows, reconstructed independently. Choose a workspace to explore the connected system using fictional records only."
        >
          <Panel
            title="Interactive student success suite"
            subtitle="Advisor · shared intake · student scheduling · academic coaching"
            caption="All changes stay within the demonstration session. No institutional services, real student records, credentials, emails or messages are involved."
            right={
              <a
                href="/demos/jk-student-success-suite/index.html"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md bg-[var(--fg)] px-4 py-2 text-sm font-semibold text-[var(--bg)] transition hover:bg-accent hover:text-on-accent"
              >
                Open full demo ↗
              </a>
            }
          >
            <SlateDemo />
          </Panel>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {journeys.map((journey) => (
              <article key={journey.title} className="card p-5">
                <h3 className="font-display text-xl font-medium">{journey.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted text-pretty">{journey.text}</p>
              </article>
            ))}
          </div>
        </Block>

        <Block id="contribution" title="My part" intro="The production CRM project and the independent demonstration serve different purposes. The original work is described here; the demo makes the connected workflows explorable without access to the production system.">
          <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
            <Panel title="Technical development">
              <ul className="border-b border-line">
                {crmPoints.map((pt) => (
                  <li key={pt} className="border-t border-line py-4 leading-relaxed text-muted text-pretty">
                    {pt}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm text-muted">Production technology: {p.stack.join(', ')}.</p>
            </Panel>
            <Panel title="Demonstration architecture">
              <p className="leading-relaxed text-muted text-pretty">
                The suite is a self-contained browser application with one shared, temporary data model. Calendar routing, modality-aware availability, registration validation, appointment state transitions, status counters, notes and alerts operate on the same simulated records.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                The independent implementation uses HTML, CSS and JavaScript with synthetic data, automated model and interaction tests, and a network-restrictive content security policy. No proprietary source or real institutional records are included.
              </p>
              <a href="https://github.com/King3000-data/jk-student-success-suite" target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex text-sm font-semibold underline decoration-[var(--line-strong)] underline-offset-4 transition hover:text-accent">
                Explore the implementation on GitHub ↗
              </a>
            </Panel>
          </div>
        </Block>
      </main>
      <Footer note="The production system is internal. JK Student Success Suite is an independent portfolio demonstration using entirely fictional records." />
    </>
  );
}
