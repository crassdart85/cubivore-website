'use client';

import { useState, useEffect } from 'react';
import { useLang } from '@/context/LanguageContext';

const PARTNERS = [
  { name: 'Microsoft', color: '#00a4ef' },
  { name: 'Oracle', color: '#f80000' },
  { name: 'SAP', color: '#0070f2' },
  { name: 'IBM', color: '#1261fe' },
  { name: 'Salesforce', color: '#00a1e0' },
];

export default function Vision() {
  const { t } = useLang();
  const [partnerIdx, setPartnerIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(
      () => setPartnerIdx((i) => (i + 1) % PARTNERS.length),
      2500,
    );
    return () => clearInterval(id);
  }, []);

  return (
    <section
      id="vision"
      className="section-pad"
      style={{ background: 'var(--bg-light)' }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 24px',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '60px',
          alignItems: 'center',
        }}
      >
        {/* Left: text */}
        <div>
          <div className="big-title" style={{ textAlign: 'start', marginBottom: '20px' }}>
            <h2 style={{ fontSize: '26px' }}>
              {t.visionTitle} <span>{t.visionHighlight}</span>
            </h2>
          </div>

          <p
            style={{
              fontSize: '14px',
              lineHeight: 1.9,
              color: 'var(--cv-text)',
              marginBottom: '20px',
            }}
          >
            {t.visionText}
          </p>

          <blockquote className="cv-quote">{t.visionQuote}</blockquote>
        </div>

        {/* Right: partner logo carousel */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '20px',
          }}
        >
          <p
            style={{
              fontSize: '11px',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '2px',
              color: 'var(--cv-text)',
              margin: 0,
            }}
          >
            Our Technology Partners
          </p>

          {/* Active partner */}
          <div
            style={{
              width: '220px',
              height: '100px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '1.5px solid #e8e8e8',
              borderRadius: '4px',
              background: '#fff',
              transition: 'all 0.4s ease',
            }}
          >
            <span
              style={{
                fontSize: '28px',
                fontWeight: 700,
                color: PARTNERS[partnerIdx].color,
                letterSpacing: '-1px',
              }}
            >
              {PARTNERS[partnerIdx].name}
            </span>
          </div>

          {/* Partner dots */}
          <div style={{ display: 'flex', gap: '8px' }}>
            {PARTNERS.map((p, i) => (
              <button
                key={i}
                onClick={() => setPartnerIdx(i)}
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  border: 'none',
                  background:
                    i === partnerIdx ? 'var(--accent)' : '#ccc',
                  cursor: 'pointer',
                  padding: 0,
                  transition: 'background 0.3s',
                }}
              />
            ))}
          </div>

          {/* All partner names */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '10px',
              justifyContent: 'center',
              maxWidth: '320px',
            }}
          >
            {PARTNERS.map((p, i) => (
              <span
                key={i}
                onClick={() => setPartnerIdx(i)}
                style={{
                  fontSize: '11px',
                  fontWeight: 700,
                  color: i === partnerIdx ? p.color : '#aaa',
                  cursor: 'pointer',
                  transition: 'color 0.3s',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                }}
              >
                {p.name}
              </span>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #vision [style*="grid-template-columns: 1fr 1fr"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
