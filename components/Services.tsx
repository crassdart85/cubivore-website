'use client';

import { useLang } from '@/context/LanguageContext';

const SERVICE_GRADIENTS = [
  'linear-gradient(135deg, #1a2f4a, #0a3d62)',
  'linear-gradient(135deg, #1a3a2a, #0a5c3a)',
  'linear-gradient(135deg, #2a1a3a, #4a0a5c)',
  'linear-gradient(135deg, #3a1a1a, #5c2a0a)',
  'linear-gradient(135deg, #1a1a3a, #0a2a5c)',
  'linear-gradient(135deg, #1a2a1a, #2a4a0a)',
  'linear-gradient(135deg, #2a2a1a, #5c4a0a)',
  'linear-gradient(135deg, #1a2a2a, #0a4a4a)',
];

const SERVICE_ICONS = ['📊', '🌐', '💻', '🤝', '🎓', '🗂️', '☁️', '🔐'];

export default function Services() {
  const { t } = useLang();
  const services = t.servicesList as { title: string; img: string }[];

  return (
    <section id="services" className="section-pad" style={{ background: 'var(--bg-light)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
        <div className="big-title">
          <h2>
            {t.servicesTitle}{' '}
            {t.servicesHighlight && <span>{t.servicesHighlight}</span>}
          </h2>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '12px',
          }}
        >
          {services.map((svc, i) => (
            <div
              key={i}
              className={`service-card anim-fade delay-${Math.min(i + 1, 8)}`}
            >
              {/* Background */}
              <div
                className="service-card-bg"
                style={{ background: SERVICE_GRADIENTS[i % SERVICE_GRADIENTS.length] }}
              >
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '52px',
                    opacity: 0.25,
                  }}
                >
                  {SERVICE_ICONS[i]}
                </div>
              </div>

              {/* Title bar */}
              <div className="service-card-title">{svc.title}</div>

              {/* Hover overlay */}
              <div className="service-card-overlay">
                <span style={{ fontSize: '32px', marginBottom: '10px' }}>
                  {SERVICE_ICONS[i]}
                </span>
                <h4
                  style={{
                    color: '#fff',
                    fontSize: '14px',
                    fontWeight: 700,
                    margin: '0 0 8px',
                  }}
                >
                  {svc.title}
                </h4>
                <p
                  style={{
                    color: 'rgba(255,255,255,0.85)',
                    fontSize: '11px',
                    margin: '0 0 12px',
                    lineHeight: 1.5,
                  }}
                >
                  {t.pressToKnow}
                </p>
                <span
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    border: '2px solid rgba(255,255,255,0.7)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#fff',
                    fontSize: '18px',
                    fontWeight: 300,
                  }}
                >
                  +
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          #services .service-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 520px) {
          #services .service-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
