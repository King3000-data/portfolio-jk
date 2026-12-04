import About from '@/components/About';
import CommandMenu from '@/components/CommandMenu';
import Contact from '@/components/Contact';
import Education from '@/components/Education';
import Experience from '@/components/Experience';
import Footer from '@/components/Footer';
import Hero from '@/components/Hero';
import LiveBackground from '@/components/LiveBackground';
import Nav from '@/components/Nav';
import Projects from '@/components/Projects';
import Skills from '@/components/Skills';
import Spotlight from '@/components/Spotlight';
import Stats from '@/components/Stats';

export default function Home() {
  return (
    <>
      <LiveBackground />
      <Nav />
      <Spotlight />
      <CommandMenu />
      <main id="main">
        <Hero />
        <Stats />
        <Projects />
        <Experience />
        <About />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
