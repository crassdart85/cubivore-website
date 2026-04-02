'use client';

import { useLang } from '@/context/LanguageContext';

export default function News() {
  const { t } = useLang();
  const news = t.newsList as {
    date: string;
    month: string;
    title: string;
    preview: string;
  }[];

  return (
    <section id="news" className="section-pad" style={{ background: '#fff' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
        <div className="classic-title">
          <span>
            {t.newsTitle} {t.newsHighlight}
          </span>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '24px',
          }}
        >
          {news.map((item, i) => (
            <div
              key={i}
              className={`anim-fade delay-${i + 1}`}
              style={{
                border: '1px solid #ebebeb',
                borderRadius: '3px',
                overflow: 'hidden',
                background: '#fff',
                transition: 'box-shadow 0.2s',
              }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLDivElement).style.boxShadow =
                  '0 6px 24px rgba(0,0,0,0.10)')
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLDivElement).style.boxShadow = 'none')
              }
            >
              {/* Color banner */}
              <div
                style={{
                  height: '5px',
                  background: 'var(--accent)',
                }}
              />

              <div style={{ padding: '20px' }}>
                <div className="news-card" style={{ paddingBottom: '14px' }}>
                  <div className="news-date">
                    <span className="day">{item.date}</span>
                    <span className="month">{item.month}</span>
                  </div>
                  <div>
                    <a
                      href="#"
                      style={{
                        fontSize: '14px',
                        fontWeight: 700,
                        color: 'var(--heading)',
                        lineHeight: 1.5,
                        display: 'block',
                        marginBottom: '8px',
                      }}
                    >
                      {item.title}
                    </a>
                    <p
                      style={{
                        fontSize: '12px',
                        color: 'var(--cv-text)',
                        margin: 0,
                        lineHeight: 1.7,
                      }}
                    >
                      {item.preview}
                    </p>
                  </div>
                </div>

                <a
                  href="#"
                  style={{
                    fontSize: '12px',
                    color: 'var(--accent)',
                    fontWeight: 600,
                  }}
                >
                  {t.readMore}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #news [style*="grid-template-columns: repeat(3"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
