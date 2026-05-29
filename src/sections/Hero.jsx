import React, { useEffect, useState } from 'react';
import { ArrowDown, Sparkles, Terminal } from 'lucide-react';
import MagneticButton from '../components/MagneticButton';

const Hero = () => {
  const [typedText, setTypedText] = useState('');
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const roles = [
    'Language-Agnostic Systems Engineer',
    'AI-Native Architect',
    'Full-Stack Developer (MERN / FastAPI)'
  ];

  // Micro-typewriter loop for active role headers
  useEffect(() => {
    if (subIndex === roles[index].length + 1 && !isDeleting) {
      const timeout = setTimeout(() => setIsDeleting(true), 2500);
      return () => clearTimeout(timeout);
    }

    if (subIndex === 0 && isDeleting) {
      setIsDeleting(false);
      setIndex((prev) => (prev + 1) % roles.length);
      return;
    }

    const timeout = setTimeout(() => {
      setTypedText(roles[index].substring(0, subIndex + (isDeleting ? -1 : 1)));
      setSubIndex((prev) => prev + (isDeleting ? -1 : 1));
    }, isDeleting ? 30 : 65);

    return () => clearTimeout(timeout);
  }, [subIndex, isDeleting, index]);

  const scrollToProjects = (e) => {
    e.preventDefault();
    const target = document.getElementById('projects');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const openConsole = () => {
    const trigger = document.getElementById('console-trigger');
    if (trigger) trigger.click();
  };

  return (
    <section
      id="hero"
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '0 24px',
        position: 'relative',
        zIndex: 1,
        textAlign: 'center'
      }}
    >
      {/* Visual Overlay Tag */}
      <div
        className="glass-panel"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 8,
          padding: '6px 14px',
          borderRadius: 20,
          fontSize: 12,
          fontFamily: 'var(--font-mono)',
          color: '#00f0ff',
          marginBottom: 24,
          border: '1px solid rgba(0, 240, 255, 0.25)'
        }}
      >
        <Sparkles size={12} />
        <span>AI-Native Engineering Era</span>
      </div>

      <h1
        style={{
          fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
          fontWeight: 700,
          lineHeight: 1.1,
          letterSpacing: '-0.03em',
          marginBottom: 16
        }}
      >
        Prashant Kumar
      </h1>

      <div
        style={{
          height: 36,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: 32
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 'clamp(1rem, 2vw, 1.35rem)',
            color: 'var(--color-primary)',
            textShadow: '0 0 10px rgba(0, 240, 255, 0.3)',
            fontWeight: 500
          }}
        >
          {typedText}
        </span>
        <span
          style={{
            display: 'inline-block',
            width: 2,
            height: '1.2em',
            backgroundColor: 'var(--color-primary)',
            marginLeft: 4,
            animation: 'blink 0.8s infinite'
          }}
        />
      </div>

      <p
        style={{
          maxWidth: 620,
          fontSize: 'clamp(0.95rem, 1.5vw, 1.1rem)',
          marginBottom: 44,
          color: 'var(--color-text-muted)'
        }}
      >
        A systems developer with over 5 years of experience building robust backends, real-time architectures, and SaaS engines. Leveraging clear fundamentals to design production software across any language or ecosystem.
      </p>

      {/* Hero Interactive CTAs */}
      <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', justifyContent: 'center', marginBottom: 60 }}>
        <MagneticButton>
          <a
            href="#projects"
            onClick={scrollToProjects}
            className="glass-panel"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '14px 28px',
              borderRadius: 8,
              fontSize: 14,
              fontWeight: 500,
              backgroundColor: 'rgba(0, 240, 255, 0.08)',
              border: '1px solid rgba(0, 240, 255, 0.4)',
              color: '#ffffff',
              cursor: 'pointer',
              boxShadow: '0 4px 15px rgba(0, 240, 255, 0.1)',
              transition: 'all 0.3s'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(0, 240, 255, 0.18)';
              e.currentTarget.style.boxShadow = '0 4px 25px rgba(0, 240, 255, 0.25)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(0, 240, 255, 0.08)';
              e.currentTarget.style.boxShadow = '0 4px 15px rgba(0, 240, 255, 0.1)';
            }}
          >
            Explore Systems
            <ArrowDown size={15} />
          </a>
        </MagneticButton>

        <MagneticButton>
          <button
            onClick={openConsole}
            className="glass-panel"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '14px 28px',
              borderRadius: 8,
              fontSize: 14,
              fontWeight: 500,
              border: '1px solid rgba(181, 0, 255, 0.35)',
              color: 'var(--color-text-main)',
              cursor: 'pointer',
              background: 'transparent',
              transition: 'all 0.3s'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#b500ff';
              e.currentTarget.style.backgroundColor = 'rgba(181, 0, 255, 0.05)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'rgba(181, 0, 255, 0.35)';
              e.currentTarget.style.backgroundColor = 'transparent';
            }}
          >
            <Terminal size={15} />
            <span>Launch CLI</span>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 10,
                opacity: 0.5,
                background: 'rgba(255,255,255,0.1)',
                padding: '2px 5px',
                borderRadius: 3,
                marginLeft: 4
              }}
            >
              ⌘K
            </span>
          </button>
        </MagneticButton>
      </div>

      {/* Blink Animation inside component */}
      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}</style>
    </section>
  );
};

export default Hero;
