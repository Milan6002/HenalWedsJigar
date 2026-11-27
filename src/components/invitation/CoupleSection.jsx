import ScrollReveal from '../common/ScrollReveal';
import MandalaOrnament from '../common/MandalaOrnament';
import { translations } from '../../lib/i18n';

const DEFAULT_BRIDE_PHOTO = 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=85';
const DEFAULT_GROOM_PHOTO = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=85';

export default function CoupleSection({ content, lang }) {
  const t = translations[lang].couple;
  const bridePhoto = content?.couple_photo_1_url || DEFAULT_BRIDE_PHOTO;
  const groomPhoto = content?.couple_photo_2_url || DEFAULT_GROOM_PHOTO;

  return (
    <section className="couple-section section-padding" id="couple">
      <div className="container text-center">
        <ScrollReveal animation="fade-down">
          <p className="eyebrow">{t.eyebrow}</p>
          <h2 className="section-title">
            {t.heading}
          </h2>
          <p className="couple-hashtag">{t.hashtag}</p>
          <MandalaOrnament />
        </ScrollReveal>

        <div className="couple-cards-grid">
          {/* Partner 1 / Bride (ચિ. હેનલ - CA) */}
          <ScrollReveal animation="fade-left" delay={150}>
            <div className="royal-person-card">
              <div className="royal-arch-frame">
                <img
                  src={bridePhoto}
                  alt={t.brideName}
                  className="royal-arch-image"
                  loading="lazy"
                />
                <div className="royal-arch-border" />
              </div>

              <p className="royal-role-tag">{t.brideTag}</p>
              <h3 className="royal-person-name">{t.brideName}</h3>
              <div className="royal-family-pill" style={{ marginBottom: 8 }}>
                {t.brideResidence}
              </div>
              <div className="royal-family-pill">
                {t.brideParents}
              </div>
            </div>
          </ScrollReveal>

          {/* Partner 2 / Groom (ચિ. જીગર - CA) */}
          <ScrollReveal animation="fade-right" delay={250}>
            <div className="royal-person-card">
              <div className="royal-arch-frame">
                <img
                  src={groomPhoto}
                  alt={t.groomName}
                  className="royal-arch-image"
                  loading="lazy"
                />
                <div className="royal-arch-border" />
              </div>

              <p className="royal-role-tag">{t.groomTag}</p>
              <h3 className="royal-person-name">{t.groomName}</h3>
              <div className="royal-family-pill" style={{ marginBottom: 8 }}>
                {t.groomResidence}
              </div>
              <div className="royal-family-pill">
                {t.groomParents}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
