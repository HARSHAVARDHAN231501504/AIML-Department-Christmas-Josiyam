import { useCallback, useEffect, useRef, useState } from "react";
import { Music, VolumeX } from "lucide-react";

const FESTIVE_MELODY = [
  [659.25, 0.28], [659.25, 0.28], [659.25, 0.56],
  [659.25, 0.28], [659.25, 0.28], [659.25, 0.56],
  [659.25, 0.28], [783.99, 0.28], [523.25, 0.42], [587.33, 0.14], [659.25, 0.85],
  [698.46, 0.28], [698.46, 0.28], [698.46, 0.42], [698.46, 0.14],
  [698.46, 0.28], [659.25, 0.28], [659.25, 0.28], [659.25, 0.14], [659.25, 0.14],
  [659.25, 0.28], [587.33, 0.28], [587.33, 0.28], [659.25, 0.28], [587.33, 0.52], [783.99, 0.56],
];

export function useFestiveMusic() {
  const [isPlaying, setIsPlaying] = useState(false);
  const ctxRef = useRef(null);
  const loopTimerRef = useRef(null);
  const activeRef = useRef(false);

  const stopMusic = useCallback(() => {
    activeRef.current = false;
    setIsPlaying(false);
    if (loopTimerRef.current) {
      clearTimeout(loopTimerRef.current);
      loopTimerRef.current = null;
    }
    if (ctxRef.current) {
      ctxRef.current.close().catch(() => {});
      ctxRef.current = null;
    }
  }, []);

  const scheduleLoop = useCallback(() => {
    if (!activeRef.current || !ctxRef.current) return;
    const ctx = ctxRef.current;
    let time = ctx.currentTime + 0.05;

    FESTIVE_MELODY.forEach(([freq, dur]) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, time);

      gain.gain.setValueAtTime(0.001, time);
      gain.gain.exponentialRampToValueAtTime(0.035, time + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, time + dur * 0.92);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(time);
      osc.stop(time + dur);

      time += dur + 0.04;
    });

    const totalMs = FESTIVE_MELODY.reduce((acc, [, d]) => acc + (d + 0.04) * 1000, 0);
    loopTimerRef.current = setTimeout(() => {
      if (activeRef.current) scheduleLoop();
    }, totalMs + 350);
  }, []);

  const startMusic = useCallback(() => {
    if (activeRef.current) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    try {
      const ctx = new AudioCtx();
      ctxRef.current = ctx;
      if (ctx.state === "suspended") {
        ctx.resume().catch(() => {});
      }
      activeRef.current = true;
      setIsPlaying(true);
      scheduleLoop();
    } catch {
      setIsPlaying(false);
    }
  }, [scheduleLoop]);

  const toggleMusic = useCallback(() => {
    if (activeRef.current) {
      stopMusic();
    } else {
      startMusic();
    }
  }, [startMusic, stopMusic]);

  useEffect(() => {
    return () => stopMusic();
  }, [stopMusic]);

  return { isPlaying, startMusic, stopMusic, toggleMusic };
}

export default function MusicPlayer({ isPlaying, onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold shadow-lg backdrop-blur-md transition sm:text-sm ${
        isPlaying
          ? "border-amber-300 bg-red-700/85 text-white"
          : "border-amber-400/40 bg-black/55 text-amber-100 hover:bg-black/75"
      }`}
    >
      {isPlaying ? <Music className="h-4 w-4 animate-pulse" /> : <VolumeX className="h-4 w-4" />}
      <span>{isPlaying ? "Christmas Music: On" : "Play Christmas Music"}</span>
    </button>
  );
}
