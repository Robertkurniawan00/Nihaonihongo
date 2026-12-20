import { useState, useEffect, useCallback } from "react";
import type { ProgramType } from "../data/curriculumData";
import {
  setPreferredVoiceURI,
  speakWithFallback,
  stopAllSpeech,
} from "../utils/pronunciation";

interface UseAudioEngineOptions {
  initialSpeechRate: number;
  initialVoiceJa: string;
  initialVoiceZh: string;
}

export function useAudioEngine({
  initialSpeechRate,
  initialVoiceJa,
  initialVoiceZh,
}: UseAudioEngineOptions) {
  const [playingAudioId, setPlayingAudioId] = useState<string | null>(null);
  const [speechRate, setSpeechRate] = useState<number>(initialSpeechRate);
  const [preferredVoiceJa, setPreferredVoiceJa] = useState<string>(initialVoiceJa);
  const [preferredVoiceZh, setPreferredVoiceZh] = useState<string>(initialVoiceZh);
  const [goServiceStatus, setGoServiceStatus] = useState<"unknown" | "online" | "offline">(
    "unknown"
  );

  useEffect(() => {
    setPreferredVoiceURI("JLPT", preferredVoiceJa);
    setPreferredVoiceURI("HSK", preferredVoiceZh);
  }, [preferredVoiceJa, preferredVoiceZh]);

  useEffect(() => {
    return () => {
      stopAllSpeech();
    };
  }, []);

  const handleCheckGoService = useCallback(async () => {
    try {
      const controller = new AbortController();
      const timeout = window.setTimeout(() => controller.abort(), 1500);
      const res = await fetch("http://localhost:8080/health", { signal: controller.signal });
      window.clearTimeout(timeout);
      setGoServiceStatus(res.ok ? "online" : "offline");
    } catch {
      setGoServiceStatus("offline");
    }
  }, []);

  useEffect(() => {
    void handleCheckGoService();
  }, [handleCheckGoService]);

  const speakText = useCallback(
    (text: string, prog: ProgramType, trackId?: string, rateOverride?: number) => {
      if (trackId && playingAudioId === trackId) {
        stopAllSpeech();
        setPlayingAudioId(null);
        return;
      }
      void speakWithFallback({
        text,
        program: prog,
        rate: rateOverride ?? speechRate,
        goServiceOnline: goServiceStatus === "online",
        onStart: trackId ? () => setPlayingAudioId(trackId) : undefined,
        onEnd: trackId ? () => setPlayingAudioId(null) : undefined,
        onError: trackId ? () => setPlayingAudioId(null) : undefined,
      });
    },
    [playingAudioId, speechRate, goServiceStatus]
  );

  return {
    playingAudioId,
    speechRate,
    setSpeechRate,
    preferredVoiceJa,
    setPreferredVoiceJa,
    preferredVoiceZh,
    setPreferredVoiceZh,
    goServiceStatus,
    handleCheckGoService,
    speakText,
  };
}
