import ScrollReveal from '../common/ScrollReveal';
import MandalaOrnament from '../common/MandalaOrnament';
import { Heart, Users, Briefcase, Phone, MapPin } from 'lucide-react';
import { translations } from '../../lib/i18n';

export default function FamilySection({ lang }) {
  const t = translations[lang].family;

  return (
    <section className="section-padding" id="family" style={{ backgroundColor: 'var(--bg-warm-ivory)' }}>
      <div className="container text-center">
        <ScrollReveal animation="fade-down">
          <p className="eyebrow">{t.eyebrow}</p>
          <h2 className="section-title">
            {t.heading}
          </h2>
          <MandalaOrnament />
        </ScrollReveal>

        <div className="family-tributes-grid">
          {/* 1. Mosaal Paksh */}
          <ScrollReveal animation="fade-up" delay={100}>
            <div className="family-tribute-card">
              <span className="tribute-badge">{t.mosaalPaksh}</span>
              <div className="tribute-members-list family-tribute-card-body">
                {t.mosaalList.map((name, i) => (
                  <div key={i}>{name}</div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* 2. Snehdhin */}
          <ScrollReveal animation="fade-up" delay={200}>
            <div className="family-tribute-card">
              <span className="tribute-badge">{t.snehdhin}</span>
              <div className="tribute-members-list family-tribute-card-body">
                {t.snehdhinList.map((name, i) => (
                  <div key={i}>{name}</div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* 3. Darshanabhilashi & Business */}
          <ScrollReveal animation="fade-up" delay={300}>
            <div className="family-tribute-card">
              <span className="tribute-badge">{t.darshanabhilashi}</span>
              <div className="family-tribute-card-body" style={{ gap: 18 }}>
                <div className="tribute-members-list" style={{ fontWeight: 600, fontSize: '1rem', color: 'var(--primary-green)' }}>
                  {t.darshanabhilashiName}
                </div>

                <div style={{ width: '100%' }}>
                  <span className="tribute-badge" style={{ marginBottom: 12 }}>{t.business}</span>
                  <div className="tribute-members-list" style={{ fontWeight: 600, color: 'var(--primary-green)' }}>
                    {t.businessName}
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* 4. Nimantrak (Inviters & Contact) */}
          <ScrollReveal animation="fade-up" delay={400} className="full-width" style={{ gridColumn: '1 / -1' }}>
            <div className="family-tribute-card" style={{ borderColor: 'var(--antique-gold)' }}>
              <span className="tribute-badge">{t.nimantrak}</span>
              <div className="tribute-members-list" style={{ whiteSpace: 'pre-line', fontSize: '1.05rem', fontWeight: 600, color: 'var(--primary-green)' }}>
                {t.nimantrakNames}
              </div>

              <div style={{ marginTop: 14, fontSize: '0.88rem', color: 'var(--muted-text)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, flexWrap: 'wrap' }}>
                <MapPin size={15} color="var(--antique-gold)" style={{ flexShrink: 0 }} />
                <span>{t.nimantrakAddress}</span>
              </div>

              <div style={{ marginTop: 8, fontSize: '0.92rem', fontWeight: 600, color: 'var(--primary-text)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, flexWrap: 'wrap' }}>
                <Phone size={15} color="var(--antique-gold)" style={{ flexShrink: 0 }} />
                <span>{t.nimantrakPhone}</span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
