'use client';

import { useState, useEffect } from 'react';
import { useLang } from '@/context/LanguageContext';

const SLIDE_BG = [
  'linear-gradient(135deg, #0a1628 0%, #0d2a4a 50%, #0a3d62 100%)',
  'linear-gradient(135deg, #0d1b2a 0%, #1a2f4a 50%, #00afd1 200%)',
  'linear-gradient(135deg, #111827 0%, #1e3a5f 50%, #0a2540 100%)',
];

export default function Hero() {
  const { t } = useLang();
  const slides = t.heroSlides as { title: string; highlight: string; sub: string }[];
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const id = setInterval(
      () => setCurrent((c) => (c + 1) % slides.length),
      5000,
    );
    return () => clearInterval(id);
  }, [slides.length]);

  return (
    <section
      style={{
        position: 'relative',
        height: '100vh',
        minHeight: '520px',
        overflow: 'hidden',
      }}
    >
      {/* Geometric cube pattern overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: SLIDE_BG[current],
          transition: 'background 1s ease',
        }}
      />
      <CubePattern />

      {/* Slides */}
      {slides.map((slide, i) => (
        <div
          key={i}
          className={`hero-slide${i === current ? ' active' : ''}`}
          style={{ flexDirection: 'column', gap: '24px', padding: '0 24px', textAlign: 'center' }}
        >
          <p
            className="anim-fade-down"
            style={{
              color: 'rgba(255,255,255,0.75)',
              fontSize: '16px',
              fontWeight: 300,
              letterSpacing: '2px',
              textTransform: 'uppercase',
              margin: 0,
            }}
          >
            {slide.title}
          </p>
          <h1
            className="anim-fade-up delay-1"
            style={{
              color: '#fff',
              fontSize: 'clamp(32px, 6vw, 58px)',
              fontWeight: 700,
              lineHeight: 1.15,
              margin: 0,
              maxWidth: '760px',
            }}
          >
            <span style={{ color: 'var(--accent)' }}>{slide.highlight}</span>
          </h1>
          <p
            className="anim-fade delay-2"
            style={{
              color: 'rgba(255,255,255,0.70)',
              fontSize: '16px',
              fontWeight: 300,
              maxWidth: '520px',
              margin: 0,
              lineHeight: 1.8,
            }}
          >
            {slide.sub}
          </p>
          <a href="#services" className="btn-main anim-fade delay-3">
            {t.heroCta} →
          </a>
        </div>
      ))}

      {/* Dot indicators */}
      <div
        style={{
          position: 'absolute',
          bottom: '32px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          gap: '10px',
          zIndex: 10,
        }}
      >
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            aria-label={`Slide ${i + 1}`}
            style={{
              width: i === current ? '28px' : '10px',
              height: '10px',
              borderRadius: '5px',
              border: 'none',
              background: i === current ? 'var(--accent)' : 'rgba(255,255,255,0.4)',
              cursor: 'pointer',
              padding: 0,
              transition: 'all 0.3s ease',
            }}
          />
        ))}
      </div>

      {/* Scroll cue */}
      <div
        style={{
          position: 'absolute',
          bottom: '80px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 10,
          animation: 'fadeInUp 1s 1.2s ease both',
        }}
      >
        <div
          style={{
            width: '24px',
            height: '38px',
            border: '2px solid rgba(255,255,255,0.4)',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'center',
            paddingTop: '5px',
          }}
        >
          <div
            style={{
              width: '4px',
              height: '8px',
              background: 'var(--accent)',
              borderRadius: '2px',
              animation: 'scrollDot 1.6s ease infinite',
            }}
          />
        </div>
      </div>

      <style>{`
        @keyframes scrollDot {
          0%   { transform: translateY(0); opacity: 1; }
          80%  { transform: translateY(12px); opacity: 0; }
          100% { transform: translateY(0); opacity: 0; }
        }
      `}</style>
    </section>
  );
}

function CubePattern() {
  return (
    <svg
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        opacity: 0.06,
        pointerEvents: 'none',
      }}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern id="cubes" x="0" y="0" width="60" height="52" patternUnits="userSpaceOnUse">
          {/* isometric cube */}
          <polygon points="30,4 56,18 56,36 30,50 4,36 4,18" fill="none" stroke="#fff" strokeWidth="1" />
          <line x1="30" y1="4" x2="30" y2="28" stroke="#fff" strokeWidth="0.7" />
          <line x1="4" y1="18" x2="30" y2="28" stroke="#fff" strokeWidth="0.7" />
          <line x1="56" y1="18" x2="30" y2="28" stroke="#fff" strokeWidth="0.7" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#cubes)" />
    </svg>
  );
}
