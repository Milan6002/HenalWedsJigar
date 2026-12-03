import ScrollReveal from '../common/ScrollReveal';
import { ChevronDown, Heart } from 'lucide-react';
import { getDateParts } from '../../lib/dateTime';
import { translations } from '../../lib/i18n';
import { scrollToSection } from '../../lib/scroll';

export default function HeroSection({ content, lang }) {
  const t = translations[lang].hero;
  const dateParts = getDateParts(content?.wedding_at, content?.timezone);

  return (
    <section className="hero-section" id="hero">
      <div className="hero-background-img" />
      <div className="hero-overlay" />

      <div className="hero-content">
        <ScrollReveal animation="fade-down" delay={100}>
          <p className="eyebrow light">
            {content?.hero_title || t.eyebrow}
          </p>
        </ScrollReveal>

        <ScrollReveal animation="zoom-in" delay={200}>
          <h1 className="hero-names">
            {content?.couple_name_1 || 'Henal'} <i>&</i> {content?.couple_name_2 || 'Jigar'}
          </h1>
        </ScrollReveal>

        <ScrollReveal animation="fade-up" delay={300}>
          <p className="hero-subtitle">
            {content?.hero_subtitle || t.subtitle}
          </p>
        </ScrollReveal>

        <ScrollReveal animation="fade-up" delay={400}>
          <div className="hero-date-badge">
            <span className="hero-date-number">{dateParts.day}</span>
            <div className="hero-date-text">
              {dateParts.month}<br />
              <strong>{dateParts.year}</strong>
            </div>
            <Heart size={16} fill="currentColor" className="hero-date-heart" />
          </div>
        </ScrollReveal>

        <ScrollReveal animation="fade-up" delay={500}>
          <div>
            <a
              href="#celebrations"
              className="btn-outline"
              onClick={(e) => scrollToSection(e, 'celebrations')}
            >
              {t.explore} <ChevronDown size={15} />
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
