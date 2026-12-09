import { featuredProject as p } from '@/data/content';
import { Footer, Hero, ProjectHeader } from '@/components/projects/ui';
import CaseStudy from '@/components/workbench/CaseStudy';

export const metadata = {
  title: 'Data Workbench',
  description:
    'A Python analytics app built for university retention reporting: automatic cleaning, DuckDB SQL, charts, forecasting and an explainable logistic regression model, verified against the original scripts.',
  alternates: { canonical: '/projects/data-workbench' },
};

export default function DataWorkbenchPage() {
  return (
    <>
      <ProjectHeader />
      <main id="main">
        <Hero
          kind={`Featured · ${p.kind}`}
          title={p.name}
          lede={`${p.tagline} ${p.summary}`}
          links={[
            { label: 'Open the full app', href: p.app.href },
            { label: 'View the code', href: 'https://github.com/King3000-data/data-workbench', icon: 'github' },
          ]}
          stats={[
            { value: '15×', label: 'faster cleaning: 200K rows in 12 s, down from 3 min' },
            { value: '540+', label: 'automated tests' },
            { value: 'SHA-256', label: 'checksums confirm results match the original scripts' },
            { value: '5-fold', label: 'cross-validated, calibrated model' },
          ]}
        >
          <p className="mt-3 text-xs text-muted">{p.app.note}</p>
        </Hero>
        <CaseStudy />
      </main>
      <Footer note="The demo shows real output from the app's engine on its built-in made-up samples." />
    </>
  );
}
