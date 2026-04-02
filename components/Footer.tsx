'use client';

import { useLang } from '@/context/LanguageContext';

export default function Footer() {
  const { t } = useLang();
  const offices = t.offices as {
    city: string;
    address: string;
    phone: string;
  }[];

  return (
    <footer style={{ background: 'var(--cv-dark)', color: 'rgba(255,255,255,0.65)' }}>
      {/* Main footer */}
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '52px 24px 40px',
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '32px',
        }}
      >
        {offices.map((office, i) => (
          <div key={i}>
            <h4
              style={{
                color: '#fff',
                fontSize: '13px',
                fontWeight: 700,
                marginBottom: '14px',
                paddingBottom: '8px',
                borderBottom: '1px solid rgba(255,255,255,0.12)',
              }}
            >
              {office.city}
            </h4>
            <p style={{ fontSize: '12px', lineHeight: 1.8, margin: '0 0 6px' }}>
              {office.address}
            </p>
            <p style={{ fontSize: '12px', margin: '0 0 4px' }}>
              <span style={{ color: 'var(--accent)' }}>📞</span> {office.phone}
            </p>
            {i === 0 && (
              <p style={{ fontSize: '12px', margin: 0 }}>
                <span style={{ color: 'var(--accent)' }}>✉</span>{' '}
                <a href={`mailto:${t.footerEmail}`} style={{ color: 'rgba(255,255,255,0.65)' }}>
                  {t.footerEmail}
                </a>
              </p>
            )}
          </div>
        ))}
      </div>

      {/* Bottom bar */}
      <div
        style={{
          borderTop: '1px solid rgba(255,255,255,0.10)',
          padding: '20px 24px',
        }}
      >
        <div
          style={{
            maxWidth: '1200px',
            margin: '0 auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '12px',
          }}
        >
          {/* Logo */}
          <span
            style={{
              fontSize: '18px',
              fontWeight: 700,
              color: 'var(--accent)',
              letterSpacing: '-0.5px',
            }}
          >
            Cubic<span style={{ color: 'rgba(255,255,255,0.6)' }}>Vore</span>
          </span>

          {/* Legal links */}
          <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
            {[t.footerPrivacy, t.footerLicense, t.footerSitemap].map((link) => (
              <a
                key={link}
                href="#"
                style={{
                  fontSize: '11px',
                  color: 'rgba(255,255,255,0.5)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLAnchorElement).style.color = 'var(--accent)')
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLAnchorElement).style.color =
                    'rgba(255,255,255,0.5)')
                }
              >
                {link}
              </a>
            ))}
          </div>

          {/* Copyright */}
          <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)' }}>
            {t.allRights}
          </span>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          footer [style*="grid-template-columns: repeat(4"] {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 520px) {
          footer [style*="grid-template-columns: repeat(4"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </footer>
  );
}
