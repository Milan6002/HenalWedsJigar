import { useState, useEffect } from 'react';
import ScrollReveal from '../common/ScrollReveal';
import { calculateCountdown } from '../../lib/dateTime';
import { translations } from '../../lib/i18n';

export default function CountdownSection({ weddingAt, lang }) {
  const [countdown, setCountdown] = useState(() => calculateCountdown(weddingAt));
  const t = translations[lang].countdown;

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(calculateCountdown(weddingAt));
    }, 1000);

    return () => clearInterval(timer);
  }, [weddingAt]);

  return (
    <section className="countdown-section" id="countdown">
      <div className="container">
        <ScrollReveal animation="fade-down">
          <p className="eyebrow light">{t.eyebrow}</p>
          <h2 className="section-title" style={{ color: 'var(--white)' }}>
            {t.heading}
          </h2>
        </ScrollReveal>

        {countdown.isPast ? (
          <ScrollReveal animation="fade-up">
            <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.6rem', color: 'var(--antique-gold-light)', marginTop: 24 }}>
              {t.completed}
            </p>
          </ScrollReveal>
        ) : (
          <div className="countdown-grid">
            <ScrollReveal animation="zoom-in" delay={100}>
              <div className="countdown-box">
                <span className="countdown-number">{String(countdown.days).padStart(2, '0')}</span>
                <span className="countdown-unit">{t.days}</span>
              </div>
            </ScrollReveal>
            <ScrollReveal animation="zoom-in" delay={200}>
              <div className="countdown-box">
                <span className="countdown-number">{String(countdown.hours).padStart(2, '0')}</span>
                <span className="countdown-unit">{t.hours}</span>
              </div>
            </ScrollReveal>
            <ScrollReveal animation="zoom-in" delay={300}>
              <div className="countdown-box">
                <span className="countdown-number">{String(countdown.minutes).padStart(2, '0')}</span>
                <span className="countdown-unit">{t.minutes}</span>
              </div>
            </ScrollReveal>
            <ScrollReveal animation="zoom-in" delay={400}>
              <div className="countdown-box">
                <span className="countdown-number">{String(countdown.seconds).padStart(2, '0')}</span>
                <span className="countdown-unit">{t.seconds}</span>
              </div>
            </ScrollReveal>
          </div>
        )}
      </div>
    </section>
  );
}
