import About from '@/components/About';
import Contact from '@/components/Contact';
import Education from '@/components/Education';
import Experience from '@/components/Experience';
import Footer from '@/components/Footer';
import Nav from '@/components/Nav';
import Skills from '@/components/Skills';

export const metadata = {
  title: 'About',
  description:
    'Background, full work history, skills and education for Jared King: data analyst at Lamar University, M.S. in MIS, U.S. Navy veteran.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return (
    <>
      <Nav />
      <main id="main" className="pt-16">
        <About />
        <Experience />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
