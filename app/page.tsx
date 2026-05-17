'use client';

import { useEffect } from 'react';
import Navbar from '@/components/ui/Navbar';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';

import Menu from '@/components/sections/Menu';
import Gallery from '@/components/sections/Gallery';
import Experience from '@/components/sections/Experience';
import Location from '@/components/sections/Location';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import DividerPattern from '@/components/ui/DividerPattern';

export default function Home() {
  // Native scroll + GSAP ScrollTrigger (no Lenis — native is smoother on touchpad)
  useEffect(() => {
    (async () => {
      try {
        const gsapModule = await import('gsap');
        const { ScrollTrigger } = await import('gsap/ScrollTrigger');
        const gsap = gsapModule.default;
        gsap.registerPlugin(ScrollTrigger);
        gsap.ticker.lagSmoothing(0);
        ScrollTrigger.refresh();
      } catch {
        // GSAP optional
      }
    })();
  }, []);

  return (
    <main>
      <Navbar />

      <Hero />

      <DividerPattern className="bg-near-black" />

      <About />

      <DividerPattern />

      <Menu />

      <DividerPattern />

      <Gallery />

      <DividerPattern />

      <Experience />

      <DividerPattern className="bg-[#111111]" />

      <Location />

      <DividerPattern />

      <Contact />

      <Footer />
    </main>
  );
}
