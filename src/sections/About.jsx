import React from 'react';
import { Shield, BrainCircuit, Cpu, Database } from 'lucide-react';

const About = () => {
  const cards = [
    {
      icon: <BrainCircuit size={24} style={{ color: '#00f0ff' }} />,
      title: 'AI Integrations & RAG',
      desc: 'Architecting scalable vector indices, semantic caching layers, and LLM-driven edge agents that optimize latency and costs.'
    },
    {
      icon: <Cpu size={24} style={{ color: '#b500ff' }} />,
      title: 'Distributed Systems',
      desc: 'Designing robust asynchronous message worker queues, event loops, and microservices built to withstand high concurrency workloads.'
    },
    {
      icon: <Database size={24} style={{ color: '#00f0ff' }} />,
      title: 'Full Stack Engineering',
      desc: 'Extensive backgrounds across the MERN and MEVN stacks, transitioned into highly optimized language-agnostic frameworks (Python, FastAPI, Next.js).'
    },
    {
      icon: <Shield size={24} style={{ color: '#b500ff' }} />,
      title: 'Robust Security',
      desc: 'Familiarity with production configurations including JWT, OAuth, fine-grained Row Level Security (RLS), and stripe billing flows.'
    }
  ];

  return (
    <section
      id="about"
      style={{
        maxWidth: 1100,
        margin: '0 auto',
        padding: '120px 24px',
        position: 'relative',
        zIndex: 1
      }}
    >
      <div className="responsive-grid-split-about">
        {/* Core Description Copy */}
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <span style={{ color: 'var(--color-primary)', fontFamily: 'var(--font-mono)', fontSize: 13, textTransform: 'uppercase', letterSpacing: 1.5, marginBottom: 12 }}>
            Engineering Fundamentals
          </span>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 600, marginBottom: 24, lineHeight: 1.2 }}>
            Language Agnostic.<br/>
            Systems Focused.
          </h2>
          <p style={{ fontSize: '1.05rem', marginBottom: 20 }}>
            I am a full-stack engineer with over 5 years of experience building secure, scalable backends and rich interactive interfaces. My technical foundation resides in the Node.js / MERN / MEVN space.
          </p>
          <p style={{ fontSize: '1.05rem', color: 'var(--color-text-muted)', marginBottom: 24 }}>
            In the modern AI era, tools are shifting rapidly. I believe that having a thorough understanding of foundational software design is far more crucial than dedication to a specific programming stack. When core principles of caching, data-indexing, queueing, and asynchronous rendering are solid, adopting new paradigms becomes a matter of design, not learning curves.
          </p>
          <div
            style={{
              padding: '16px 20px',
              borderLeft: '2.5px solid var(--color-secondary)',
              background: 'rgba(181, 0, 255, 0.02)',
              fontStyle: 'italic',
              color: 'var(--color-text-muted)',
              fontSize: '0.98rem'
            }}
          >
            "If your fundamentals and architectural foundations are clear, you can build production-ready software in any environment with total confidence."
          </div>
        </div>

        {/* Feature Cards Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: 20,
            alignContent: 'center',
            marginTop: 20
          }}
        >
          {cards.map((c, idx) => (
            <div
              key={idx}
              className="glass-panel"
              style={{
                padding: 24,
                display: 'flex',
                flexDirection: 'column',
                gap: 16,
                border: '1px solid rgba(255, 255, 255, 0.05)',
                background: 'rgba(10, 10, 20, 0.3)'
              }}
            >
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: '50%',
                  background: 'rgba(255, 255, 255, 0.02)',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  border: '1px solid rgba(255, 255, 255, 0.05)'
                }}
              >
                {c.icon}
              </div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 500 }}>
                {c.title}
              </h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', lineHeight: 1.5 }}>
                {c.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
