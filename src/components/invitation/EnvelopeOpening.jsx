import { useState } from 'react';

/**
 * High-fidelity Royal Wedding Envelope Opening Experience
 * Based on the reference video from myinvitations.io:
 * - Hanging brass lanterns with candle flicker
 * - Seamless royal envelope with floral embellishments
 * - 3D flap flip animation
 * - Golden radiant sunburst & bokeh sparkle burst
 * - Elegant inner letter card gliding upward
 * - Smooth cross-fade into the invitation website
 */
export default function EnvelopeOpening({ coupleNames, initials, onOpen, weddingDate, lang = 'gu' }) {
  const [openingState, setOpeningState] = useState('sealed'); // 'sealed' | 'opening' | 'opened'

  const isGujarati = lang === 'gu';

  const handleOpen = () => {
    if (openingState !== 'sealed') return;

    setOpeningState('opening');

    // Trigger background audio playback via user interaction
    if (onOpen) onOpen();

    // After animation sequence finishes, dismiss overlay
    setTimeout(() => {
      setOpeningState('opened');
      document.body.style.overflow = '';
    }, 2500);
  };

  if (openingState === 'opened') return null;

  return (
    <div
      className={`envelope-overlay ${openingState === 'opening' ? 'is-opening' : ''}`}
      onClick={handleOpen}
      role="button"
      tabIndex={0}
      aria-label={isGujarati ? "કંકોત્રી ખોલવા માટે ક્લિક કરો" : "Click or tap anywhere to open wedding invitation envelope"}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') handleOpen();
      }}
    >
      {/* Background radial ambiance */}
      <div className="envelope-ambiance" />

      {/* Hanging Brass Lanterns */}
      <div className="hanging-lantern lantern-left" aria-hidden="true">
        <div className="lantern-cord" />
        <div className="lantern-housing">
          <div className="lantern-flame" />
        </div>
      </div>

      <div className="hanging-lantern lantern-right" aria-hidden="true">
        <div className="lantern-cord" />
        <div className="lantern-housing">
          <div className="lantern-flame" />
        </div>
      </div>

      {/* Center Envelope Structure */}
      <div className="envelope-3d-scene">
        <div className="envelope-card-container">

          {/* Golden Sunburst Light Burst */}
          <div className="sunburst-rays" />
          <div className="stardust-glow" />

          {/* Inner Invitation Card (glides up out of the pocket) */}
          <div className="inner-card">
            <div className="inner-card-border">
              <p className="inner-card-pretitle">{isGujarati ? '॥ શ્રી ગણેશાય નમઃ ॥' : 'WEDDING CELEBRATION'}</p>
              <h2 className="inner-card-names">{coupleNames || (isGujarati ? 'હેનલ અને જીગર' : 'Henal & Jigar')}</h2>
              <div className="inner-card-monogram">{initials || 'H & J'}</div>
              <p className="inner-card-date">{isGujarati ? '૧૩ ડિસેમ્બર ૨૦૨૬' : (weddingDate || '13 December 2026')}</p>
              <span className="inner-card-cue">{isGujarati ? '✦ આપનું હાર્દિક સ્વાગત છે ✦' : '✦ You are warmly invited ✦'}</span>
            </div>
          </div>

          {/* Envelope Pocket Back Liner */}
          <div className="envelope-back" />

          {/* Envelope Front Pocket (Seamless SVG construction) */}
          <svg
            className="envelope-front-svg"
            viewBox="0 0 500 620"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="pocketGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#ECD2C4" />
                <stop offset="100%" stopColor="#DFBFAD" />
              </linearGradient>
              <linearGradient id="sideLeftGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#E5C7B7" />
                <stop offset="100%" stopColor="#D8B5A2" />
              </linearGradient>
              <linearGradient id="sideRightGrad" x1="100%" y1="0%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="#E5C7B7" />
                <stop offset="100%" stopColor="#D8B5A2" />
              </linearGradient>
            </defs>

            {/* Left triangular flap */}
            <path d="M 0,0 L 250,340 L 0,620 Z" fill="url(#sideLeftGrad)" />
            {/* Right triangular flap */}
            <path d="M 500,0 L 250,340 L 500,620 Z" fill="url(#sideRightGrad)" />
            {/* Bottom triangular flap */}
            <path d="M 0,620 L 250,300 L 500,620 Z" fill="url(#pocketGrad)" stroke="#D4B988" strokeWidth="1" />
          </svg>

          {/* 3D Top Flap (flips open upward) */}
          <div className="envelope-flap-3d">
            <svg
              className="flap-svg"
              viewBox="0 0 500 330"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="flapGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#EAD0C2" />
                  <stop offset="100%" stopColor="#F6DFD2" />
                </linearGradient>
              </defs>
              <path
                d="M 0,0 L 250,320 L 500,0 Z"
                fill="url(#flapGrad)"
                stroke="#D4B988"
                strokeWidth="1.5"
              />
            </svg>

            <div className="flap-content">
              <span className="flap-flourish">❧ ✦ ❧</span>
              <h1 className="flap-title">{isGujarati ? 'શુભ લગ્ન નિમંત્રણ' : 'You are Invited'}</h1>
              <span className="flap-flourish">❧ ✦ ❧</span>
            </div>
          </div>

          {/* Central 3D Golden Wax Seal Button */}
          <div className="wax-seal-wrapper">
            <div className="wax-seal-button">
              <div className="wax-seal-outer">
                <div className="wax-seal-interior">
                  <span className="seal-text-script">{isGujarati ? 'ખોલો' : 'Tap'}</span>
                  <span className="seal-text-sub">{isGujarati ? 'OPEN' : 'to Open'}</span>
                  <span className="seal-sparkle">✧</span>
                </div>
              </div>
              <div className="seal-pulse-glow" />
            </div>
          </div>

        </div>

        {/* Floating Tap to Open Callout */}
        <div className="envelope-tap-helper" style={{
          marginTop: 20,
          textAlign: 'center',
          fontFamily: 'var(--font-serif)',
          fontSize: '1rem',
          letterSpacing: '0.12em',
          color: 'var(--primary-green)',
          background: 'rgba(255, 255, 255, 0.75)',
          padding: '8px 20px',
          borderRadius: 30,
          border: '1px solid rgba(185, 155, 105, 0.4)',
          boxShadow: '0 4px 15px rgba(62, 81, 69, 0.08)',
          pointerEvents: 'none'
        }}>
          {isGujarati ? '✦ કંકોત્રી ખોલવા ક્લિક કરો · Tap to Open ✦' : '✦ Click anywhere to open envelope ✦'}
        </div>
      </div>
    </div>
  );
}
