import React, { useState } from 'react';
import { Mail, Linkedin, Github, Send, MessageSquare } from 'lucide-react';
import MagneticButton from '../components/MagneticButton';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('sending');
    
    // Simulate sending
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
    }, 1500);
  };

  const socials = [
    { icon: <Mail size={18} />, label: 'Email', value: 'pk2psp@gmail.com', url: 'mailto:pk2psp@gmail.com' },
    { icon: <Linkedin size={18} />, label: 'LinkedIn', value: 'linkedin.com/in/pkkarn', url: 'https://linkedin.com/in/pkkarn' },
    { icon: <Github size={18} />, label: 'GitHub', value: 'github.com/pkkarn', url: 'https://github.com/pkkarn' }
  ];

  return (
    <section
      id="contact"
      style={{
        maxWidth: 1000,
        margin: '0 auto',
        padding: '100px 24px 140px 24px',
        position: 'relative',
        zIndex: 1
      }}
    >
      <div style={{ textAlign: 'center', marginBottom: 60 }}>
        <span style={{ color: 'var(--color-primary)', fontFamily: 'var(--font-mono)', fontSize: 13, textTransform: 'uppercase', letterSpacing: 1.5 }}>
          Get In Touch
        </span>
        <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.8rem)', fontWeight: 600, marginTop: 8 }}>
          Let's Build Something Great
        </h2>
      </div>

      <div className="responsive-grid-split">
        {/* Direct Channels */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24, justifyContent: 'center' }}>
          <p style={{ fontSize: '1.05rem', color: 'var(--color-text-muted)', marginBottom: 12 }}>
            Whether you want to build a highly optimized server architecture, talk about event-driven vector structures, or collaborate on a dynamic AI integration project, my channels are open.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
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
                  gap: 16,
                  padding: '16px 20px',
                  border: '1px solid rgba(255, 255, 255, 0.05)',
                  background: 'rgba(10, 10, 20, 0.25)',
                  transition: 'all 0.3s'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--color-primary)';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.05)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <div
                  style={{
                    color: 'var(--color-primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  {s.icon}
                </div>
                <div>
                  <span style={{ fontSize: 11, color: 'var(--color-text-muted)', display: 'block', fontFamily: 'var(--font-mono)' }}>
                    {s.label}
                  </span>
                  <strong style={{ fontSize: 13, color: '#ffffff' }}>
                    {s.value}
                  </strong>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Contact Form Panel */}
        <div
          className="glass-panel"
          style={{
            padding: 32,
            border: '1px solid rgba(181, 0, 255, 0.15)',
            background: 'rgba(10, 10, 20, 0.3)'
          }}
        >
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div className="grid-2-to-1">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <label style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--color-text-muted)' }}>Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Your Name"
                  style={{
                    padding: '12px 16px',
                    borderRadius: 6,
                    background: 'rgba(255, 255, 255, 0.02)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    outline: 'none',
                    color: '#ffffff',
                    fontSize: 13,
                    transition: 'border-color 0.2s'
                  }}
                  onFocus={(e) => e.target.style.borderColor = 'var(--color-primary)'}
                  onBlur={(e) => e.target.style.borderColor = 'rgba(255, 255, 255, 0.08)'}
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <label style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--color-text-muted)' }}>Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="name@company.com"
                  style={{
                    padding: '12px 16px',
                    borderRadius: 6,
                    background: 'rgba(255, 255, 255, 0.02)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    outline: 'none',
                    color: '#ffffff',
                    fontSize: 13,
                    transition: 'border-color 0.2s'
                  }}
                  onFocus={(e) => e.target.style.borderColor = 'var(--color-primary)'}
                  onBlur={(e) => e.target.style.borderColor = 'rgba(255, 255, 255, 0.08)'}
                />
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <label style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--color-text-muted)' }}>Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={4}
                placeholder="Describe your project or scope of work..."
                style={{
                  padding: '12px 16px',
                  borderRadius: 6,
                  background: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  outline: 'none',
                  color: '#ffffff',
                  fontSize: 13,
                  resize: 'none',
                  transition: 'border-color 0.2s'
                }}
                onFocus={(e) => e.target.style.borderColor = 'var(--color-primary)'}
                onBlur={(e) => e.target.style.borderColor = 'rgba(255, 255, 255, 0.08)'}
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
              <div>
                {status === 'success' && (
                  <span style={{ fontSize: 13, color: '#00f0ff', display: 'flex', alignItems: 'center', gap: 6 }}>
                    <MessageSquare size={14} /> Message dispatched successfully.
                  </span>
                )}
              </div>
              
              <MagneticButton>
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="glass-panel"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '12px 24px',
                    borderRadius: 6,
                    fontSize: 13,
                    fontWeight: 500,
                    border: '1px solid rgba(181, 0, 255, 0.4)',
                    color: '#ffffff',
                    background: 'rgba(181, 0, 255, 0.05)',
                    cursor: 'pointer',
                    transition: 'all 0.3s'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(181, 0, 255, 0.15)';
                    e.currentTarget.style.boxShadow = '0 0 15px rgba(181, 0, 255, 0.2)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(181, 0, 255, 0.05)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  <span>{status === 'sending' ? 'Transmitting...' : 'Send Message'}</span>
                  <Send size={14} />
                </button>
              </MagneticButton>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
