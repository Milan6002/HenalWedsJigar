import { useState } from 'react';
import { Menu, X, Share2, Check, Mail } from 'lucide-react';
import MusicPlayer from '../common/MusicPlayer';
import { translations } from '../../lib/i18n';
import { scrollToSection } from '../../lib/scroll';

export default function Navbar({ initials, lang, setLang, isPlaying, onTogglePlay, enableMusic, onReplayEnvelope }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const t = translations[lang].nav;
  const tShare = translations[lang].share;

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `હેનલ અને જીગર - શુભ લગ્ન નિમંત્રણ | Henal & Jigar Wedding Invitation`,
          text: `સહર્ષ ખુશાલી સાથે જણાવવાનું કે અમારા કન્યા ચિ. હેનલ તથા વર ચિ. જીગર ના શુભ લગ્ન પ્રસંગે આપનું હાર્દિક સ્વાગત છે.`,
          url: window.location.href,
        });
        return;
      } catch (err) {
        if (err.name !== 'AbortError') console.warn('Share error:', err);
      }
    }

    // Fallback: Copy to clipboard
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (err) {
      console.warn('Clipboard write failed:', err);
    }
  };

  const closeMenu = () => setMenuOpen(false);

  const handleNavClick = (e, id) => {
    closeMenu();
    scrollToSection(e, id);
  };

  return (
    <header className="site-header">
      <nav className="site-nav" aria-label="Main Navigation">
        <a href="#hero" className="nav-brand" onClick={(e) => handleNavClick(e, 'hero')}>
          {initials || 'H & J'}
        </a>

        <div className="nav-links-desktop">
          <a href="#shlokas" onClick={(e) => handleNavClick(e, 'shlokas')}>{lang === 'gu' ? 'શ્લોક' : 'Invocations'}</a>
          <a href="#story" onClick={(e) => handleNavClick(e, 'story')}>{t.story}</a>
          <a href="#countdown" onClick={(e) => handleNavClick(e, 'countdown')}>{translations[lang].countdown.eyebrow}</a>
          <a href="#celebrations" onClick={(e) => handleNavClick(e, 'celebrations')}>{t.celebration}</a>
          <a href="#tahuko" onClick={(e) => handleNavClick(e, 'tahuko')}>{lang === 'gu' ? 'ટહૂકો' : 'Tahuko'}</a>
          <a href="#family" onClick={(e) => handleNavClick(e, 'family')}>{lang === 'gu' ? 'પરિવાર' : 'Family'}</a>
          <a href="#venue" onClick={(e) => handleNavClick(e, 'venue')}>{t.venue}</a>
          <a href="#gallery" onClick={(e) => handleNavClick(e, 'gallery')}>{t.gallery}</a>
        </div>

        <div className="nav-actions">
          {onReplayEnvelope && (
            <button
              onClick={onReplayEnvelope}
              className="music-toggle-btn"
              aria-label={lang === 'gu' ? 'કંકોત્રી ફરી ખોલો' : 'Replay Envelope'}
              title={lang === 'gu' ? 'કંકોત્રી ફરી ખોલો' : 'Replay Envelope'}
              style={{ color: 'var(--antique-gold)' }}
            >
              <Mail size={17} />
            </button>
          )}

          <button
            onClick={() => setLang(lang === 'en' ? 'gu' : 'en')}
            className="lang-toggle"
            aria-label={`Switch language to ${lang === 'en' ? 'Gujarati' : 'English'}`}
            title="Toggle between English and Gujarati"
          >
            {lang === 'en' ? 'ગુજરાતી' : 'English'}
          </button>

          <MusicPlayer isPlaying={isPlaying} onTogglePlay={onTogglePlay} enableMusic={enableMusic} />

          <button
            onClick={handleShare}
            className="music-toggle-btn"
            aria-label={tShare.button}
            title={copied ? tShare.copied : tShare.button}
          >
            {copied ? <Check size={17} style={{ color: 'var(--success)' }} /> : <Share2 size={17} />}
          </button>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="menu-toggle-btn"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      <div className={`mobile-menu-drawer ${menuOpen ? 'open' : ''}`}>
        <a href="#shlokas" onClick={(e) => handleNavClick(e, 'shlokas')}>{lang === 'gu' ? 'શ્લોક (Invocations)' : 'Invocations'}</a>
        <a href="#story" onClick={(e) => handleNavClick(e, 'story')}>{t.story}</a>
        <a href="#countdown" onClick={(e) => handleNavClick(e, 'countdown')}>{translations[lang].countdown.eyebrow}</a>
        <a href="#celebrations" onClick={(e) => handleNavClick(e, 'celebrations')}>{t.celebration}</a>
        <a href="#tahuko" onClick={(e) => handleNavClick(e, 'tahuko')}>{lang === 'gu' ? 'ટહૂકો (Tahuko)' : 'Tahuko'}</a>
        <a href="#family" onClick={(e) => handleNavClick(e, 'family')}>{lang === 'gu' ? 'પરિવાર (Family Lineage)' : 'Family'}</a>
        <a href="#venue" onClick={(e) => handleNavClick(e, 'venue')}>{t.venue}</a>
        <a href="#gallery" onClick={(e) => handleNavClick(e, 'gallery')}>{t.gallery}</a>
        {onReplayEnvelope && (
          <button
            onClick={() => {
              closeMenu();
              onReplayEnvelope();
            }}
            className="btn-outline"
            style={{ margin: '16px auto 0', display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.85rem' }}
          >
            <Mail size={16} /> {lang === 'gu' ? 'કંકોત્રી ફરી ખોલો' : 'Replay Envelope'}
          </button>
        )}
      </div>
    </header>
  );
}
