import { useEffect, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Lightbox({ photo, onClose, onPrev, onNext, hasPrev, hasNext }) {
  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Escape') onClose();
    if (e.key === 'ArrowLeft' && hasPrev) onPrev();
    if (e.key === 'ArrowRight' && hasNext) onNext();
  }, [onClose, onPrev, onNext, hasPrev, hasNext]);

  useEffect(() => {
    // Only lock scroll and listen for keydown when a photo is actively being viewed in lightbox!
    if (!photo) return;

    document.addEventListener('keydown', handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow || '';
    };
  }, [photo, handleKeyDown]);

  if (!photo) return null;

  return (
    <div className="lightbox-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Photo Lightbox">
      <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
        <button
          className="lightbox-close-btn"
          onClick={onClose}
          aria-label="Close photo viewer"
        >
          <X size={28} />
        </button>

        {hasPrev && (
          <button
            className="lightbox-nav-btn prev"
            onClick={onPrev}
            aria-label="Previous photograph"
          >
            <ChevronLeft size={24} />
          </button>
        )}

        <img
          src={photo.public_url}
          alt={photo.alt_text || 'Wedding celebration photograph'}
          className="lightbox-img"
        />

        {photo.caption && !photo.caption.includes('WhatsApp Image') && !/^\d+[A-Z0-9_-]+$/i.test(photo.caption) && (
          <p className="lightbox-caption-text">{photo.caption}</p>
        )}

        {hasNext && (
          <button
            className="lightbox-nav-btn next"
            onClick={onNext}
            aria-label="Next photograph"
          >
            <ChevronRight size={24} />
          </button>
        )}
      </div>
    </div>
  );
}
