import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';

import { selectVoice } from '../utils/narration';

const SoundContext = createContext();
const clips = new Map(Object.entries(__ORUKKAM_CLIPS__));

export const useSound = () => useContext(SoundContext);

export const SoundProvider = ({ children }) => {
  const [isMuted, setIsMuted] = useState(() => localStorage.getItem('orukkam_muted') === 'true');
  const voices = useRef([]);
  const audioCtxRef = useRef(null);
  const activeClip = useRef(null);
  const stopSpeech = useCallback(() => {
    const clip = activeClip.current;
    activeClip.current = null;
    if (clip) {
      clip.onended = null;
      clip.onerror = null;
      clip.pause();
    }
    window.speechSynthesis?.cancel();
  }, []);
  useEffect(() => stopSpeech, [stopSpeech]);

  // Load available speech synthesis voices
  useEffect(() => {
    if ('speechSynthesis' in window) {
      const updateVoices = () => {
        const available = window.speechSynthesis.getVoices();
        if (available && available.length > 0) {
          voices.current = available;
        }
      };

      updateVoices();
      window.speechSynthesis.addEventListener('voiceschanged', updateVoices);
      return () => window.speechSynthesis.removeEventListener('voiceschanged', updateVoices);
    }
  }, []);

  // Initialize Audio Context on user interaction
  const initAudio = () => {
    try {
      if (!audioCtxRef.current) {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (AudioContext) {
          audioCtxRef.current = new AudioContext();
        }
      }
      if (audioCtxRef.current && audioCtxRef.current.state === 'suspended') {
        audioCtxRef.current.resume();
      }
    } catch (e) {
      console.warn('Audio Context init warning', e);
    }
  };

  useEffect(() => {
    localStorage.setItem('orukkam_muted', isMuted);
    if (isMuted) stopSpeech();
  }, [isMuted, stopSpeech]);

  const speakText = (text, lang = 'ml-IN', onFinish) => {
    if (isMuted || !text) return false;
    stopSpeech();
    const speakOnDevice = () => {
      if (!window.speechSynthesis) return false;
      try {
        const utterance = new SpeechSynthesisUtterance(text);
        const liveVoices = window.speechSynthesis.getVoices();
        const voice = selectVoice(liveVoices.length ? liveVoices : voices.current, lang);
        if (voice) utterance.voice = voice;
        utterance.lang = voice?.lang || lang;
        utterance.rate = 0.92;
        utterance.pitch = 1;
        utterance.onend = () => onFinish?.();
        utterance.onerror = event => onFinish?.(event.error);
        window.speechSynthesis.speak(utterance);
        return true;
      } catch {
        return false;
      }
    };

    const key = lang.startsWith('en') && clips.get(text);
    if (!key) return speakOnDevice();
    const clip = new Audio(import.meta.env.BASE_URL + 'narration/' + key + '.mp3');
    activeClip.current = clip;
    clip.onended = () => {
      if (activeClip.current !== clip) return;
      activeClip.current = null;
      onFinish?.();
    };
    const fallback = () => {
      if (activeClip.current !== clip) return;
      activeClip.current = null;
      if (!speakOnDevice()) onFinish?.('audio-unavailable');
    };
    clip.onerror = fallback;
    clip.play().catch(fallback);
    return true;
  };

  const speakMalayalam = (text) => speakText(text, 'ml-IN');
  const speakUKEnglish = (text) => speakText(text, 'en-IN');

  // Helper for chords/sequences
  const playNote = (ctx, freq, time, duration, type = 'sine') => {
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.type = type;
      osc.frequency.setValueAtTime(freq, time);

      gain.gain.setValueAtTime(0.085, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + duration);

      osc.start(time);
      osc.stop(time + duration);
    } catch {
      // Audio fallback
    }
  };

  // Synth Engine for Game SFX
  const playSound = (type) => {
    if (isMuted) return;
    initAudio();

    const ctx = audioCtxRef.current;
    if (!ctx) return;

    try {
      const now = ctx.currentTime;

      switch (type) {
        case 'click': {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.type = 'sine';
          osc.frequency.setValueAtTime(800, now);
          osc.frequency.exponentialRampToValueAtTime(300, now + 0.08);
          gain.gain.setValueAtTime(0.25, now);
          gain.gain.exponentialRampToValueAtTime(0.01, now + 0.08);
          osc.start(now);
          osc.stop(now + 0.08);
          break;
        }

        case 'pop': {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(300, now);
          osc.frequency.linearRampToValueAtTime(650, now + 0.12);
          gain.gain.setValueAtTime(0.25, now);
          gain.gain.exponentialRampToValueAtTime(0.01, now + 0.12);
          osc.start(now);
          osc.stop(now + 0.12);
          break;
        }

        case 'doorOpen': {
          // Magical door opening sound (mystic sweeping chime)
          playNote(ctx, 392.0, now, 0.2, 'sine'); // G4
          playNote(ctx, 523.25, now + 0.1, 0.25, 'triangle'); // C5
          playNote(ctx, 659.25, now + 0.2, 0.3, 'sine'); // E5
          playNote(ctx, 783.99, now + 0.3, 0.45, 'triangle'); // G5
          playNote(ctx, 1046.5, now + 0.4, 0.6, 'sine'); // C6
          break;
        }

        case 'energyRecharge': {
          // Electric energetic power-up chime
          playNote(ctx, 300, now, 0.1, 'sawtooth');
          playNote(ctx, 450, now + 0.08, 0.1, 'sine');
          playNote(ctx, 600, now + 0.16, 0.15, 'triangle');
          playNote(ctx, 800, now + 0.25, 0.35, 'sine');
          break;
        }

        case 'correct': {
          // Cheerful rising major chime
          playNote(ctx, 523.25, now, 0.1, 'sine'); // C5
          playNote(ctx, 659.25, now + 0.08, 0.1, 'sine'); // E5
          playNote(ctx, 783.99, now + 0.16, 0.25, 'sine'); // G5
          break;
        }

        case 'wrong': {
          // Low gentle buzz (non-punishing)
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(180, now);
          osc.frequency.linearRampToValueAtTime(110, now + 0.25);
          gain.gain.setValueAtTime(0.2, now);
          gain.gain.linearRampToValueAtTime(0.01, now + 0.25);
          osc.start(now);
          osc.stop(now + 0.25);
          break;
        }

        case 'levelUp': {
          // Victory Fanfare
          playNote(ctx, 523.25, now, 0.12, 'sine'); // C5
          playNote(ctx, 659.25, now + 0.12, 0.12, 'sine'); // E5
          playNote(ctx, 783.99, now + 0.24, 0.15, 'sine'); // G5
          playNote(ctx, 1046.5, now + 0.38, 0.45, 'triangle'); // C6
          break;
        }

        default:
          break;
      }
    } catch (e) {
      console.warn('Sound play error', e);
    }
  };

  return (
    <SoundContext.Provider value={{ isMuted, setIsMuted, playSound, stopSpeech, speakText, speakMalayalam, speakUKEnglish }}>
      {children}
    </SoundContext.Provider>
  );
};
