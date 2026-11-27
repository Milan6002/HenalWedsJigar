import { Volume2, VolumeX } from 'lucide-react';

export default function MusicPlayer({ isPlaying, onTogglePlay, enableMusic = true }) {
  if (!enableMusic) return null;

  return (
    <button
      onClick={onTogglePlay}
      className={`music-toggle-btn ${isPlaying ? 'playing' : ''}`}
      aria-label={isPlaying ? 'Pause background wedding music' : 'Play background wedding music'}
      title={isPlaying ? 'Pause wedding music' : 'Play wedding music'}
    >
      {isPlaying ? <Volume2 size={18} /> : <VolumeX size={18} />}
    </button>
  );
}
