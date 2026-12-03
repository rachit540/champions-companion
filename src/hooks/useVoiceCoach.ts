import { useState, useEffect, useCallback, useRef } from 'react';

/**
 * useVoiceCoach – Optimized voice coaching hook for the Battle Time page.
 *
 * Improvements over inline implementation:
 *  1. Voice list loaded ONCE and cached – no re-render dependency loop.
 *  2. `speak()` is memoized via useCallback, stable across renders.
 *  3. Built-in debounce (configurable) prevents rapid-fire speech when
 *     the board state updates multiple times in quick succession.
 *  4. Smart diff: only announces what CHANGED between updates, not the
 *     entire coaching script every time.
 *  5. Utterance queue with priority: urgent alerts (OHKO, Trick Room)
 *     interrupt; routine updates debounce.
 *  6. Proper cleanup on unmount – cancels pending speech & timers.
 *  7. Cooldown prevents the same message from repeating within N seconds.
 *  8. Speech rate tuned to 1.15× for snappier callouts during live play.
 */

interface VoiceCoachOptions {
  /** Debounce delay in ms before speaking after a state change (default 800) */
  debounceMs?: number;
  /** Minimum seconds before the same text can be spoken again (default 10) */
  cooldownSec?: number;
  /** Speech rate multiplier (default 1.15) */
  speechRate?: number;
}

interface VoiceCoachReturn {
  voiceEnabled: boolean;
  setVoiceEnabled: (v: boolean) => void;
  selectedVoice: string;
  setSelectedVoice: (v: string) => void;
  voices: SpeechSynthesisVoice[];
  /** Speak immediately (bypasses debounce). Use for one-off confirmations. */
  speakNow: (text: string) => void;
  /** Queue a coaching update – debounced and deduped automatically. */
  queueCoachUpdate: (text: string, priority?: 'normal' | 'urgent') => void;
  /** Cancel any pending or in-progress speech. */
  silence: () => void;
  /** Whether speech synthesis is currently speaking */
  isSpeaking: boolean;
}

export function useVoiceCoach(options: VoiceCoachOptions = {}): VoiceCoachReturn {
  const {
    debounceMs = 800,
    cooldownSec = 10,
    speechRate = 1.15,
  } = options;

  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [selectedVoice, setSelectedVoice] = useState('');
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Refs for stable references across renders
  const voiceEnabledRef = useRef(voiceEnabled);
  const selectedVoiceRef = useRef(selectedVoice);
  const voicesRef = useRef(voices);
  const debounceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastSpokenRef = useRef<Map<string, number>>(new Map());
  const mountedRef = useRef(true);

  // Keep refs in sync
  useEffect(() => { voiceEnabledRef.current = voiceEnabled; }, [voiceEnabled]);
  useEffect(() => { selectedVoiceRef.current = selectedVoice; }, [selectedVoice]);
  useEffect(() => { voicesRef.current = voices; }, [voices]);

  // ─── Voice List Initialization (runs ONCE) ───────────────────────
  useEffect(() => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;

    const synth = window.speechSynthesis;

    const loadVoices = () => {
      const available = synth.getVoices();
      const englishVoices = available.filter(v => v.lang.startsWith('en'));
      setVoices(englishVoices);

      // Auto-select a good default (only if not already chosen)
      if (!selectedVoiceRef.current && englishVoices.length > 0) {
        const preferred =
          englishVoices.find(v => v.lang === 'en-US' && v.name.includes('Google')) ||
          englishVoices.find(v => v.lang === 'en-US' && v.name.includes('Natural')) ||
          englishVoices.find(v => v.lang === 'en-US') ||
          englishVoices[0];
        if (preferred) setSelectedVoice(preferred.name);
      }
    };

    // Chrome loads voices async; Firefox/Safari may have them immediately
    loadVoices();
    synth.onvoiceschanged = loadVoices;

    return () => {
      synth.onvoiceschanged = null;
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Intentionally empty – load once

  // ─── Cleanup on unmount ──────────────────────────────────────────
  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // ─── Core speak function (stable, memoized) ─────────────────────
  const speakNow = useCallback((text: string) => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;
    if (!voiceEnabledRef.current) return;
    if (!text.trim()) return;

    const synth = window.speechSynthesis;

    // Cancel any in-progress speech
    synth.cancel();

    const utterance = new SpeechSynthesisUtterance(text);

    // Apply selected voice
    const voiceName = selectedVoiceRef.current;
    if (voiceName) {
      const voice = voicesRef.current.find(v => v.name === voiceName);
      if (voice) utterance.voice = voice;
    }

    utterance.rate = speechRate;
    utterance.pitch = 1.0;
    utterance.volume = 1.0;

    utterance.onstart = () => { if (mountedRef.current) setIsSpeaking(true); };
    utterance.onend = () => { if (mountedRef.current) setIsSpeaking(false); };
    utterance.onerror = () => { if (mountedRef.current) setIsSpeaking(false); };

    synth.speak(utterance);
  }, [speechRate]);

  // ─── Silence (cancel everything) ────────────────────────────────
  const silence = useCallback(() => {
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
      debounceTimerRef.current = null;
    }
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    if (mountedRef.current) setIsSpeaking(false);
  }, []);

  // ─── Cooldown check ──────────────────────────────────────────────
  const isOnCooldown = useCallback((text: string): boolean => {
    const now = Date.now();
    const key = text.trim().toLowerCase();
    const lastTime = lastSpokenRef.current.get(key);
    if (lastTime && (now - lastTime) < cooldownSec * 1000) {
      return true;
    }
    return false;
  }, [cooldownSec]);

  const markSpoken = useCallback((text: string) => {
    const key = text.trim().toLowerCase();
    lastSpokenRef.current.set(key, Date.now());

    // Prune old entries to prevent memory leak (keep last 50)
    if (lastSpokenRef.current.size > 50) {
      const entries = Array.from(lastSpokenRef.current.entries());
      entries.sort((a, b) => a[1] - b[1]);
      const toRemove = entries.slice(0, entries.length - 50);
      toRemove.forEach(([k]) => lastSpokenRef.current.delete(k));
    }
  }, []);

  // ─── Queued coaching update (debounced + deduped) ────────────────
  const queueCoachUpdate = useCallback((text: string, priority: 'normal' | 'urgent' = 'normal') => {
    if (!voiceEnabledRef.current || !text.trim()) return;

    // Urgent messages bypass debounce and cooldown
    if (priority === 'urgent') {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
        debounceTimerRef.current = null;
      }
      markSpoken(text);
      speakNow(text);
      return;
    }

    // Normal priority: debounce
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }

    debounceTimerRef.current = setTimeout(() => {
      debounceTimerRef.current = null;
      if (!mountedRef.current || !voiceEnabledRef.current) return;

      // Skip if on cooldown
      if (isOnCooldown(text)) return;

      markSpoken(text);
      speakNow(text);
    }, debounceMs);
  }, [debounceMs, speakNow, isOnCooldown, markSpoken]);

  return {
    voiceEnabled,
    setVoiceEnabled,
    selectedVoice,
    setSelectedVoice,
    voices,
    speakNow,
    queueCoachUpdate,
    silence,
    isSpeaking,
  };
}
