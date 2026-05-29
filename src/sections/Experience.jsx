import React from 'react';
import { Calendar, Briefcase, ChevronRight } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      role: 'Full Stack Developer & Systems Architect',
      company: 'Edvanta Technologies',
      period: 'Dec 2020 – Apr 2026',
      points: [
        'Built an ETL pipeline: Extracted Wikidata content using custom SPARQL queries, transformed files into clean graph-compatible nodes/edges, and loaded payloads into MongoDB for visual rendering.',
        'Redis Caching Framework: Optimized API response times of massive nested JSON datasets by 90% (from 250ms down to 20ms) and compressed memory footprints by 98% (2.5MB to 50KB) via payload compression algorithms before cache entry.',
        'Architected "ThoughtJumper" UI: Formulated Vue.js frontends displaying complex workspaces, multi-panel graph node nodes, and integrated RAG chat widgets. Designed and deployed 20+ frontend elements and full backend routes.',
        'Real-time Collaboration: Designed highly collaborative digital workspaces using WebSockets and Node.js backend streams allowing multi-user graph mutations at sub-100ms sync rates.',
        'Custom Time Tracker Extension: Engineered Vue/Webpack extensions with JWT security layers to track webpage time logs and capture user notes seamlessly.',
        'US BLS Job Analytics: Created full-stack dashboards aggregating large-scale US demographic structures to enable comparative visual analyses.'
      ]
    }
  ];

  return (
    <section
      id="experience"
      style={{
        maxWidth: 1000,
        margin: '0 auto',
        padding: '100px 24px',
        position: 'relative',
        zIndex: 1
      }}
    >
      <div style={{ textAlign: 'center', marginBottom: 60 }}>
        <span style={{ color: 'var(--color-secondary)', fontFamily: 'var(--font-mono)', fontSize: 13, textTransform: 'uppercase', letterSpacing: 1.5 }}>
          Professional Journey
        </span>
        <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.8rem)', fontWeight: 600, marginTop: 8 }}>
          Technical Work History
        </h2>
      </div>

      <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: 40 }}>
        {experiences.map((exp, idx) => (
          <div
            key={idx}
            className="glass-panel"
            style={{
              padding: '40px 32px',
              border: '1px solid rgba(181, 0, 255, 0.15)',
              background: 'rgba(10, 10, 20, 0.35)',
              position: 'relative',
              overflow: 'hidden'
            }}
          >
            {/* Glowing Accent Corner */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                right: 0,
                width: 150,
                height: 150,
                background: 'radial-gradient(circle, rgba(181, 0, 255, 0.08) 0%, rgba(0,0,0,0) 70%)',
                pointerEvents: 'none'
              }}
            />

            {/* Header info */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                flexWrap: 'wrap',
                gap: 16,
                marginBottom: 32,
                borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
                paddingBottom: 24
              }}
            >
              <div>
                <h3 style={{ fontSize: '1.45rem', fontWeight: 600, color: '#ffffff', marginBottom: 6 }}>
                  {exp.role}
                </h3>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--color-primary)', fontSize: '1.05rem', fontWeight: 500 }}>
                  <Briefcase size={16} />
                  <span>{exp.company}</span>
                </div>
              </div>
              
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  fontFamily: 'var(--font-mono)',
                  fontSize: 12,
                  color: 'var(--color-text-muted)',
                  background: 'rgba(255, 255, 255, 0.02)',
                  padding: '6px 12px',
                  borderRadius: 6,
                  border: '1px solid rgba(255, 255, 255, 0.05)'
                }}
              >
                <Calendar size={13} />
                <span>{exp.period}</span>
              </div>
            </div>

            {/* Bullet Points */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {exp.points.map((pt, pIdx) => (
                <div key={pIdx} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                  <div style={{ marginTop: 4, flexShrink: 0, color: 'var(--color-primary)' }}>
                    <ChevronRight size={16} />
                  </div>
                  <p style={{ fontSize: '0.98rem', color: 'var(--color-text-muted)', margin: 0, lineHeight: 1.6 }}>
                    {pt}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
