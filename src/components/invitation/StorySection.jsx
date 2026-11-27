import ScrollReveal from '../common/ScrollReveal';
import MandalaOrnament from '../common/MandalaOrnament';
import { translations } from '../../lib/i18n';

export default function StorySection({ content, lang }) {
  const t = translations[lang].story;

  return (
    <section className="story-section section-padding" id="story">
      <div className="container">
        <ScrollReveal animation="fade-down">
          <p className="eyebrow">{t.eyebrow}</p>
          <h2 className="section-title">
            {t.heading}
          </h2>
          <MandalaOrnament />
        </ScrollReveal>

        <ScrollReveal animation="zoom-in" delay={150}>
          <div className="story-card">
            <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', color: 'var(--primary-green)', fontWeight: 600, marginBottom: 12 }}>
              {t.greeting}
            </p>
            <p className="story-copy">
              {t.copy}
            </p>
            <div style={{ borderTop: '1px solid rgba(185, 155, 105, 0.3)', paddingTop: 16, marginTop: 24 }}>
              <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.15rem', color: 'var(--antique-gold)', fontWeight: 600 }}>
                {t.muhurat}
              </p>
              <p className="story-family-line">
                {t.withLove}
              </p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
