import React from 'react';
import { Mail, Linkedin, Github } from 'lucide-react';
import MagneticButton from '../components/MagneticButton';

const Contact = () => {
  const socials = [
    { icon: <Mail size={20} />, label: 'Email', value: 'pk2psp@gmail.com', url: 'mailto:pk2psp@gmail.com' },
    { icon: <Linkedin size={20} />, label: 'LinkedIn', value: 'linkedin.com/in/pkkarn', url: 'https://linkedin.com/in/pkkarn' },
    { icon: <Github size={20} />, label: 'GitHub', value: 'github.com/pkkarn', url: 'https://github.com/pkkarn' }
  ];

  return (
    <section
      id="contact"
      style={{
        maxWidth: 760,
        margin: '0 auto',
        padding: '100px 24px 160px 24px',
        position: 'relative',
        zIndex: 1,
        textAlign: 'center'
      }}
    >
      <div style={{ marginBottom: 44 }}>
        <span style={{ color: 'var(--color-primary)', fontFamily: 'var(--font-mono)', fontSize: 13, textTransform: 'uppercase', letterSpacing: 1.5 }}>
          Get In Touch
        </span>
        <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.8rem)', fontWeight: 600, marginTop: 8, marginBottom: 16 }}>
          Let's Build Something Great
        </h2>
        <p style={{ fontSize: '1.05rem', color: 'var(--color-text-muted)', maxWidth: 540, margin: '0 auto', lineHeight: 1.6 }}>
          Whether you want to build a highly optimized server architecture, talk about event-driven vector structures, or collaborate on a dynamic AI integration project, my channels are open.
        </p>
      </div>

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
          maxWidth: 440,
          margin: '0 auto'
        }}
      >
        {socials.map((s, idx) => (
          <a
            key={idx}
            href={s.url}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-panel"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 20,
              padding: '18px 24px',
              border: '1px solid rgba(255, 255, 255, 0.05)',
              background: 'rgba(10, 10, 20, 0.25)',
              transition: 'all 0.3s',
              textAlign: 'left'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'var(--color-primary)';
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 240, 255, 0.08)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.05)';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            <div
              style={{
                color: 'var(--color-primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'rgba(0, 240, 255, 0.05)',
                width: 44,
                height: 44,
                borderRadius: '50%',
                border: '1px solid rgba(0, 240, 255, 0.1)'
              }}
            >
              {s.icon}
            </div>
            <div>
              <span style={{ fontSize: 11, color: 'var(--color-text-muted)', display: 'block', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 2 }}>
                {s.label}
              </span>
              <strong style={{ fontSize: '14px', color: '#ffffff', fontWeight: 500 }}>
                {s.value}
              </strong>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};

export default Contact;
