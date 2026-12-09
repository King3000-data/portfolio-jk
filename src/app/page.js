import Contact from '@/components/Contact';
import Experience from '@/components/Experience';
import FeaturedTeaser from '@/components/FeaturedTeaser';
import Footer from '@/components/Footer';
import Hero from '@/components/Hero';
import LiveBackground from '@/components/LiveBackground';
import Nav from '@/components/Nav';
import Services from '@/components/Services';
import Stats from '@/components/Stats';

// Home: who Jared is, what he does, his best project, his path, and how to reach him.
export default function Home() {
  return (
    <>
      <LiveBackground />
      <Nav />
      <main id="main">
        <Hero />
        <Stats />
        <Services />
        <FeaturedTeaser />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
