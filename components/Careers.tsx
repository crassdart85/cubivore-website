'use client';

import { useLang } from '@/context/LanguageContext';

export default function Careers() {
  const { t } = useLang();
  const jobs = t.jobsList as { title: string; desc: string }[];

  return (
    <section
      id="careers"
      className="section-pad"
      style={{ background: 'var(--bg-light)' }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 2fr',
            gap: '48px',
            alignItems: 'start',
          }}
        >
          {/* Left */}
          <div>
            <div className="classic-title">
              <span>
                {t.careersTitle} {t.careersHighlight}
              </span>
            </div>
            <p style={{ fontSize: '13px', lineHeight: 1.8, color: 'var(--cv-text)' }}>
              We are always looking for talented individuals to join the Cubic Vore family.
              Be part of a team that builds the future of enterprise software in the region.
            </p>
            <a href="#" className="btn-outline" style={{ marginTop: '8px' }}>
              View All Openings
            </a>
          </div>

          {/* Right: job cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {jobs.map((job, i) => (
              <div key={i} className="job-card">
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    gap: '12px',
                  }}
                >
                  <div>
                    <h4
                      style={{
                        fontSize: '15px',
                        fontWeight: 700,
                        color: 'var(--heading)',
                        margin: '0 0 6px',
                      }}
                    >
                      {job.title}
                    </h4>
                    <p
                      style={{
                        fontSize: '13px',
                        color: 'var(--cv-text)',
                        margin: 0,
                        lineHeight: 1.7,
                      }}
                    >
                      {job.desc}
                    </p>
                  </div>
                  <a
                    href="#"
                    className="btn-main"
                    style={{ flexShrink: 0, fontSize: '11px', padding: '7px 16px' }}
                  >
                    {t.apply}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #careers [style*="grid-template-columns: 1fr 2fr"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
