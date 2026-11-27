import { useState } from 'react';
import ScrollReveal from '../common/ScrollReveal';
import MandalaOrnament from '../common/MandalaOrnament';
import Lightbox from '../common/Lightbox';
import { translations } from '../../lib/i18n';

export default function GallerySection({ photos, lang }) {
  const [activePhotoIdx, setActivePhotoIdx] = useState(null);
  const t = translations[lang].gallery;

  const currentPhoto = activePhotoIdx !== null ? photos[activePhotoIdx] : null;

  return (
    <section className="gallery-section section-padding" id="gallery">
      <div className="container">
        <div className="text-center">
          <ScrollReveal animation="fade-down">
            <p className="eyebrow">{t.eyebrow}</p>
            <h2 className="section-title">{t.heading}</h2>
            <p className="section-desc">{t.note}</p>
            <MandalaOrnament />
          </ScrollReveal>
        </div>

        <div className="gallery-grid">
          {photos.map((photo, idx) => (
            <ScrollReveal
              key={photo.id || idx}
              animation="zoom-in"
              delay={(idx % 6) * 100}
            >
              <div
                className="gallery-item"
                onClick={() => setActivePhotoIdx(idx)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActivePhotoIdx(idx);
                  }
                }}
                aria-label={photo.alt_text || t.viewPhoto}
              >
                <img
                  src={photo.public_url}
                  alt={photo.alt_text || `Wedding memory ${idx + 1}`}
                  loading="lazy"
                />
                <div className="gallery-overlay-hint">
                  <p className="gallery-item-caption">
                    {photo.caption || 'Click to view'}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>

      <Lightbox
        photo={currentPhoto}
        onClose={() => setActivePhotoIdx(null)}
        onPrev={() => setActivePhotoIdx((prev) => (prev > 0 ? prev - 1 : prev))}
        onNext={() => setActivePhotoIdx((prev) => (prev < photos.length - 1 ? prev + 1 : prev))}
        hasPrev={activePhotoIdx > 0}
        hasNext={activePhotoIdx !== null && activePhotoIdx < photos.length - 1}
      />
    </section>
  );
}
