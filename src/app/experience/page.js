import Contact from '@/components/Contact';
import Education from '@/components/Education';
import Experience from '@/components/Experience';
import Footer from '@/components/Footer';
import LiveBackground from '@/components/LiveBackground';
import Nav from '@/components/Nav';

export const metadata = {
  title: 'Experience',
  description:
    'Work history for Jared King: Enrollment Management Data Analyst at Lamar University since 2024, and four years in the U.S. Navy as an Aviation Boatswain’s Mate (Fuels). Plus education.',
  alternates: { canonical: '/experience' },
};

export default function ExperiencePage() {
  return (
    <>
      <LiveBackground />
      <Nav />
      <main id="main" className="pt-16">
        <Experience level={1} />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
