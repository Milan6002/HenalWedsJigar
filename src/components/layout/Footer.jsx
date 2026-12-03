import { Link } from 'react-router-dom';
import { Mail } from 'lucide-react';
import { translations } from '../../lib/i18n';
import { scrollToSection } from '../../lib/scroll';

export default function Footer({ content, lang, onReplayEnvelope }) {
  const t = translations[lang].footer;
  const year = new Date(content?.wedding_at || '2026-12-13').getFullYear();

  return (
    <footer className="site-footer">
      <div className="footer-initials">
        {content?.couple_name_1 || 'Henal'} <span>&</span> {content?.couple_name_2 || 'Jigar'}
      </div>
      <p className="footer-tagline">
        {content?.footer_text || (lang === 'gu' ? 'શુભ વિવાહ · ૧૩ ડિસેમ્બર ૨૦૨૬ · હેનલ અને જીગર' : `Made with love · ${year}`)}
      </p>
      <p className="footer-note">
        {t.cantwait}
      </p>

      {onReplayEnvelope && (
        <div style={{ marginTop: 18, marginBottom: 12 }}>
          <button
            onClick={onReplayEnvelope}
            className="btn-outline"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: '0.82rem', padding: '6px 16px' }}
          >
            <Mail size={15} /> {lang === 'gu' ? 'કંકોત્રી ફરી ખોલો (Replay 3D Envelope)' : 'Replay Envelope Opening'}
          </button>
        </div>
      )}

      <div className="footer-bottom-links">
        <a href="#shlokas" onClick={(e) => scrollToSection(e, 'shlokas')}>{lang === 'gu' ? 'ટોચ પર જાઓ' : t.backToTop}</a>
        {/* <span>·</span>
        <Link to="/admin">{t.adminPortal}</Link> */}
      </div>
    </footer>
  );
}
