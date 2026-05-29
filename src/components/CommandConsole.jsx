import React, { useState, useEffect, useRef } from 'react';
import { Terminal, X, CornerDownLeft, Sparkles } from 'lucide-react';
import { processCommand, COMMANDS } from '../utils/consoleCommands';

const CommandConsole = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [history, setHistory] = useState([
    { text: 'SYSTEM ON-LINE. WELCOME TO PRASHANT KUMAR\'S CENTRAL CONSOLE.', type: 'system' },
    { text: 'Type "/help" to view all query options or click the shortcuts below.', type: 'system' }
  ]);
  const consoleEndRef = useRef(null);
  const inputRef = useRef(null);

  // Toggle console with Hotkey Cmd+K or Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  // Disable page scroll when console is active
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      if (window.lenis) window.lenis.stop();
    } else {
      document.body.style.overflow = '';
      if (window.lenis) window.lenis.start();
    }
    return () => {
      document.body.style.overflow = '';
      if (window.lenis) window.lenis.start();
    };
  }, [isOpen]);

  // Auto scroll to bottom
  useEffect(() => {
    if (consoleEndRef.current) {
      consoleEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [history, isOpen]);

  const handleCommandSubmit = (cmdText) => {
    if (!cmdText.trim()) return;

    const newHistoryEntry = { text: `> ${cmdText}`, type: 'input' };
    
    if (cmdText.trim().toLowerCase() === COMMANDS.CLEAR) {
      setHistory([]);
      setInputValue('');
      return;
    }

    const output = processCommand(cmdText);
    setHistory((prev) => [...prev, newHistoryEntry, ...output]);
    setInputValue('');
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    handleCommandSubmit(inputValue);
  };

  if (!isOpen) {
    return (
      <button
        id="console-trigger"
        onClick={() => setIsOpen(true)}
        className="glass-panel"
        style={{
          position: 'fixed',
          bottom: 24,
          right: 24,
          width: 56,
          height: 56,
          borderRadius: '50%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          cursor: 'pointer',
          zIndex: 1000,
          border: '1px solid rgba(0, 240, 255, 0.3)',
          background: 'rgba(10, 10, 20, 0.85)',
          color: '#00f0ff',
          boxShadow: '0 0 15px rgba(0, 240, 255, 0.2)',
          transition: 'transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275), border-color 0.3s, box-shadow 0.3s'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'scale(1.1)';
          e.currentTarget.style.boxShadow = '0 0 25px rgba(0, 240, 255, 0.4)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'scale(1)';
          e.currentTarget.style.boxShadow = '0 0 15px rgba(0, 240, 255, 0.2)';
        }}
        aria-label="Open Command Console"
      >
        <Terminal size={22} />
      </button>
    );
  }

  return (
    <div
      id="console-overlay"
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(5, 5, 8, 0.8)',
        backdropFilter: 'blur(8px)',
        zIndex: 2000,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 16
      }}
      onClick={() => setIsOpen(false)}
    >
      <div
        className="glass-panel"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: 680,
          height: '480px',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          border: '1px solid rgba(0, 240, 255, 0.25)',
          background: 'rgba(8, 8, 14, 0.93)',
          boxShadow: '0 20px 50px rgba(0, 240, 255, 0.15)',
          borderRadius: '16px'
        }}
      >
        {/* Terminal Header */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '14px 20px',
            borderBottom: '1px solid rgba(0, 240, 255, 0.15)',
            background: 'rgba(0, 240, 255, 0.03)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: '#00f0ff' }}>
            <Terminal size={18} />
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 500, letterSpacing: 0.5 }}>
              pk2psp@pkkarn-portfolio: ~
            </span>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--color-text-muted)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 4,
              borderRadius: 4,
              transition: 'all 0.2s'
            }}
            onMouseEnter={(e) => e.currentTarget.style.color = '#fff'}
            onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-text-muted)'}
          >
            <X size={18} />
          </button>
        </div>

        {/* Console Screen Output */}
        <div
          data-lenis-prevent
          style={{
            flex: 1,
            overflowY: 'auto',
            padding: 20,
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
            fontFamily: 'var(--font-mono)',
            fontSize: 13,
            lineHeight: 1.5,
            scrollBehavior: 'smooth'
          }}
        >
          {history.map((entry, idx) => {
            let color = 'var(--color-text-main)';
            let prefix = '';
            
            if (entry.type === 'system') {
              color = '#b500ff';
            } else if (entry.type === 'input') {
              color = '#00f0ff';
            } else if (entry.type === 'highlight') {
              color = '#e2b3ff';
            } else if (entry.type === 'error') {
              color = '#ff4a4a';
            }

            if (entry.type === 'link') {
              return (
                <div key={idx} style={{ wordBreak: 'break-all' }}>
                  <a
                    href={entry.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      color: '#00f0ff',
                      textDecoration: 'underline',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 4
                    }}
                  >
                    {entry.text}
                  </a>
                </div>
              );
            }

            return (
              <div
                key={idx}
                style={{
                  color,
                  whiteSpace: 'pre-wrap',
                  wordBreak: 'break-word',
                  fontWeight: entry.type === 'highlight' ? '600' : 'normal'
                }}
              >
                {entry.text}
              </div>
            );
          })}
          <div ref={consoleEndRef} />
        </div>

        {/* Shortcut Quick Links */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 8,
            padding: '10px 20px',
            borderTop: '1px solid rgba(255, 255, 255, 0.05)',
            background: 'rgba(255, 255, 255, 0.01)'
          }}
        >
          <span style={{ fontSize: 11, color: 'var(--color-text-muted)', fontFamily: 'var(--font-mono)', alignSelf: 'center', marginRight: 4 }}>
            Shortcuts:
          </span>
          {[COMMANDS.ABOUT, COMMANDS.SKILLS, COMMANDS.RAG, COMMANDS.EXTENSION, COMMANDS.CONTACT].map((cmd) => (
            <button
              key={cmd}
              onClick={() => handleCommandSubmit(cmd)}
              className="interactive-element"
              style={{
                background: 'rgba(0, 240, 255, 0.05)',
                border: '1px solid rgba(0, 240, 255, 0.15)',
                borderRadius: 4,
                color: '#00f0ff',
                fontFamily: 'var(--font-mono)',
                fontSize: 11,
                padding: '4px 8px',
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(0, 240, 255, 0.15)';
                e.currentTarget.style.borderColor = '#00f0ff';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(0, 240, 255, 0.05)';
                e.currentTarget.style.borderColor = 'rgba(0, 240, 255, 0.15)';
              }}
            >
              {cmd}
            </button>
          ))}
        </div>

        {/* Input Bar Form */}
        <form
          onSubmit={handleFormSubmit}
          style={{
            display: 'flex',
            alignItems: 'center',
            padding: '12px 20px',
            borderTop: '1px solid rgba(0, 240, 255, 0.15)',
            background: 'rgba(0, 240, 255, 0.02)'
          }}
        >
          <span style={{ color: '#00f0ff', fontFamily: 'var(--font-mono)', fontSize: 14, marginRight: 8, userSelect: 'none' }}>
            $
          </span>
          <input
            ref={inputRef}
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Type a command (e.g. /skills) or click shortcuts..."
            style={{
              flex: 1,
              background: 'transparent',
              border: 'none',
              outline: 'none',
              color: '#ffffff',
              fontFamily: 'var(--font-mono)',
              fontSize: 14,
              padding: '4px 0'
            }}
          />
          <button
            type="submit"
            style={{
              background: 'transparent',
              border: 'none',
              color: '#00f0ff',
              cursor: 'pointer',
              padding: 4,
              display: 'flex',
              alignItems: 'center'
            }}
          >
            <CornerDownLeft size={16} />
          </button>
        </form>
      </div>
    </div>
  );
};

export default CommandConsole;
