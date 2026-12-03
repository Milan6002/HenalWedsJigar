import { useState, useEffect, useRef } from 'react';
import DemoBanner from '../components/common/DemoBanner';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import ShlokasHeader from '../components/invitation/ShlokasHeader';
import HeroSection from '../components/invitation/HeroSection';
import CoupleSection from '../components/invitation/CoupleSection';
import StorySection from '../components/invitation/StorySection';
import CountdownSection from '../components/invitation/CountdownSection';
import EventsSection from '../components/invitation/EventsSection';
import TahukoSection from '../components/invitation/TahukoSection';
import FamilySection from '../components/invitation/FamilySection';
import VenueSection from '../components/invitation/VenueSection';
import GallerySection from '../components/invitation/GallerySection';
import EnvelopeOpening from '../components/invitation/EnvelopeOpening';
import FloatingPetals from '../components/common/FloatingPetals';
import MusicVisualizer from '../components/common/MusicVisualizer';
import { useWeddingContent } from '../hooks/useWeddingContent';
import { useEvents } from '../hooks/useEvents';
import { useGallery } from '../hooks/useGallery';
import { formatLongDate } from '../lib/dateTime';

export default function InvitationPage() {
  // Default to Gujarati as requested by the couple for the physical invitation card
  const [lang, setLang] = useState('gu');
  const [isPlaying, setIsPlaying] = useState(false);
  const [showEnvelope, setShowEnvelope] = useState(true);
  const audioRef = useRef(null);
  const wasPlayingBeforeHidden = useRef(false);

  const { content, loading: contentLoading, isDemo } = useWeddingContent();
  const { events, loading: eventsLoading } = useEvents(true);
  const { photos, loading: photosLoading } = useGallery(true);

  useEffect(() => {
    const couple1 = content?.couple_name_1 || 'Henal';
    const couple2 = content?.couple_name_2 || 'Jigar';
    document.title = `${couple1} & ${couple2} — Wedding Invitation | શુભ લગ્ન નિમંત્રણ`;
  }, [content]);

  // Ensure scroll is active
  useEffect(() => {
    document.body.style.overflow = '';
  }, [showEnvelope]);

  // Background / Foreground Audio Management:
  // When browser goes to background, recents, or device is locked, pause music.
  // When browser comes back to foreground, resume music if it was playing.
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (!audioRef.current) return;

      if (document.hidden) {
        // App / tab sent to background or minimized
        if (!audioRef.current.paused) {
          wasPlayingBeforeHidden.current = true;
          audioRef.current.pause();
          setIsPlaying(false);
        }
      } else {
        // App / tab returned to foreground
        if (wasPlayingBeforeHidden.current) {
          wasPlayingBeforeHidden.current = false;
          audioRef.current.play().then(() => {
            setIsPlaying(true);
          }).catch((err) => {
            console.warn('Audio auto-resume error on visibility:', err);
          });
        }
      }
    };

    const handlePageHide = () => {
      if (audioRef.current && !audioRef.current.paused) {
        wasPlayingBeforeHidden.current = true;
        audioRef.current.pause();
        setIsPlaying(false);
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('pagehide', handlePageHide);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('pagehide', handlePageHide);
    };
  }, []);

  // Audio Play / Pause handler
  const handleTogglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      wasPlayingBeforeHidden.current = false;
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch((err) => {
        console.warn('Playback error or blocked by browser:', err);
      });
    }
  };

  // Called when user taps the golden wax seal to open the envelope
  const handleOpenEnvelope = () => {
    if (audioRef.current && (content?.enable_music ?? true)) {
      // Ensure audio plays from start if paused or just restarted
      if (audioRef.current.paused || audioRef.current.currentTime > 5) {
        audioRef.current.currentTime = 0;
      }
      audioRef.current.volume = 0.75;
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch((err) => {
        console.warn('Audio play on open error:', err);
      });
    }

    setTimeout(() => {
      setShowEnvelope(false);
      document.body.style.overflow = '';
    }, 2500);
  };

  // Re-trigger envelope opening anytime from navbar or footer
  const handleReplayEnvelope = () => {
    setShowEnvelope(true);
    if (audioRef.current) {
      audioRef.current.currentTime = 0; // Restart music from the very start
      if (content?.enable_music ?? true) {
        audioRef.current.volume = 0.75;
        audioRef.current.play().then(() => {
          setIsPlaying(true);
        }).catch((err) => {
          console.warn('Audio replay error:', err);
        });
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Check if unpublishing is set and not an admin preview
  if (!contentLoading && content && content.is_published === false) {
    return (
      <main style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 24, textAlign: 'center' }}>
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', color: 'var(--primary-green)', marginBottom: 12 }}>
          {content?.couple_name_1 || 'Henal'} & {content?.couple_name_2 || 'Jigar'}
        </h1>
        <p style={{ maxWidth: 480, color: 'var(--muted-text)', fontSize: '1.1rem' }}>
          This wedding invitation is currently unpublished or being prepared by the couple. Please check back soon!
        </p>
      </main>
    );
  }

  const coupleNames = content ? `${content.couple_name_1} & ${content.couple_name_2}` : 'Henal & Jigar';
  const weddingFormattedDate = formatLongDate(content?.wedding_at, content?.timezone);
  const musicAudioSrc = content?.music_url?.startsWith('/')
    ? `${import.meta.env.BASE_URL.replace(/\/$/, '')}${content.music_url}`
    : content?.music_url;

  return (
    <main style={{ position: 'relative', width: '100%', minHeight: '100vh', overflowX: 'clip', paddingTop: '80px' }}>
      {/* Background Wedding Music Audio Element */}
      {musicAudioSrc && (
        <audio
          ref={audioRef}
          src={musicAudioSrc}
          loop
          preload="auto"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
        />
      )}

      {/* 1. Interactive Royal Envelope Opening Overlay (Full screen with 3D Flip & Light Burst) */}
      {showEnvelope && (
        <EnvelopeOpening
          coupleNames={coupleNames}
          initials={content?.initials || 'H & J'}
          weddingDate={weddingFormattedDate}
          lang={lang}
          onOpen={handleOpenEnvelope}
        />
      )}

      {/* 2. Ambient Falling Rose Petals & Golden Sparkles across all desktop and mobile views */}
      <FloatingPetals />

      {/* 3. Floating Bottom-Right Audio Visualizer Pill with dancing equalizer bars */}
      <MusicVisualizer
        musicUrl={content?.music_url}
        enableMusic={content?.enable_music ?? true}
        isPlaying={isPlaying}
        onTogglePlay={handleTogglePlay}
      />

      {/* 4. Local Demo Banner when running without live Supabase credentials */}
      <DemoBanner isDemo={isDemo} />

      {/* 5. Navigation Bar with Language Switcher, Audio, Replay Envelope & Quick Links */}
      <Navbar
        initials={content?.initials || 'H & J'}
        lang={lang}
        setLang={setLang}
        isPlaying={isPlaying}
        onTogglePlay={handleTogglePlay}
        enableMusic={content?.enable_music}
        onReplayEnvelope={handleReplayEnvelope}
      />

      {/* 6. Sacred Invocations & Ganesh Shloka Banner (Page 1 top of physical invitation card) */}
      <ShlokasHeader lang={lang} />

      {/* 7. Hero Section with Royal Borders, Names & Date */}
      <HeroSection content={content} lang={lang} />

      {/* 8. Couple Details (Chi. Henal - CA & Chi. Jigar - CA with Family Lineage) */}
      <CoupleSection content={content} lang={lang} />

      {/* 9. Invitation Message & Astrological Date (સ્નેહ, સંબંધ અને સાત્વિકતાનો ઐક્યોત્સવ) */}
      <StorySection content={content} lang={lang} />

      {/* 10. Live Countdown Timer */}
      <CountdownSection weddingAt={content?.wedding_at} lang={lang} />

      {/* 11. All 5 Wedding Ceremonies (Mandap Muhurat, Raas-Garba, Jaan Aagaman, Hasta Melap, Bhojan) */}
      <EventsSection events={events} content={content} lang={lang} />

      {/* 12. Celebratory Photo Gallery with Lightbox */}
      <GallerySection photos={photos} lang={lang} />

      {/* 13. Tahuko Poem by Divya (ચોકલેટ અને રમકડા જે મને રોજ અપાવતી...) */}
      <TahukoSection lang={lang} />

      {/* 14. Family Tributes (Mosaal Paksh, Snehdhin, Darshanabhilashi, Business, Nimantrak) */}
      <FamilySection lang={lang} />

      {/* 15. Venue & Directions (All Gujarat Resurgent Trust, Naroda, Ahmedabad) */}
      <VenueSection content={content} lang={lang} />

      {/* 16. Footer */}
      <Footer
        content={content}
        lang={lang}
        onReplayEnvelope={handleReplayEnvelope}
      />
    </main>
  );
}
