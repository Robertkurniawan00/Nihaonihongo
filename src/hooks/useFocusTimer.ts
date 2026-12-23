import { useState, useEffect, useRef, useCallback } from "react";
import { playCompletionChime } from "../utils/sound";

interface UseFocusTimerOptions {
  initialSoundEnabled: boolean;
  onCompleteSession: () => void;
}

export function useFocusTimer({ initialSoundEnabled, onCompleteSession }: UseFocusTimerOptions) {
  const [timerPreset, setTimerPreset] = useState<number>(25 * 60);
  const [secondsLeft, setSecondsLeft] = useState<number>(25 * 60);
  const [timerRunning, setTimerRunning] = useState<boolean>(false);
  const [timerSoundEnabled, setTimerSoundEnabled] = useState<boolean>(initialSoundEnabled);
  const endAtRef = useRef<number | null>(null);
  const secondsLeftRef = useRef<number>(secondsLeft);
  secondsLeftRef.current = secondsLeft;
  const onCompleteRef = useRef(onCompleteSession);
  onCompleteRef.current = onCompleteSession;

  useEffect(() => {
    if (!timerRunning) {
      endAtRef.current = null;
      return;
    }
    if (!endAtRef.current) {
      endAtRef.current = Date.now() + secondsLeftRef.current * 1000;
    }
    const id = window.setInterval(() => {
      if (!endAtRef.current) return;
      const remaining = Math.max(0, Math.ceil((endAtRef.current - Date.now()) / 1000));
      setSecondsLeft(remaining);
    }, 500);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  useEffect(() => {
    if (timerRunning && secondsLeft === 0) {
      endAtRef.current = null;
      setTimerRunning(false);
      onCompleteRef.current();
      if (timerSoundEnabled) {
        playCompletionChime();
      }
      if (typeof Notification !== "undefined" && Notification.permission === "granted") {
        try {
          new Notification("NihaoNihongo Focus Session Complete", {
            body: "Session logged.",
          });
        } catch {
          // ignore notification denial
        }
      }
    }
  }, [timerRunning, secondsLeft, timerSoundEnabled]);

  const handleToggleTimer = useCallback(() => {
    if (timerRunning) {
      setTimerRunning(false);
    } else {
      if (secondsLeft <= 0) {
        setSecondsLeft(timerPreset);
      }
      setTimerRunning(true);
    }
  }, [timerRunning, secondsLeft, timerPreset]);

  const handleResetTimer = useCallback(
    (presetSec: number = timerPreset) => {
      setTimerRunning(false);
      setTimerPreset(presetSec);
      setSecondsLeft(presetSec);
    },
    [timerPreset]
  );

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");

  return {
    timerPreset,
    timerRunning,
    timerSoundEnabled,
    setTimerSoundEnabled,
    mins,
    secs,
    handleToggleTimer,
    handleResetTimer,
  };
}
