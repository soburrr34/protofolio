import { useEffect, useRef } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';

import Contact from './components/Contact';
import CTA from './components/CTA';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';

export default function App() {
  const vantaRef = useRef(null);
  const vantaEffect = useRef(null);

  // Global scroll reveal
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1 }
    );
    document.querySelectorAll('.reveal, .reveal-right').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Vanta GLOBE — global background for the entire site
  useEffect(() => {
    const initVanta = () => {
          if (window.VANTA && window.VANTA.BIRDS && vantaRef.current && !vantaEffect.current) {
        vantaEffect.current = window.VANTA.BIRDS({
          el: vantaRef.current,
          mouseControls: true,
          touchControls: true,
          gyroControls: false,
          minHeight: 200.00,
          minWidth: 200.00,
          scale: 1.00,
          scaleMobile: 0.75,
          backgroundColor: 0x06090f,
          backgroundAlpha: 1,
          color1: 0x7c3aed,
          color2: 0x2563eb,
          colorMode: 'varianceGradient',
          quantity: 5,
          birdSize: 1.00,
          wingSpan: 30.00,
          speedLimit: 5.00,
          separation: 20.00,
          alignment: 20.00,
          cohesion: 20.00,
        });
      }
    };

    if (window.VANTA) {
      initVanta();
    } else {
      const interval = setInterval(() => {
        if (window.VANTA) {
          initVanta();
          clearInterval(interval);
        }
      }, 100);
      return () => clearInterval(interval);
    }

    return () => {
      if (vantaEffect.current) {
        vantaEffect.current.destroy();
        vantaEffect.current = null;
      }
    };
  }, []);

  return (
    <>
      {/* Fixed full-page Vanta GLOBE background */}
      <div ref={vantaRef} className="vanta-global-bg" />

      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />

      <Contact />
      <CTA />
      <Footer />
      <Chatbot />
    </>
  );
}
