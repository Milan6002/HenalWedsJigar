import ScrollReveal from '../common/ScrollReveal';
import { translations } from '../../lib/i18n';

export default function ShlokasHeader({ lang }) {
  const t = translations[lang].shlokas;

  return (
    <div className="shloka-banner" id="shlokas">
      <ScrollReveal animation="fade-down" delay={100}>
        <div className="shloka-god-names">
          {t.gods}
        </div>
      </ScrollReveal>

      <ScrollReveal animation="zoom-in" delay={250}>
        <div className="shloka-sanskrit">
          {t.ganesh}
        </div>
      </ScrollReveal>

      <ScrollReveal animation="fade-up" delay={350}>
        <div style={{ marginTop: 10, fontSize: '0.88rem', letterSpacing: '0.15em', color: 'var(--primary-green)', fontWeight: 600 }}>
          {t.tagline}
        </div>
      </ScrollReveal>
    </div>
  );
}
