'use client';

import { motion, useInView } from 'motion/react';
import { useMemo, useRef, useState } from 'react';
import { DataTable, Panel, Segmented, Tip, fmt, useNarrow, useTip } from './ui';

const ease = [0.22, 1, 0.36, 1];

function useOnce() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' });
  return [ref, inView];
}

/* ---------- Age: share vs rate ---------- */

export function AgeRisk({ rates }) {
  const [mode, setMode] = useState('rate');
  const [ref, inView] = useOnce();
  const [tip, show, hide] = useTip();
  const narrow = useNarrow();
  const W = narrow ? 380 : 680;
  const H = narrow ? 280 : 300;
  const pad = { l: 56, r: 12, t: 24, b: 40 };
  const bw = (W - pad.l - pad.r) / rates.length;
  const isRate = mode === 'rate';
  const lmin = Math.log10(0.5);
  const lmax = Math.log10(4000);
  const shareMax = 0.3;
  const y = (v) =>
    isRate
      ? pad.t + (1 - (Math.log10(v) - lmin) / (lmax - lmin)) * (H - pad.t - pad.b)
      : pad.t + (1 - v / shareMax) * (H - pad.t - pad.b);
  const ticks = isRate ? [1, 10, 100, 1000] : [0, 0.1, 0.2, 0.3];
  const base = H - pad.b;
  const last = rates.at(-1);
  return (
    <Panel
      title={isRate ? 'Deaths per 100,000 people per year, 2020–2022' : 'Share of all COVID-19 deaths, 2020–2022'}
      subtitle={isRate ? 'Log scale: each gridline is 10× the one below' : 'Where the deaths happened'}
      right={
        <Segmented
          label="Measure"
          value={mode}
          onChange={setMode}
          options={[
            { value: 'rate', label: 'Risk (rate)' },
            { value: 'share', label: 'Share of deaths' },
          ]}
        />
      }
      caption={
        isRate
          ? `People 85 and older died at ${fmt.rate(last.rate)} per 100,000 per year, ${fmt.int(last.ratio)} times the under-25 rate. 95% confidence intervals are narrower than the bar tops. Population: U.S. Census Bureau Vintage 2025 estimates.`
          : 'Counts mix risk with group size: there are 16 times as many people under 25 as people 85+. Switch to Risk to compare per person.'
      }
    >
      <div ref={ref} className="relative">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="COVID-19 deaths by age group">
          {ticks.map((t) => (
            <g key={t}>
              <line x1={pad.l} x2={W - pad.r} y1={y(t || 1e-9)} y2={y(t || 1e-9)} stroke="var(--viz-grid)" />
              <text x={pad.l - 8} y={y(t || 1e-9) + 4} fontSize="11" textAnchor="end" fill="var(--muted)">
                {isRate ? fmt.int(t) : fmt.pct(t)}
              </text>
            </g>
          ))}
          {rates.map((r, i) => {
            const v = isRate ? r.rate : r.share;
            const top = y(v);
            const x = pad.l + i * bw + bw * 0.18;
            const w = bw * 0.64;
            return (
              <g key={r.age}>
                <motion.rect
                  key={mode}
                  x={x}
                  width={w}
                  rx="4"
                  fill="var(--viz-1)"
                  initial={{ y: base, height: 0 }}
                  animate={inView ? { y: top, height: base - top } : {}}
                  transition={{ duration: 0.8, delay: i * 0.05, ease }}
                />
                <text x={x + w / 2} y={top - 6} fontSize="12" textAnchor="middle" fill="var(--fg)" fontWeight="600">
                  {isRate ? fmt.rate(r.rate) : r.share < 0.01 ? fmt.pct(r.share, 1) : fmt.pct(r.share)}
                </text>
                <text x={x + w / 2} y={base + 18} fontSize="12" textAnchor="middle" fill="var(--muted)">
                  {r.age}
                </text>
                <rect
                  x={pad.l + i * bw}
                  y={pad.t}
                  width={bw}
                  height={base - pad.t}
                  fill="transparent"
                  onPointerMove={(e) =>
                    show(e, {
                      title: `Age ${r.age}`,
                      rows: [
                        ['Deaths', fmt.int(r.deaths)],
                        ['Share of deaths', fmt.pct(r.share, 1)],
                        ['Person-years', fmt.int(r.personYears)],
                        ['Rate / 100k / yr', fmt.num(r.rate, r.rate < 10 ? 2 : 1)],
                        ['95% CI', `${fmt.num(r.low, r.rate < 10 ? 2 : 1)} – ${fmt.num(r.high, r.rate < 10 ? 2 : 1)}`],
                        ['× under-25 rate', fmt.num(r.ratio, 0)],
                      ],
                    })
                  }
                  onPointerLeave={hide}
                />
              </g>
            );
          })}
          <text x={(W + pad.l) / 2} y={H - 4} fontSize="11" textAnchor="middle" fill="var(--muted)">
            Age group
          </text>
        </svg>
        <Tip tip={tip} />
      </div>
    </Panel>
  );
}

/* ---------- Heatmap ---------- */

function seqColor(t) {
  const i = Math.max(0, Math.min(6, Math.round(t * 6)));
  return `var(--seq-${i})`;
}

export function YearHeatmap({ ratesByYear, deathsByYearAge, ages }) {
  const [mode, setMode] = useState('rate');
  const [tip, show, hide] = useTip();
  const data = mode === 'rate' ? ratesByYear.values : deathsByYearAge.values;
  const years = ratesByYear.years;
  const flat = data.flat().filter((v) => v > 0);
  const lmin = Math.log10(Math.min(...flat));
  const lmax = Math.log10(Math.max(...flat));
  return (
    <Panel
      title={mode === 'rate' ? 'Deaths per 100,000 people, by age and year' : 'Deaths, by age and year'}
      subtitle="More intense color means a higher value (log color scale)"
      right={
        <Segmented
          label="Measure"
          value={mode}
          onChange={setMode}
          options={[
            { value: 'rate', label: 'Rate' },
            { value: 'count', label: 'Deaths' },
          ]}
        />
      }
      caption="2021 was the deadliest year for every age group under 85; for people 85+, 2020 was worse. *2023 covers January to June only and is not annualized."
    >
      <div className="relative overflow-x-auto" tabIndex={0} role="region" aria-label="Death rate by age group and year">
        <table className="w-full min-w-[26rem] border-separate border-spacing-1 text-center text-sm">
          <thead>
            <tr>
              <th className="w-16">
                <span className="sr-only">Age group</span>
              </th>
              {years.map((y) => (
                <th key={y} className="pb-1 text-xs font-semibold text-muted">
                  {y}
                  {y === ratesByYear.partialYear ? '*' : ''}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ages.map((a, i) => (
              <tr key={a}>
                <th className="pr-2 text-right text-xs font-semibold text-muted">{a}</th>
                {data[i].map((v, j) => {
                  const t = (Math.log10(Math.max(v, 1e-3)) - lmin) / (lmax - lmin);
                  const dark = t > 0.55;
                  return (
                    <td
                      key={j}
                      className="rounded-md py-2.5 font-mono text-[13px] transition hover:ring-2 hover:ring-[var(--fg)]"
                      style={{ background: seqColor(t), color: dark ? 'var(--bg-elev)' : 'var(--fg)' }}
                      onPointerMove={(e) =>
                        show(e, {
                          title: `Age ${a}, ${years[j]}${years[j] === ratesByYear.partialYear ? ' (Jan–Jun)' : ''}`,
                          rows: [
                            ['Deaths', fmt.int(deathsByYearAge.values[i][j])],
                            ['Rate / 100k', fmt.num(ratesByYear.values[i][j], ratesByYear.values[i][j] < 10 ? 1 : 0)],
                          ],
                        })
                      }
                      onPointerLeave={hide}
                    >
                      {mode === 'rate' ? fmt.rate(v) : v >= 1000 ? `${(v / 1000).toFixed(v >= 10000 ? 0 : 1)}k` : fmt.int(v)}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
        <Tip tip={tip} />
      </div>
    </Panel>
  );
}

/* ---------- State explorer ---------- */

export function StateExplorer({ states, ages, rates }) {
  const sorted = useMemo(() => [...states].sort((a, b) => a.state.localeCompare(b.state)), [states]);
  const [name, setName] = useState('Texas');
  const st = sorted.find((s) => s.state === name) ?? sorted[0];
  const years = ['2020', '2021', '2022'];
  const yMax = Math.max(...years.map((y) => st.byYear[y]));
  const total = st.byAge.reduce((a, b) => a + b, 0);
  const natShare = rates.map((r) => r.share);
  const maxShare = Math.max(...st.byAge.map((v) => v / total), ...natShare);
  const change = st.byYear['2022'] / st.byYear['2021'] - 1;
  const suppressed = st.suppressedCells.reduce((a, b) => a + b, 0);
  return (
    <Panel
      title="Explore a state"
      subtitle="Each state is compared only with itself in the tests, so its size never matters."
      right={
        <label className="text-sm">
          <span className="sr-only">State</span>
          <select
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="rounded-full border border-line bg-elev px-3 py-1.5 text-sm font-semibold"
          >
            {sorted.map((s) => (
              <option key={s.state}>{s.state}</option>
            ))}
          </select>
        </label>
      }
      caption={
        suppressed
          ? `${suppressed} of this state's 24 age-year cells were suppressed by NCHS (1–9 deaths) and count as 0 here.`
          : 'No cells suppressed for this state.'
      }
    >
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <p className="mb-3 text-sm font-semibold">COVID-19 deaths by year</p>
          <ul className="space-y-2.5">
            {years.map((y) => (
              <li key={y} className="grid grid-cols-[3rem_1fr_4.5rem] items-center gap-2 text-sm">
                <span className="text-muted">{y}</span>
                <span className="h-3 overflow-hidden rounded-full bg-[var(--line)]">
                  <span
                    className="block h-full rounded-full bg-[var(--viz-1)] transition-[width] duration-500"
                    style={{ width: `${(st.byYear[y] / yMax) * 100}%` }}
                  />
                </span>
                <span className="text-right font-mono text-xs">{fmt.int(st.byYear[y])}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-muted">
            2021 → 2022:{' '}
            <b className="font-mono text-[var(--fg)]">
              {change > 0 ? '+' : ''}
              {fmt.pct(change)}
            </b>
          </p>
        </div>
        <div>
          <p className="mb-3 text-sm font-semibold">Share of deaths by age, 2020–2022</p>
          <ul className="space-y-1.5">
            {ages.map((a, i) => {
              const sh = st.byAge[i] / total;
              return (
                <li key={a} className="grid grid-cols-[3rem_1fr_3rem] items-center gap-2 text-xs">
                  <span className="text-muted">{a}</span>
                  <span className="relative h-2.5 rounded-full bg-[var(--line)]">
                    <span
                      className="absolute inset-y-0 left-0 rounded-full bg-[var(--viz-1)] transition-[width] duration-500"
                      style={{ width: `${(sh / maxShare) * 100}%` }}
                    />
                    <span
                      className="absolute inset-y-[-3px] w-0.5 rounded bg-[var(--fg)]"
                      style={{ left: `${(natShare[i] / maxShare) * 100}%` }}
                      title="U.S. share"
                    />
                  </span>
                  <span className="text-right font-mono">{fmt.pct(sh)}</span>
                </li>
              );
            })}
          </ul>
          <p className="mt-2 text-xs text-muted">Tick mark = U.S. share for the same age group.</p>
        </div>
      </div>
    </Panel>
  );
}

/* ---------- Conditions ---------- */

export function Conditions({ conditions }) {
  const [ref, inView] = useOnce();
  const [all, setAll] = useState(false);
  const rows = all ? conditions : conditions.slice(0, 10);
  const max = conditions[0].share;
  return (
    <Panel
      title="Other conditions listed on COVID-19 death certificates"
      subtitle="% of COVID-19 deaths, 2020–2022"
      caption="A certificate can list several conditions, so shares add up to more than 100%. A listed condition shows it was present, not that it caused the death."
    >
      <ul ref={ref} className="space-y-2">
        {rows.map((c, i) => (
          <li key={c.condition} className="grid grid-cols-[minmax(0,13rem)_1fr_3rem] items-center gap-3 text-sm">
            <span className="truncate" title={c.condition}>
              {c.condition}
            </span>
            <span className="h-3 overflow-hidden rounded-full bg-[var(--line)]">
              <motion.span
                className="block h-full origin-left rounded-full"
                style={{ width: `${(c.share / max) * 100}%`, background: i === 0 ? 'var(--viz-1)' : 'var(--viz-1-soft)' }}
                initial={{ scaleX: 0 }}
                animate={inView ? { scaleX: 1 } : {}}
                transition={{ duration: 0.9, delay: Math.min(i, 10) * 0.04, ease }}
              />
            </span>
            <span className="text-right font-mono text-xs">{fmt.pct(c.share)}</span>
          </li>
        ))}
      </ul>
      <button
        type="button"
        onClick={() => setAll((v) => !v)}
        className="mt-4 text-sm font-semibold text-accent"
      >
        {all ? 'Show top 10' : `Show all ${conditions.length}`}
      </button>
    </Panel>
  );
}

/* ---------- Tests ---------- */

const TITLES = {
  'H1 Deaths rise with age': 'Deaths rise with age',
  'H1 Deaths differ by age': 'Deaths differ by age',
  'H2 Flu/pneumonia > CLRD': 'Influenza and pneumonia is more common than CLRD',
  'H3 Year (2020-2022)': 'Deaths differ across 2020–2022',
};

const VERDICT = {
  'H1 Deaths rise with age': 'Supported: deaths climb with age in almost every state-year.',
  'H1 Deaths differ by age': 'Supported: age groups differ sharply within each state-year.',
  'H2 Flu/pneumonia > CLRD': 'Supported: higher in 155 of 156 state-years (the other is a tie).',
  'H3 Year (2020-2022)': 'Supported: deaths changed significantly across years within states.',
};

export function TestCards({ tests }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {tests.map((t) => (
        <article key={t.hypothesis + t.test} className="card p-5">
          <p className="font-mono text-[11px] uppercase tracking-widest text-accent">{t.hypothesis.split(' ')[0]}</p>
          <h3 className="mt-1 font-display text-lg font-bold">{TITLES[t.hypothesis] ?? t.hypothesis}</h3>
          <p className="mt-1 text-sm text-muted">
            {t.test} · n = {fmt.int(t.n)}
          </p>
          <dl className="mt-4 grid grid-cols-3 gap-2 border-t border-line pt-3">
            <div>
              <dt className="text-[11px] text-muted">Statistic</dt>
              <dd className="font-mono text-sm">{fmt.num(t.statistic, t.statistic > 1000 ? 0 : 1)}</dd>
            </div>
            <div>
              <dt className="text-[11px] text-muted">p-value</dt>
              <dd className="font-mono text-sm">{fmt.p(t.p)}</dd>
            </div>
            <div>
              <dt className="text-[11px] text-muted">Effect size</dt>
              <dd className="text-sm">{t.effect.replace('rank correlation', 'trend r')}</dd>
            </div>
          </dl>
          <p className="mt-3 text-sm text-pretty">{VERDICT[t.hypothesis]}</p>
        </article>
      ))}
    </div>
  );
}

export function PosthocTables({ agePosthoc, yearPosthoc }) {
  return (
    <div className="grid gap-4">
      <Panel
        title="Each age group vs the next-younger one"
        caption="Holm-corrected. 85+ did not have more deaths than 75–84 because there are 2.7 times as many people aged 75–84; per person, the 85+ rate is 2.75 times higher."
      >
        <DataTable
          caption="Age group follow-up comparisons"
          columns={[
            { key: 'Comparison', label: 'Comparison' },
            { key: 'Older group higher', label: 'Older group had more deaths', num: true, render: (r) => r['Older group higher'].replace('/', ' of ') + ' state-years' },
            { key: 'p (Holm)', label: 'p (Holm)', num: true, render: (r) => fmt.p(Number(r['p (Holm)'])) },
          ]}
          rows={agePosthoc}
        />
      </Panel>
      <Panel title="Year-to-year changes" caption="Holm-corrected Wilcoxon tests on state totals.">
        <DataTable
          caption="Year follow-up comparisons"
          columns={[
            { key: 'Comparison', label: 'Comparison', render: (r) => r.Comparison.replace(' vs ', ' → ') },
            { key: 'Median change', label: 'Median change', num: true, render: (r) => r['Median change'].replace('-', '−') },
            { key: 'States higher in later year', label: 'States that rose', num: true, render: (r) => r['States higher in later year'].replace('/', ' of ') },
            { key: 'p (Holm)', label: 'p (Holm)', num: true, render: (r) => fmt.p(Number(r['p (Holm)'])) },
          ]}
          rows={yearPosthoc}
        />
      </Panel>
    </div>
  );
}
