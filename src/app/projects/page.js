import Footer from '@/components/Footer';
import LiveBackground from '@/components/LiveBackground';
import Nav from '@/components/Nav';
import Work from '@/components/Work';

export const metadata = {
  title: 'Projects',
  description:
    'Data Workbench, RFM customer segmentation, COVID-19 mortality statistics, the Vantrel commerce apps and Slate CRM portals: what each does, how it was built, with demos and code.',
  alternates: { canonical: '/projects' },
};

export default function ProjectsPage() {
  return (
    <>
      <LiveBackground />
      <Nav />
      <main id="main" className="pt-16">
        <Work level={1} />
      </main>
      <Footer />
    </>
  );
}
