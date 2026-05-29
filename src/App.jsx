import React, { useEffect } from 'react';
import Lenis from 'lenis';

// Components
import Navbar from './components/Navbar';
import ParticleBackground from './components/ParticleBackground';
import CustomCursor from './components/CustomCursor';
import CommandConsole from './components/CommandConsole';

// Sections
import Hero from './sections/Hero';
import About from './sections/About';
import Experience from './sections/Experience';
import Projects from './sections/Projects';
import Contact from './sections/Contact';

function App() {
  // Initialize Lenis smooth scroll engine
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Custom liquid easing curve
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.0
    });

    window.lenis = lenis;

    const raf = (time) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };

    requestAnimationFrame(raf);

    return () => {
      window.lenis = null;
      lenis.destroy();
    };
  }, []);

  return (
    <>
      {/* Immersive background stars and connected node web */}
      <ParticleBackground />

      {/* Modern custom pointer trail */}
      <CustomCursor />

      {/* Global Glow Gradients */}
      <div className="ambient-glow-1" />
      <div className="ambient-glow-2" />

      {/* Main UI elements */}
      <Navbar />

      <main style={{ position: 'relative', zIndex: 1 }}>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Contact />
      </main>

      {/* Holographic AI Interactive Terminal overlay */}
      <CommandConsole />
    </>
  );
}

export default App;
