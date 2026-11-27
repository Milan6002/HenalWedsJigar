import ScrollReveal from '../common/ScrollReveal';
import MandalaOrnament from '../common/MandalaOrnament';
import { translations } from '../../lib/i18n';

export default function TahukoSection({ lang }) {
  const t = translations[lang].tahuko;

  return (
    <section className="tahuko-section section-padding" id="tahuko">
      <div className="container text-center">
        <ScrollReveal animation="fade-down">
          <p className="eyebrow">{t.eyebrow}</p>
          <h2 className="section-title">
            {t.heading}
          </h2>
          <MandalaOrnament />
        </ScrollReveal>

        <ScrollReveal animation="zoom-in" delay={150}>
          <div className="tahuko-card">
            <span style={{ fontSize: '2rem', color: 'var(--antique-gold)', display: 'block', marginBottom: 8 }}>“</span>
            <p className="tahuko-poem" style={{ whiteSpace: 'pre-line' }}>
              {t.poem}
            </p>
            <div className="tahuko-author">
              {t.author}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
