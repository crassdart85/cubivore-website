import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Solutions from '@/components/Solutions';
import Stats from '@/components/Stats';
import Vision from '@/components/Vision';
import News from '@/components/News';
import Careers from '@/components/Careers';
import Footer from '@/components/Footer';
import BackToTop from '@/components/BackToTop';

export default function Home() {
  return (
    <>
      <Header />
      {/* Offset for fixed header (top-bar ~32px + navbar ~64px) */}
      <div style={{ paddingTop: '96px' }} />
      <main>
        <Hero />
        <Services />
        <Solutions />
        <Stats />
        <Vision />
        <News />
        <Careers />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
