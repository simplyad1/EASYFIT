import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import IconStrip from './components/IconStrip';
import Amenities from './components/Amenities';
import { Marquee, Gallery } from './components/GalleryMarquee';
import Membership from './components/Membership';
import Trainers from './components/Trainers';
import Location from './components/Location';
import FAQ from './components/FAQ';
import FloatingCTA, { Footer } from './components/FooterCTA';
import { getOpenStatus, type OpenStatus } from './lib/gym';

export default function App() {
  const [status, setStatus] = useState<OpenStatus>(() => getOpenStatus());
  const [ctaVisible, setCtaVisible] = useState(false);

  useEffect(() => {
    const id = setInterval(() => setStatus(getOpenStatus()), 60000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const onScroll = () => setCtaVisible(window.scrollY > window.innerHeight * 0.5);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      <main>
        <Hero status={status} />
        <IconStrip />
        <Amenities />
        <Marquee />
        <Gallery />
        <Membership />
        <Trainers />
        <Location />
        <FAQ />
      </main>
      <Footer />
      <FloatingCTA visible={ctaVisible} />
    </div>
  );
}
