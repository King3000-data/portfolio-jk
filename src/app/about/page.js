import About from '@/components/About';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import LiveBackground from '@/components/LiveBackground';
import Nav from '@/components/Nav';
import Skills from '@/components/Skills';

export const metadata = {
  title: 'About',
  description:
    'Background and skills for Jared King: data analyst at Lamar University, M.S. in MIS, U.S. Navy veteran.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return (
    <>
      <LiveBackground />
      <Nav />
      <main id="main" className="pt-16">
        <About />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
