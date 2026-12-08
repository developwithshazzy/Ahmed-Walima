/**
 * Audio Manager for Ambient Wedding Music
 * Handles playback of /music.mp3 with soft volume fade-in,
 * Web Audio API melodic harmonic chime fallback, and persistent state in localStorage.
 */

const STORAGE_KEY = 'wedding_invitation_music_muted';

let audioElement = null;
let audioContext = null;

// Read user preference from localStorage
const getSavedMutedPreference = () => {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
};

let isMutedState = getSavedMutedPreference();
let isAudioPlaying = false;
const listeners = new Set();

const notifyListeners = () => {
  listeners.forEach((fn) => fn(isAudioPlaying, isMutedState));
};

export const subscribeAudioState = (listener) => {
  listeners.add(listener);
  listener(isAudioPlaying, isMutedState);
  return () => listeners.delete(listener);
};

// Gentle ambient chord synth fallback (Raag Yaman / romantic meditative mood)
const playAmbientChimeFallback = () => {
  try {
    if (isMutedState) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!audioContext) {
      audioContext = new AudioCtx();
    }
    if (audioContext.state === 'suspended') {
      audioContext.resume();
    }

    // Gentle resonant notes (frequencies in Hz: D4, F#4, A4, C#5, E5)
    const notes = [293.66, 369.99, 440.0, 554.37, 659.25, 739.99];
    notes.forEach((freq, index) => {
      setTimeout(() => {
        if (!audioContext || isMutedState) return;
        const osc = audioContext.createOscillator();
        const gain = audioContext.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, audioContext.currentTime);

        gain.gain.setValueAtTime(0, audioContext.currentTime);
        gain.gain.linearRampToValueAtTime(0.04, audioContext.currentTime + 0.1);
        gain.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + 3.0);

        osc.connect(gain);
        gain.connect(audioContext.destination);

        osc.start();
        osc.stop(audioContext.currentTime + 3.2);
      }, index * 260);
    });
  } catch (err) {
    console.warn('Web Audio fallback not supported:', err);
  }
};

export const initAndPlayMusic = async () => {
  if (isMutedState) {
    return;
  }

  try {
    if (!audioElement) {
      audioElement = new Audio('/music.mp3');
      audioElement.loop = true;
      audioElement.volume = 0;
    }

    const playPromise = audioElement.play();

    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          isAudioPlaying = true;
          notifyListeners();
          // Fade in volume smoothly over 2 seconds
          let vol = 0;
          const fadeInterval = setInterval(() => {
            if (!audioElement || isMutedState) {
              clearInterval(fadeInterval);
              return;
            }
            vol = Math.min(0.65, vol + 0.05);
            audioElement.volume = vol;
            if (vol >= 0.65) clearInterval(fadeInterval);
          }, 120);
        })
        .catch((e) => {
          console.info('Audio playback fallback triggered:', e);
          playAmbientChimeFallback();
        });
    }

    playAmbientChimeFallback();
  } catch (err) {
    console.warn('Could not initialize audio:', err);
    playAmbientChimeFallback();
  }
};

export const toggleAudioPlay = () => {
  if (!audioElement) {
    // If not yet started, initialize and start
    isMutedState = false;
    try {
      localStorage.setItem(STORAGE_KEY, 'false');
    } catch {}
    initAndPlayMusic();
    return;
  }

  if (isAudioPlaying) {
    audioElement.pause();
    isAudioPlaying = false;
    isMutedState = true;
    try {
      localStorage.setItem(STORAGE_KEY, 'true');
    } catch {}
  } else {
    audioElement.play().catch(() => {});
    isAudioPlaying = true;
    isMutedState = false;
    try {
      localStorage.setItem(STORAGE_KEY, 'false');
    } catch {}
  }
  notifyListeners();
};

export const getAudioState = () => ({
  isPlaying: isAudioPlaying,
  isMuted: isMutedState,
});
