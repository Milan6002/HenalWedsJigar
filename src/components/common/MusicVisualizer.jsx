import { useState, useEffect, useRef } from 'react';

/**
 * Floating Audio Equalizer pill button (bottom right corner)
 * Matches the interactive audio visualizer pill seen in the reference video.
 */
export default function MusicVisualizer({ musicUrl, enableMusic, isPlaying, onTogglePlay }) {
  if (!enableMusic || !musicUrl) return null;

  return (
    <div className="audio-visualizer-container">
      <button
        onClick={onTogglePlay}
        className={`audio-visualizer-pill ${isPlaying ? 'playing' : ''}`}
        aria-label={isPlaying ? 'Pause wedding soundtrack' : 'Play wedding soundtrack'}
        title={isPlaying ? 'Pause music' : 'Play music'}
      >
        <span className="equalizer-bars">
          <span className="bar bar-1" />
          <span className="bar bar-2" />
          <span className="bar bar-3" />
          <span className="bar bar-4" />
        </span>
      </button>
    </div>
  );
}
