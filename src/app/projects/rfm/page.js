import data from '@/data/projects/rfm.json';
import { Block, Footer, Hero, Panel, ProjectHeader } from '@/components/projects/ui';
import { fmt } from '@/components/projects/format';
import Scatter3D from '@/components/projects/Scatter3D';
import {
  Classifier,
  FeatureCards,
  HoldoutChart,
  KChart,
  Pipeline,
  SegmentCards,
  SegmentTable,
  StabilityStrip,
} from '@/components/projects/RfmCharts';

const CODE = 'https://github.com/King3000-data/RFM-Customer-Segmentation-Model';
const PDF = '/docs/rfm-customer-segmentation.pdf';

export const metadata = {
  title: 'RFM Customer Segmentation',
  description:
    'Unsupervised machine learning on 541,909 retail transactions: RFM feature engineering, K-Means clustering, an interactive 3D customer map, and out-of-time validation.',
  alternates: { canonical: '/projects/rfm' },
};

export default function RfmPage() {
  const s = data.summary;
  const champ = data.segments[0];
  const hChamp = data.holdout.segments.find((h) => h.name === 'Champions');
  const hLapsed = data.holdout.segments.find((h) => h.name === 'Lapsed');
  const links = [
    { label: 'Read the report (PDF)', href: PDF, primary: true },
    { label: 'Code on GitHub', href: CODE },
  ];

  return (
    <>
      <ProjectHeader links={[{ label: 'Report', href: PDF }, { label: 'Code', href: CODE, icon: 'github' }]} />
      <main id="main">
        <Hero
          kind="Machine learning · Unsupervised clustering"
          title="RFM customer segmentation with K-Means"
          lede={`Which customers should a UK online retailer reward, re-engage, or stop spending on? I engineered Recency, Frequency and Monetary features from ${fmt.int(s.raw_rows)} transactions, clustered ${fmt.int(s.customers)} customers with K-Means, and tested the segments on 90 days of data the model never saw.`}
          links={links}
          stats={[
            { value: fmt.int(s.customers), label: 'customers clustered' },
            { value: `k = ${s.k}`, label: 'segments, chosen by two criteria' },
            { value: fmt.pct(champ.shareRevenue), label: `of revenue from the ${fmt.pct(champ.shareCustomers)} who are Champions` },
            { value: fmt.pct(hChamp.repeatRate), label: `of Champions bought again on unseen data (Lapsed: ${fmt.pct(hLapsed.repeatRate)})` },
          ]}
        />

        <Block
          id="features"
          index="01"
          eyebrow="Feature engineering"
          title="Three numbers describe every customer"
          intro="RFM is a classic marketing framework: customers who bought recently, buy often and spend a lot are the most valuable. Each customer's purchase history becomes three features."
        >
          <FeatureCards features={data.features} />
        </Block>

        <Block id="pipeline" index="02" eyebrow="Pipeline" title="From raw transactions to validated segments">
          <Pipeline summary={s} />
        </Block>

        <Block
          id="choose-k"
          index="03"
          eyebrow="Model selection"
          title="Choosing the number of clusters"
          intro="K-Means needs k up front. I fit the model for k = 2 to 8 and scored each fit three ways. Hover a point to compare."
        >
          <KChart kSearch={data.kSearch} />
        </Block>

        <Block
          id="map"
          index="04"
          eyebrow="Interactive"
          title="Every customer in R, F, M space"
          intro={`All ${fmt.int(s.customers)} customers, positioned exactly where the model sees them and colored by the segment K-Means assigned.`}
        >
          <Panel>
            <Scatter3D rows={data.customers.rows} scaler={data.scaler} centers={data.centers} segments={data.segments} />
          </Panel>
        </Block>

        <Block
          id="segments"
          index="05"
          eyebrow="Results"
          title="Four segments, four actions"
          intro="Each cluster is named by where its center sits: more or less recent than the average customer, and above or below average on orders and spend."
        >
          <SegmentCards segments={data.segments} />
          <Panel className="mt-4" title="Segment profiles" caption={`Revenue is net of returns (${fmt.gbp(s.net_revenue)} in total). Shares add to 100% before rounding.`}>
            <SegmentTable segments={data.segments} />
          </Panel>
        </Block>

        <Block
          id="try"
          index="06"
          eyebrow="Try the model"
          title="Which segment would a customer fall into?"
          intro="Set a customer's recency, orders and spend. The page applies the trained scaler and assigns the nearest cluster center, which is exactly how K-Means classifies a new point."
        >
          <Classifier scaler={data.scaler} centers={data.centers} segments={data.segments} rows={data.customers.rows} />
        </Block>

        <Block
          id="validation"
          index="07"
          eyebrow="Validation"
          title="Do the segments predict what customers do next?"
          intro={`Clusters always look tidy on the data they were fit on. So I hid the last ${data.holdout.days} days, rebuilt the segments from earlier orders only, and checked what each group actually did.`}
        >
          <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
            <HoldoutChart holdout={data.holdout} segments={data.segments} />
            <div className="grid gap-4">
              <Panel title="Next-quarter revenue">
                <p className="font-display text-5xl font-bold text-gradient">{fmt.pct(hChamp.shareFutureRevenue)}</p>
                <p className="mt-2 text-sm text-muted text-pretty">
                  of revenue in the hidden {data.holdout.days} days came from customers already labeled Champions
                  beforehand, {fmt.int(hChamp.customers)} people out of{' '}
                  {fmt.int(data.holdout.segments.reduce((a, h) => a + h.customers, 0))}.
                </p>
              </Panel>
              <StabilityStrip stability={data.stability} />
            </div>
          </div>
        </Block>

        <Block id="method" index="08" eyebrow="Method & limits" title="How it was built">
          <div className="grid gap-4 md:grid-cols-2">
            <Panel title="Method">
              <ol className="list-decimal space-y-2 pl-5 text-sm leading-relaxed text-pretty">
                <li>Clean: drop lines without a customer ID, duplicates, non-positive prices and non-product lines (postage, fees, manual adjustments). Keep cancellations as returns.</li>
                <li>Features: Recency = days since last order, Frequency = distinct orders, Monetary = spend net of returns. {fmt.int(s.customers_dropped_net_spend_le_0)} customers whose returns cancel out their purchases are left out.</li>
                <li>Scale: log(1 + x), then standardize, so no single feature or giant customer dominates the distance.</li>
                <li>Choose k by silhouette, breaking ties with Davies-Bouldin; fit K-Means with 10 initializations and a fixed seed.</li>
                <li>Validate out of time (90-day holdout) and with 30 bootstrap refits.</li>
              </ol>
            </Panel>
            <Panel title="Limits">
              <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-pretty">
                <li>One year of data, so a customer whose history began before December 2010 can look new.</li>
                <li>A silhouette near 0.34 means the segments are useful bands on a continuum rather than sharply separated groups, which is normal for customer data.</li>
                <li>Data: Daqing Chen, Online Retail (2015), UCI Machine Learning Repository, CC BY 4.0.</li>
              </ul>
            </Panel>
          </div>
        </Block>
      </main>
      <Footer source="python -m rfm_segmentation.pipeline --export-json" />
    </>
  );
}
