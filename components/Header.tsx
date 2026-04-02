'use client';

import { useState, useEffect } from 'react';
import { useLang } from '@/context/LanguageContext';

export default function Header() {
  const { t, toggleLang, lang } = useLang();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 900 }}>
      {/* ── Top bar ── */}
      <div
        style={{
          background: 'var(--accent)',
          color: '#fff',
          fontSize: '12px',
          padding: '6px 0',
        }}
      >
        <div
          style={{
            maxWidth: '1200px',
            margin: '0 auto',
            padding: '0 24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
          }}
        >
          {/* Phones */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
            <span>📞 {t.phone1}</span>
            <span>📞 {t.phone2}</span>
            <span>📞 {t.phone3}</span>
          </div>

          {/* Right: social + lang */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <a
              href="#"
              style={{ color: '#fff', opacity: 0.85, fontSize: '13px' }}
              aria-label="Facebook"
            >
              ⬛
            </a>
            <a
              href="#"
              style={{ color: '#fff', opacity: 0.85, fontSize: '13px' }}
              aria-label="LinkedIn"
            >
              ⬛
            </a>
            <button
              onClick={toggleLang}
              title={t.switchLangTooltip}
              style={{
                background: 'rgba(255,255,255,0.18)',
                color: '#fff',
                border: 'none',
                borderRadius: '3px',
                padding: '2px 10px',
                cursor: 'pointer',
                fontWeight: 700,
                fontSize: '13px',
                letterSpacing: lang === 'ar' ? '0.5px' : '0',
              }}
            >
              {t.switchLang}
            </button>
          </div>
        </div>
      </div>

      {/* ── Main navbar ── */}
      <nav
        style={{
          background: '#fff',
          boxShadow: scrolled
            ? '0 2px 12px rgba(0,0,0,0.10)'
            : '0 1px 4px rgba(0,0,0,0.06)',
          transition: 'box-shadow 0.3s',
        }}
      >
        <div
          style={{
            maxWidth: '1200px',
            margin: '0 auto',
            padding: '0 24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            height: '64px',
          }}
        >
          {/* Logo */}
          <a
            href="#"
            style={{
              fontSize: '22px',
              fontWeight: 700,
              color: 'var(--accent)',
              letterSpacing: '-0.5px',
              whiteSpace: 'nowrap',
            }}
          >
            Cubic<span style={{ color: 'var(--heading)' }}>Vore</span>
          </a>

          {/* Desktop nav */}
          <ul
            className="desktop-nav"
            style={{
              display: 'flex',
              listStyle: 'none',
              margin: 0,
              padding: 0,
              gap: '4px',
              alignItems: 'center',
            }}
          >
            {/* Company */}
            <NavItem label={t.company}>
              <a href="#">{t.overview}</a>
              <a href="#">{t.partners}</a>
              <a href="#">{t.customers}</a>
              <a href="#">{t.successStories}</a>
              <a href="#">{t.careers}</a>
            </NavItem>

            {/* Services */}
            <NavItem label={t.services}>
              <a href="#">{t.businessIntelligence}</a>
              <a href="#">{t.portalServices}</a>
              <a href="#">{t.contentManagement}</a>
              <a href="#">{t.appDevelopment}</a>
              <a href="#">{t.outsourcing}</a>
              <a href="#">{t.training}</a>
              <a href="#">{t.cloudSolutions}</a>
              <a href="#">{t.cybersecurity}</a>
            </NavItem>

            {/* Solutions */}
            <NavItem label={t.solutions}>
              {(t.solutionsList as { name: string; icon: string }[]).map((s) => (
                <a key={s.name} href="#">
                  {s.name}
                </a>
              ))}
            </NavItem>

            {/* Industries */}
            <NavItem label={t.industries}>
              <a href="#">{t.education}</a>
              <a href="#">{t.government}</a>
              <a href="#">{t.financial}</a>
              <a href="#">{t.generalBusiness}</a>
            </NavItem>

            <li>
              <a
                href="#"
                style={{
                  padding: '8px 12px',
                  fontSize: '13px',
                  fontWeight: 600,
                  color: 'var(--heading)',
                }}
              >
                {t.newsroom}
              </a>
            </li>

            <li>
              <a href="#" className="btn-main" style={{ fontSize: '12px', padding: '8px 16px' }}>
                {t.contactUs}
              </a>
            </li>
          </ul>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen((o) => !o)}
            className="mobile-menu-btn"
            aria-label="Toggle menu"
            style={{
              display: 'none',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '6px',
              fontSize: '22px',
            }}
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>

        {/* Mobile dropdown */}
        {menuOpen && (
          <div
            style={{
              background: '#fff',
              borderTop: '1px solid #eee',
              padding: '16px 24px',
              display: 'flex',
              flexDirection: 'column',
              gap: '4px',
            }}
          >
            {[
              t.overview,
              t.services,
              t.solutions,
              t.industries,
              t.newsroom,
              t.contactUs,
            ].map((item) => (
              <a
                key={item}
                href="#"
                onClick={() => setMenuOpen(false)}
                style={{
                  padding: '9px 0',
                  fontSize: '14px',
                  fontWeight: 600,
                  color: 'var(--heading)',
                  borderBottom: '1px solid #f0f0f0',
                }}
              >
                {item}
              </a>
            ))}
          </div>
        )}
      </nav>

      <style>{`
        @media (max-width: 900px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }
      `}</style>
    </header>
  );
}

function NavItem({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <li className="nav-item" style={{ position: 'relative' }}>
      <button
        style={{
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          padding: '8px 12px',
          fontSize: '13px',
          fontWeight: 600,
          color: 'var(--heading)',
          display: 'flex',
          alignItems: 'center',
          gap: '4px',
          whiteSpace: 'nowrap',
        }}
      >
        {label}
        <span style={{ fontSize: '10px', opacity: 0.6 }}>▾</span>
      </button>
      <div className="nav-dropdown">{children}</div>
    </li>
  );
}
