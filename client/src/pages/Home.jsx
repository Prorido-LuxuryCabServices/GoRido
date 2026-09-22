import React, { useState, useEffect, useRef } from 'react';
import ExperienceWorld from '../components/3d/ExperienceWorld';
import OverlayHUD from '../components/3d/OverlayHUD';
import CustomCursor from '../components/3d/CustomCursor';
import SEO from '../components/SEO';
import Lenis from 'lenis';

const Home = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeCategory, setActiveCategory] = useState('sedan');
  const [activeHotspot, setActiveHotspot] = useState(null);
  const scrollContainerRef = useRef(null);

  // Initialize Lenis Smooth Scrolling for ultra-fluid 60fps camera movement
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    const handleScroll = () => {
      const scrollY = window.scrollY || window.pageYOffset;
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        const progress = Math.max(0, Math.min(1, scrollY / totalScroll));
        setScrollProgress(progress);
      }
    };

    lenis.on('scroll', handleScroll);

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'AutoRental',
    name: 'GoRido 3D Luxury Chauffeur Mobility',
    image: 'https://gorido.in/favicon.svg',
    url: 'https://gorido.in',
    telephone: '+919873041678',
    priceRange: '₹',
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'IN',
    },
    description:
      'GoRido offers premier chauffeur-driven luxury mobility, airport transfers, and outstation cabs across India.',
  };

  return (
    <div className="relative bg-[#030712] text-white overflow-x-hidden select-none">
      <CustomCursor />
      <SEO
        title="GoRido | Premium 3D Chauffeur-Driven Mobility & Airport Transfers"
        description="Experience luxury chauffeur mobility with GoRido. 3D automotive showroom, airport transfers, and pan-India outstation journeys with verified drivers."
        schema={schema}
      />

      {/* 1. Full-Screen Continuous 3D WebGL World Engine (Fixed Sticky Canvas) */}
      <ExperienceWorld
        scrollProgress={scrollProgress}
        activeCategory={activeCategory}
        activeHotspot={activeHotspot}
        onSelectHotspot={setActiveHotspot}
      />

      {/* 2. Spatial HUD Layer (Floating Spatial Typography & Concierge UI) */}
      <OverlayHUD
        scrollProgress={scrollProgress}
        activeCategory={activeCategory}
        onChangeCategory={setActiveCategory}
      />

      {/* 3. Virtual Scroll Track to Drive Continuous 3D World Animation */}
      <div ref={scrollContainerRef} className="relative z-0 min-h-[500vh] pointer-events-none" aria-hidden="true" />

      {/* 4. Semantic Crawlable SEO Content for Search Engines */}
      <section className="sr-only" aria-label="GoRido Chauffeur Mobility Information">
        <h2>Premium Chauffeur-Driven Car Rental in India</h2>
        <p>
          GoRido provides verified chauffeur-driven cars including Sedans (Dzire, Etios), SUVs (Ertiga, Carens),
          Luxury Sedans (Mercedes-Benz, BMW), and Executive Group Vans (Force Urbania) for Airport Transfers,
          Intercity Travel, and Hourly City Rentals across 100+ cities in India.
        </p>
      </section>
    </div>
  );
};

export default Home;
