import React from 'react';
import { Github, Youtube, Database, ArrowUpRight, Cpu, Layers, ExternalLink } from 'lucide-react';
import MagneticButton from '../components/MagneticButton';

const Projects = () => {
  const projects = [
    {
      title: 'Enterprise Event-Driven RAG Backend',
      type: 'AI System / Python & FastAPI',
      github: 'https://github.com/pkkarn/logchit-python-rag-backend',
      youtube: null,
      description: 'A production-grade Retrieval-Augmented Generation (RAG) backend engineered to index massive document corpora, optimize LLM token costs, and guarantee sub-second vector search query operations.',
      highlights: [
        'Dual-Database Bridge: Uses Pinecone strictly as a vector indexing lookup layer and stores heavy metadata/raw text in Supabase PostgreSQL, reducing Pinecone memory costs by 80%.',
        'Asynchronous Queueing: Integrates AWS SQS to queue background indexing tasks, executing ingestion worker threads off the main network request loop.',
        'Semantic Caching: Employs Upstash Vector queries to cache identical semantic questions, bypassing downstream OpenAI LLM request calls completely.'
      ],
      tech: ['Python', 'FastAPI', 'Pinecone', 'Supabase (PostgreSQL)', 'AWS SQS', 'Upstash Redis'],
      visualType: 'rag'
    },
    {
      title: 'Karma Yog Chrome Extension',
      type: 'Production SaaS / Chrome MV3',
      github: null,
      youtube: 'https://www.youtube.com/watch?v=tH21ZOAsBXM',
      description: 'A robust, commercial browser extension that evaluates user-submitted webpage answers, manages state natively, and monitors accounts through integrated payment channels.',
      highlights: [
        'Serverless Architecture: Hosted fully on Supabase with zero intermediate backend APIs, utilizing custom Row Level Security (RLS) policies.',
        'DB-Level OpenAI Pipelines: Evaluates user submissions via Supabase Edge Functions with OpenAI API pipelines triggered natively inside the database lifecycle.',
        'SaaS Integrations: Features complete Stripe customer portal cycles to validate subscription tiers and verify payment states dynamically.'
      ],
      tech: ['React', 'Vite', 'Chrome API', 'Supabase Auth', 'Edge Functions', 'Stripe', 'OpenAI API'],
      visualType: 'extension'
    }
  ];

  return (
    <section
      id="projects"
      style={{
        maxWidth: 1150,
        margin: '0 auto',
        padding: '120px 24px',
        position: 'relative',
        zIndex: 1
      }}
    >
      <div style={{ textAlign: 'center', marginBottom: 70 }}>
        <span style={{ color: 'var(--color-primary)', fontFamily: 'var(--font-mono)', fontSize: 13, textTransform: 'uppercase', letterSpacing: 1.5 }}>
          Engineering Artifacts
        </span>
        <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.8rem)', fontWeight: 600, marginTop: 8 }}>
          Scale & AI Case Studies
        </h2>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 80 }}>
        {projects.map((proj, idx) => (
          <div
            key={idx}
            className="responsive-grid-split"
            style={{ alignItems: 'center' }}
          >
            {/* Visual Architecture Representation */}
            <div
              className="glass-panel"
              style={{
                height: 340,
                borderRadius: 16,
                border: '1px solid rgba(0, 240, 255, 0.15)',
                background: 'rgba(8, 8, 16, 0.55)',
                position: 'relative',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                overflow: 'hidden',
                order: idx % 2 === 0 ? 0 : 1
              }}
            >
              {/* Background ambient gradient */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: idx % 2 === 0
                    ? 'radial-gradient(circle at 30% 30%, rgba(0, 240, 255, 0.08) 0%, rgba(0,0,0,0) 60%)'
                    : 'radial-gradient(circle at 70% 70%, rgba(181, 0, 255, 0.08) 0%, rgba(0,0,0,0) 60%)',
                  pointerEvents: 'none'
                }}
              />

              {/* RAG Visual Blueprint */}
              {proj.visualType === 'rag' && (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, width: '90%', padding: 20 }}>
                  <div style={{ display: 'flex', gap: 12, width: '100%', justifyContent: 'space-between', position: 'relative' }}>
                    
                    {/* Node 1 */}
                    <div style={{ flex: 1, padding: '12px 6px', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 8, background: 'rgba(255,255,255,0.02)', textAlign: 'center' }}>
                      <span style={{ fontSize: 10, color: 'var(--color-text-muted)', fontFamily: 'var(--font-mono)', display: 'block', marginBottom: 4 }}>01 Ingestion</span>
                      <strong style={{ fontSize: 11, color: '#ffffff' }}>FastAPI Endpoint</strong>
                    </div>

                    <div style={{ alignSelf: 'center', color: '#00f0ff', fontSize: 12 }}>→</div>

                    {/* Node 2 */}
                    <div style={{ flex: 1, padding: '12px 6px', border: '1px solid rgba(0,240,255,0.2)', borderRadius: 8, background: 'rgba(0,240,255,0.02)', textAlign: 'center' }}>
                      <span style={{ fontSize: 10, color: '#00f0ff', fontFamily: 'var(--font-mono)', display: 'block', marginBottom: 4 }}>02 Queue</span>
                      <strong style={{ fontSize: 11, color: '#ffffff' }}>AWS SQS Broker</strong>
                    </div>

                    <div style={{ alignSelf: 'center', color: '#00f0ff', fontSize: 12 }}>→</div>

                    {/* Node 3 */}
                    <div style={{ flex: 1, padding: '12px 6px', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 8, background: 'rgba(255,255,255,0.02)', textAlign: 'center' }}>
                      <span style={{ fontSize: 10, color: 'var(--color-text-muted)', fontFamily: 'var(--font-mono)', display: 'block', marginBottom: 4 }}>03 Indexing</span>
                      <strong style={{ fontSize: 11, color: '#ffffff' }}>Worker Thread</strong>
                    </div>
                  </div>

                  {/* Caching arrow flow down */}
                  <div style={{ color: 'var(--color-secondary)', fontSize: 14 }}>↓ Dual Index Routing & Semantic Caching</div>

                  <div style={{ display: 'flex', gap: 8, width: '100%', justifyContent: 'center', flexWrap: 'wrap' }}>
                    <div style={{ padding: '8px 10px', border: '1px solid rgba(0,240,255,0.2)', borderRadius: 8, background: 'rgba(0,240,255,0.02)', textAlign: 'center', flex: '1 1 90px', maxWidth: '120px' }}>
                      <span style={{ fontSize: 9, color: '#00f0ff', fontFamily: 'var(--font-mono)', display: 'block' }}>Upstash Cache</span>
                      <span style={{ fontSize: 8, color: 'var(--color-text-muted)' }}>Semantic Vector</span>
                    </div>
                    
                    <div style={{ padding: '8px 10px', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 8, background: 'rgba(255,255,255,0.01)', textAlign: 'center', flex: '1 1 90px', maxWidth: '120px' }}>
                      <span style={{ fontSize: 9, color: '#ffffff', fontFamily: 'var(--font-mono)', display: 'block' }}>Pinecone Index</span>
                      <span style={{ fontSize: 8, color: 'var(--color-text-muted)' }}>Compressed Routing</span>
                    </div>

                    <div style={{ padding: '8px 10px', border: '1px solid rgba(181,0,255,0.2)', borderRadius: 8, background: 'rgba(181,0,255,0.02)', textAlign: 'center', flex: '1 1 90px', maxWidth: '120px' }}>
                      <span style={{ fontSize: 9, color: '#b500ff', fontFamily: 'var(--font-mono)', display: 'block' }}>Supabase Postgres</span>
                      <span style={{ fontSize: 8, color: 'var(--color-text-muted)' }}>Relational Metas</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Extension Visual Blueprint */}
              {proj.visualType === 'extension' && (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18, width: '90%', padding: 20 }}>
                  <div style={{ position: 'relative', width: '280px', height: '150px', border: '1.5px solid rgba(181,0,255,0.25)', borderRadius: 10, padding: 14, background: 'rgba(8,8,16,0.8)', boxShadow: '0 8px 24px rgba(181,0,255,0.08)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: 6, marginBottom: 10 }}>
                      <span style={{ fontSize: 10, fontFamily: 'var(--font-mono)', color: '#b500ff' }}>🌐 Chrome MV3 Extension</span>
                      <div style={{ display: 'flex', gap: 4 }}>
                        <span style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: '#ff5f56' }} />
                        <span style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: '#ffbd2e' }} />
                        <span style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: '#27c93f' }} />
                      </div>
                    </div>
                    
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                      <div style={{ height: 16, width: '80%', background: 'rgba(255,255,255,0.04)', borderRadius: 3 }} />
                      <div style={{ height: 16, width: '55%', background: 'rgba(0,240,255,0.08)', border: '1px solid rgba(0,240,255,0.15)', borderRadius: 3, display: 'flex', alignItems: 'center', paddingLeft: 4 }}>
                        <span style={{ fontSize: 8, color: '#00f0ff', fontFamily: 'var(--font-mono)' }}>Supabase Auth User</span>
                      </div>
                      <div style={{ height: 32, width: '100%', background: 'rgba(181,0,255,0.08)', border: '1px dashed rgba(181,0,255,0.3)', borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <span style={{ fontSize: 9, color: '#e2b3ff', fontWeight: 500 }}>Stripe Portal Billing Activated</span>
                      </div>
                    </div>
                  </div>

                  <div style={{ color: 'var(--color-primary)', fontSize: 11, fontFamily: 'var(--font-mono)' }}>
                    DB Trigger → Edge Function → OpenAI Prompt Evaluation
                  </div>
                </div>
              )}
            </div>

            {/* Content Specifications */}
            <div style={{ order: idx % 2 === 0 ? 1 : 0 }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  marginBottom: 12,
                  fontFamily: 'var(--font-mono)',
                  fontSize: 12
                }}
              >
                <span style={{ color: proj.youtube ? 'var(--color-secondary)' : 'var(--color-primary)' }}>
                  {proj.type}
                </span>
              </div>

              <h3 style={{ fontSize: '1.8rem', fontWeight: 600, color: '#ffffff', marginBottom: 16 }}>
                {proj.title}
              </h3>

              <p style={{ fontSize: '1.02rem', color: 'var(--color-text-muted)', marginBottom: 24, lineHeight: 1.6 }}>
                {proj.description}
              </p>

              {/* Highlights */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 28 }}>
                {proj.highlights.map((hl, hlIdx) => (
                  <div key={hlIdx} style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                    <span style={{ color: 'var(--color-primary)', fontSize: 12, marginTop: 4 }}>•</span>
                    <p style={{ fontSize: '0.92rem', color: 'var(--color-text-muted)', margin: 0, lineHeight: 1.5 }}>
                      {hl}
                    </p>
                  </div>
                ))}
              </div>

              {/* Tech Tags */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 32 }}>
                {proj.tech.map((t) => (
                  <span
                    key={t}
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: 11,
                      color: '#ffffff',
                      background: 'rgba(255, 255, 255, 0.03)',
                      border: '1px solid rgba(255, 255, 255, 0.05)',
                      padding: '4px 10px',
                      borderRadius: 4
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div style={{ display: 'flex', gap: 16 }}>
                {proj.github && (
                  <MagneticButton>
                    <a
                      href={proj.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="glass-panel"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 8,
                        padding: '10px 20px',
                        borderRadius: 6,
                        fontSize: 13,
                        fontWeight: 500,
                        border: '1px solid rgba(0, 240, 255, 0.3)',
                        color: '#00f0ff',
                        cursor: 'pointer',
                        transition: 'all 0.2s'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'rgba(0, 240, 255, 0.05)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'transparent';
                      }}
                    >
                      <Github size={15} />
                      <span>Code Repository</span>
                      <ArrowUpRight size={13} />
                    </a>
                  </MagneticButton>
                )}

                {proj.youtube && (
                  <MagneticButton>
                    <a
                      href={proj.youtube}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="glass-panel"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 8,
                        padding: '10px 20px',
                        borderRadius: 6,
                        fontSize: 13,
                        fontWeight: 500,
                        border: '1px solid rgba(181, 0, 255, 0.35)',
                        color: '#e2b3ff',
                        cursor: 'pointer',
                        transition: 'all 0.2s'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'rgba(181, 0, 255, 0.05)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'transparent';
                      }}
                    >
                      <Youtube size={15} />
                      <span>Video Demonstration</span>
                      <ArrowUpRight size={13} />
                    </a>
                  </MagneticButton>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
