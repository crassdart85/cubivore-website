'use client';

import { useEffect, useRef, useState } from 'react';
import { useLang } from '@/context/LanguageContext';

function useCountUp(target: number, duration = 2000, trigger: boolean) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!trigger) return;
    let start = 0;
    const step = Math.ceil(target / (duration / 16));
    const id = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(id);
      } else {
        setCount(start);
      }
    }, 16);
    return () => clearInterval(id);
  }, [target, duration, trigger]);

  return count;
}

export default function Stats() {
  const { t } = useLang();
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.4 },
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const count = useCountUp(t.statsCount as number, 2000, visible);

  return (
    <section
      ref={ref}
      className="parallax-section"
      style={{
        backgroundImage:
          'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'800\' height=\'600\'%3E%3Crect fill=\'%230a1628\' width=\'800\' height=\'600\'/%3E%3Cg opacity=\'0.08\'%3E%3Cpolygon fill=\'%2300afd1\' points=\'400,60 700,230 700,430 400,600 100,430 100,230\'/%3E%3C/g%3E%3C/svg%3E")',
      }}
    >
      <div
        style={{
          maxWidth: '900px',
          margin: '0 auto',
          padding: '0 24px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '28px',
        }}
      >
        <h2
          style={{
            color: '#fff',
            fontSize: 'clamp(22px, 4vw, 34px)',
            fontWeight: 700,
            margin: 0,
            textAlign: 'center',
            letterSpacing: '-0.3px',
          }}
        >
          {t.statsTitle}
        </h2>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '6px',
            animation: visible ? 'countUp 0.6s ease both' : undefined,
          }}
        >
          <span
            style={{
              color: 'var(--accent)',
              fontSize: 'clamp(52px, 10vw, 88px)',
              fontWeight: 700,
              lineHeight: 1,
            }}
          >
            {count}+
          </span>
          <span
            style={{
              color: 'rgba(255,255,255,0.75)',
              fontSize: '16px',
              fontWeight: 300,
              textTransform: 'uppercase',
              letterSpacing: '2px',
            }}
          >
            {t.statsLabel}
          </span>
        </div>

        <a href="#" className="btn-main">
          ✓ {t.statsBtn}
        </a>
      </div>
    </section>
  );
}
