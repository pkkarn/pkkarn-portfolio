import React, { useState, useEffect } from 'react';
import { Terminal, Menu, X } from 'lucide-react';
import MagneticButton from './MagneticButton';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const navLinks = [
    { label: 'Home', id: 'hero' },
    { label: 'About', id: 'about' },
    { label: 'Experience', id: 'experience' },
    { label: 'Projects', id: 'projects' },
    { label: 'Contact', id: 'contact' }
  ];

  // Track scrolling to modify navbar transparency and active links
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);

      // Section intersection observer logic
      const scrollPos = window.scrollY + 120;
      for (const link of navLinks) {
        const el = document.getElementById(link.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(link.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    setIsMobileOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const openConsole = () => {
    setIsMobileOpen(false);
    const trigger = document.getElementById('console-trigger');
    if (trigger) trigger.click();
  };

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: isScrolled ? '14px 24px' : '24px 24px',
        background: isScrolled || isMobileOpen ? 'rgba(5, 5, 8, 0.85)' : 'transparent',
        backdropFilter: isScrolled || isMobileOpen ? 'blur(16px)' : 'none',
        WebkitBackdropFilter: isScrolled || isMobileOpen ? 'blur(16px)' : 'none',
        borderBottom: isScrolled || isMobileOpen ? '1px solid rgba(0, 240, 255, 0.1)' : '1px solid transparent',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        transition: 'padding 0.3s cubic-bezier(0.25, 0.8, 0.25, 1), background-color 0.3s, border-color 0.3s'
      }}
    >
      {/* Brand Logo */}
      <a
        href="#hero"
        onClick={(e) => handleLinkClick(e, 'hero')}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          fontFamily: 'var(--font-display)',
          fontWeight: 700,
          fontSize: 16,
          letterSpacing: 0.5,
          color: '#ffffff'
        }}
      >
        <div
          style={{
            width: 28,
            height: 28,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            fontSize: 11,
            fontWeight: 800,
            color: '#050508'
          }}
        >
          PK
        </div>
        <span style={{ fontSize: '14px' }}>Prashant Kumar</span>
      </a>

      {/* Nav Actions (Desktop + Mobile Hamburger Wrapper) */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        
        {/* Desktop Links (Handled by CSS media queries) */}
        <ul className="nav-links-desktop">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <li key={link.id}>
                <MagneticButton range={30} speed={0.2}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => handleLinkClick(e, link.id)}
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: 13,
                      fontWeight: 500,
                      color: isActive ? 'var(--color-primary)' : 'var(--color-text-muted)',
                      textShadow: isActive ? '0 0 8px rgba(0, 240, 255, 0.3)' : 'none',
                      transition: 'color 0.2s, text-shadow 0.2s',
                      padding: '6px 4px'
                    }}
                    onMouseEnter={(e) => {
                      if (!isActive) e.currentTarget.style.color = '#ffffff';
                    }}
                    onMouseLeave={(e) => {
                      if (!isActive) e.currentTarget.style.color = 'var(--color-text-muted)';
                    }}
                  >
                    {link.label}
                  </a>
                </MagneticButton>
              </li>
            );
          })}
        </ul>

        {/* Floating Quick CLI Trigger */}
        <button
          onClick={openConsole}
          className="glass-panel"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            padding: '6px 12px',
            borderRadius: 6,
            fontSize: 12,
            fontFamily: 'var(--font-mono)',
            color: '#00f0ff',
            border: '1px solid rgba(0, 240, 255, 0.2)',
            background: 'rgba(0, 240, 255, 0.03)',
            cursor: 'pointer',
            transition: 'all 0.2s'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(0, 240, 255, 0.1)';
            e.currentTarget.style.borderColor = '#00f0ff';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'rgba(0, 240, 255, 0.03)';
            e.currentTarget.style.borderColor = 'rgba(0, 240, 255, 0.2)';
          }}
        >
          <Terminal size={12} />
          <span>Console</span>
        </button>

        {/* Mobile Hamburger toggle */}
        <button
          className="mobile-menu-toggle"
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          aria-label="Toggle Mobile Navigation Menu"
        >
          {isMobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Drawer Dropdown Links */}
      <ul className={`nav-links-mobile ${isMobileOpen ? 'active' : ''}`}>
        {navLinks.map((link) => {
          const isActive = activeSection === link.id;
          return (
            <li key={link.id} style={{ width: '100%' }}>
              <a
                href={`#${link.id}`}
                onClick={(e) => handleLinkClick(e, link.id)}
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: 15,
                  fontWeight: 500,
                  color: isActive ? 'var(--color-primary)' : 'var(--color-text-muted)',
                  display: 'block',
                  padding: '8px 0',
                  borderBottom: '1px solid rgba(255,255,255,0.03)'
                }}
              >
                {link.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default Navbar;
