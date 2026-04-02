'use client';

import { useLang } from '@/context/LanguageContext';

export default function Solutions() {
  const { t } = useLang();
  const solutions = t.solutionsList as { name: string; icon: string }[];

  return (
    <section id="solutions" className="section-pad" style={{ background: '#fff' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
        <div className="big-title">
          <h2>
            {t.solutionsTitle}{' '}
            {t.solutionsHighlight && <span>{t.solutionsHighlight}</span>}
          </h2>
          <p
            style={{
              maxWidth: '620px',
              margin: '0 auto',
              fontSize: '14px',
              color: 'var(--cv-text)',
              lineHeight: 1.8,
            }}
          >
            {t.solutionsDesc}
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '16px',
            marginTop: '32px',
          }}
        >
          {solutions.map((sol, i) => (
            <a
              key={i}
              href="#"
              className={`solution-card anim-fade delay-${Math.min(i + 1, 8)}`}
              style={{ textDecoration: 'none' }}
            >
              <span className="sol-icon">{sol.icon}</span>
              <h4>{sol.name}</h4>
            </a>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          #solutions [style*="grid-template-columns: repeat(4"] {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 520px) {
          #solutions [style*="grid-template-columns: repeat(4"] {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
      `}</style>
    </section>
  );
}
