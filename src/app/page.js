import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import Hero from '@/components/Hero';
import Journey from '@/components/Journey';
import Nav from '@/components/Nav';
import Work from '@/components/Work';

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <Work />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
