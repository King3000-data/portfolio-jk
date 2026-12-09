import Contact from '@/components/Contact';
import Explore from '@/components/Explore';
import FeaturedTeaser from '@/components/FeaturedTeaser';
import Footer from '@/components/Footer';
import Hero from '@/components/Hero';
import LiveBackground from '@/components/LiveBackground';
import Nav from '@/components/Nav';
import Services from '@/components/Services';
import Stats from '@/components/Stats';

// Home: who Jared is, what he does, his best project and how to reach him. Projects, Experience and About have their own pages.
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
        <Explore />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
