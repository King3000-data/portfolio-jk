import data from '@/data/projects/covid.json';
import { Block, Footer, Hero, Panel, ProjectHeader } from '@/components/projects/ui';
import { fmt } from '@/components/projects/format';
import {
  AgeRisk,
  Conditions,
  PosthocTables,
  StateExplorer,
  TestCards,
  YearHeatmap,
} from '@/components/projects/CovidCharts';

const CODE = 'https://github.com/King3000-data/Exploring-Variations-in-COVID-19-Project';
const PDF = '/docs/covid-mortality-report.pdf';

export const metadata = {
  title: 'COVID-19 Mortality Variations',
  description:
    'Hypothesis testing on 1.09 million U.S. COVID-19 deaths: death rates by age, year and contributing condition, with interactive charts.',
  alternates: { canonical: '/projects/covid' },
};

export default function CovidPage() {
  const r = data.rates;
  const last = r.at(-1);
  const over65 = r.slice(5).reduce((a, x) => a + x.share, 0);
  const pop = data.population;
  const yrs = ['2020', '2021', '2022'];
  const popTotal = yrs.reduce((a, y) => a + pop[y].reduce((b, v) => b + v, 0), 0);
  const pop65 = yrs.reduce((a, y) => a + pop[y].slice(5).reduce((b, v) => b + v, 0), 0);
  const flu = data.conditions[0];
  const links = [
    { label: 'Read the report (PDF)', href: PDF, primary: true },
    { label: 'Code on GitHub', href: CODE },
  ];

  return (
    <>
      <ProjectHeader links={[{ label: 'Report', href: PDF }, { label: 'Code', href: CODE, icon: 'github' }]} />
      <main id="main">
        <Hero
          kind="Statistical analysis · Hypothesis testing"
          title="Exploring variations in U.S. COVID-19 mortality"
          lede={`How did COVID-19 mortality vary by age, by year, and by the other conditions on the death certificate? I tested three hypotheses on the ${fmt.int(data.totalDeaths2020to2022)} U.S. COVID-19 deaths recorded from 2020 to 2022 and turned the counts into risk with Census population estimates.`}
          links={links}
          stats={[
            { value: `${fmt.int(Math.round(last.ratio / 10) * 10)}×`, label: 'the death rate at 85+ vs under 25' },
            { value: fmt.pct(over65), label: `of deaths were people 65+, who are ${fmt.pct(pop65 / popTotal)} of the population` },
            { value: '2021', label: 'the deadliest year for every age group under 85' },
            { value: fmt.pct(flu.share), label: 'of death certificates also list influenza or pneumonia' },
          ]}
        />

        <Block
          id="age"
          index="01"
          eyebrow="Age"
          title="Age is the dominant risk factor, by three orders of magnitude"
          intro="Counts show where deaths happened; rates show how risky each age was. Toggle between them and hover a bar for the exact numbers."
        >
          <AgeRisk rates={r} />
        </Block>

        <Block id="year" index="02" eyebrow="Time" title="How the pandemic moved through the age groups">
          <YearHeatmap ratesByYear={data.ratesByYear} deathsByYearAge={data.deathsByYearAge} ages={data.ages} />
        </Block>

        <Block
          id="states"
          index="03"
          eyebrow="Interactive"
          title="The same pattern, state by state"
          intro="The tests use all 52 jurisdictions (50 states, DC and Puerto Rico; New York City is merged into New York). Pick one to see its deaths by year and how its age mix compares with the nation."
        >
          <StateExplorer states={data.states} ages={data.ages} rates={r} />
        </Block>

        <Block id="conditions" index="04" eyebrow="Death certificates" title="Pneumonia is the most common companion condition">
          <Conditions conditions={data.conditions} />
        </Block>

        <Block
          id="tests"
          index="05"
          eyebrow="Hypothesis tests"
          title="All three hypotheses hold up"
          intro="Death counts are skewed and scale with state size, so every test is rank-based and compares each state only with itself. Age has a natural order, so Page's L test checks the specific claim that deaths rise with age."
        >
          <TestCards tests={data.tests} />
          <div className="mt-4">
            <PosthocTables agePosthoc={data.agePosthoc} yearPosthoc={data.yearPosthoc} />
          </div>
        </Block>

        <Block id="method" index="06" eyebrow="Method & limits" title="How it was built">
          <div className="grid gap-4 md:grid-cols-2">
            <Panel title="Method">
              <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-pretty">
                <li>Yearly rows only; the monthly and cumulative rows repeat the same deaths. The national row gives totals and rates; state rows give the tests.</li>
                <li>Rates divide national deaths by U.S. Census Bureau Vintage 2025 resident population for each age group and year.</li>
                <li>NCHS hides counts from 1 to 9. A hidden count is always smaller than a reported one, so for ranking it counts as 5, which keeps all 156 state-years in the tests.</li>
                <li>Follow-up comparisons use Holm&apos;s correction for multiple testing.</li>
              </ul>
            </Panel>
            <Panel title="Limits">
              <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-pretty">
                <li>Provisional counts from the {data.dataRelease} NCHS release; later releases may differ slightly.</li>
                <li>Rates are national and crude within each age band. State rates by age would need state population by age.</li>
                <li>2023 covers January to June only and is shown but not tested.</li>
              </ul>
            </Panel>
          </div>
        </Block>
      </main>
      <Footer source="python -m covid_mortality.pipeline --export-json" />
    </>
  );
}
