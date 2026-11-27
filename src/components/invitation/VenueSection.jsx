import ScrollReveal from '../common/ScrollReveal';
import { MapPin, Home } from 'lucide-react';
import { translations } from '../../lib/i18n';

export default function VenueSection({ content, lang }) {
  const t = translations[lang].venue;

  return (
    <section className="venue-section" id="venue">
      <div className="venue-image-side" />

      <div className="venue-info-side">
        <ScrollReveal animation="fade-left">
          <p className="eyebrow">{t.eyebrow}</p>
          <h2 className="section-title">
            {t.heading}
          </h2>

          <h3 className="venue-name-display">
            {t.venueName}
          </h3>

          <p className="venue-address-display">
            {t.venueAddress}
          </p>

          <div style={{ marginBottom: 30, padding: '16px 20px', background: 'rgba(255,255,255,0.6)', borderLeft: '3px solid var(--antique-gold)', borderRadius: 2 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 700, fontSize: '0.9rem', color: 'var(--primary-green)' }}>
              <Home size={16} /> {t.aanganuTitle}
            </div>
            <div style={{ fontSize: '0.85rem', color: 'var(--muted-text)', marginTop: 4 }}>
              {t.aanganuAddress}
            </div>
          </div>

          <div>
            <a
              href="https://maps.google.com/?q=All+Gujarat+Resurgent+Trust+Diamond+Park+Naroda+Ahmedabad"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <MapPin size={16} /> {t.getDirections}
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
