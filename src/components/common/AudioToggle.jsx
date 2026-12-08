import React, { useState, useEffect } from 'react';
import { Play, Pause, Music } from 'lucide-react';
import { subscribeAudioState, toggleAudioPlay } from '../../utils/audio';

/**
 * Floating Circular Gold Music Button (Bottom-Right)
 * - Displays Play/Pause icon with musical indicator
 * - Luxury gold embossed circular design with glowing ring when playing
 * - Remembers user playback preference in localStorage
 */
export const AudioToggle = () => {
  const [audioState, setAudioState] = useState({ isPlaying: false, isMuted: false });

  useEffect(() => {
    return subscribeAudioState((isPlaying, isMuted) => {
      setAudioState({ isPlaying, isMuted });
    });
  }, []);

  const isPlaying = audioState.isPlaying && !audioState.isMuted;

  return (
    <div className="fixed bottom-5 right-5 z-40 select-none">
      <button
        onClick={toggleAudioPlay}
        aria-label={isPlaying ? 'Pause wedding music' : 'Play wedding music'}
        className={`relative w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 shadow-[0_6px_20px_rgba(59,76,93,0.45)] active:scale-95 group ${
          isPlaying
            ? 'bg-gradient-to-tr from-[#2B3A49] via-[#3B4C5D] to-[#52687E] border-2 border-gold-light'
            : 'bg-gradient-to-tr from-[#1E2A36] via-[#2B3A49] to-[#3B4C5D] border-2 border-gold/60 opacity-90 hover:opacity-100'
        }`}
        title={isPlaying ? 'Pause Music' : 'Play Music'}
      >
        {/* Pulsing Aura Ring when Playing */}
        {isPlaying && (
          <span className="absolute -inset-1 rounded-full border border-gold-light animate-ping opacity-60 pointer-events-none" />
        )}

        {/* Play / Pause Icon with gold metallic depth */}
        {isPlaying ? (
          <div className="relative flex items-center justify-center">
            <Pause className="w-5 h-5 text-[#FFF4D0] fill-[#FFF4D0] drop-shadow-sm" />
            <span className="absolute -top-3.5 -right-3 text-[10px] text-gold-light animate-bounce pointer-events-none">
              ♪
            </span>
          </div>
        ) : (
          <div className="relative flex items-center justify-center pl-0.5">
            <Play className="w-5 h-5 text-[#FFF4D0] fill-[#FFF4D0] drop-shadow-sm" />
          </div>
        )}
      </button>
    </div>
  );
};

export default AudioToggle;
