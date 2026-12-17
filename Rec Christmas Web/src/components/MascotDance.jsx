import React, { useEffect, useRef, useState } from "react";
import { Music, PartyPopper, Sparkles } from "lucide-react";
import { MASCOT_STATES } from "./AdhiMascot";

const DANCE_SEQUENCE = [
  { state: MASCOT_STATES.WELCOME, label: "1. Entrance Bounce", duration: 1500 },
  { state: MASCOT_STATES.DANCE, label: "2. Left-Right Groove", duration: 2400 },
  { state: MASCOT_STATES.GREETING, label: "3. Gentle Sway", duration: 2200 },
  { state: MASCOT_STATES.DANCE, label: "4. Rhythmic Bouncing", duration: 2600 },
  { state: MASCOT_STATES.CELEBRATION, label: "5. Celebration Dance", duration: 2400 },
  { state: MASCOT_STATES.GOODBYE, label: "6. Final Greeting Pose", duration: 1800 },
];

const STATE_BUTTONS = [
  { state: MASCOT_STATES.IDLE, label: "Gentle Float" },
  { state: MASCOT_STATES.WELCOME, label: "Entrance Bounce" },
  { state: MASCOT_STATES.GREETING, label: "Greeting Move" },
  { state: MASCOT_STATES.DANCE, label: "Christmas Dance" },
  { state: MASCOT_STATES.CELEBRATION, label: "Celebration" },
  { state: MASCOT_STATES.GOODBYE, label: "Farewell Wave" },
];

export default function MascotDance({
  mascotState,
  onChangeState,
  onStartFestiveMusic,
  isMusicPlaying,
  onToggleMusic,
}) {
  const [isSequenceRunning, setIsSequenceRunning] = useState(false);
  const [activeStepLabel, setActiveStepLabel] = useState("");
  const timersRef = useRef([]);

  const clearSequence = () => {
    timersRef.current.forEach((t) => clearTimeout(t));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearSequence();
  }, []);

  const runDanceSequence = () => {
    clearSequence();
    setIsSequenceRunning(true);
    onStartFestiveMusic?.();

    let elapsed = 0;
    DANCE_SEQUENCE.forEach((step) => {
      const t = setTimeout(() => {
        onChangeState(step.state);
        setActiveStepLabel(step.label);
      }, elapsed);
      timersRef.current.push(t);
      elapsed += step.duration;
    });

    const endTimer = setTimeout(() => {
      setIsSequenceRunning(false);
      setActiveStepLabel("");
      onChangeState(MASCOT_STATES.IDLE);
    }, elapsed);
    timersRef.current.push(endTimer);
  };

  return (
    <div className="festive-glass rounded-3xl p-4 sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 text-base font-bold text-amber-300 sm:text-lg">
          <PartyPopper className="h-5 w-5 text-red-400" />
          <span>Aadhi&apos;s Christmas Dance Stage</span>
        </h2>

        <button
          type="button"
          onClick={onToggleMusic}
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold transition ${
            isMusicPlaying
              ? "border-emerald-300 bg-emerald-700/80 text-white"
              : "border-amber-300/40 bg-black/35 text-amber-100 hover:bg-black/55"
          }`}
        >
          <Music className="h-3.5 w-3.5" />
          <span>{isMusicPlaying ? "Music: On" : "Music: Off"}</span>
        </button>
      </div>

      <button
        type="button"
        onClick={runDanceSequence}
        className="mb-3 inline-flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-amber-300 bg-gradient-to-r from-red-700 via-rose-600 to-amber-600 px-5 py-3 text-sm font-extrabold text-white shadow-[0_10px_28px_rgba(220,38,38,0.4)] transition hover:brightness-110 sm:text-base"
      >
        <Sparkles className="h-5 w-5" />
        <span>Celebrate Christmas with Aadhi!</span>
      </button>

      {isSequenceRunning && activeStepLabel && (
        <div className="mb-3 rounded-xl border border-amber-300/40 bg-amber-500/15 px-3 py-2 text-center text-xs font-bold text-amber-200">
          Dance Step: {activeStepLabel}
        </div>
      )}

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {STATE_BUTTONS.map((btn) => (
          <button
            key={btn.state}
            type="button"
            onClick={() => {
              clearSequence();
              setIsSequenceRunning(false);
              setActiveStepLabel("");
              onChangeState(btn.state);
            }}
            className={`rounded-xl border px-2.5 py-2 text-xs font-semibold transition ${
              mascotState === btn.state
                ? "border-amber-300 bg-red-700/85 text-white"
                : "border-white/15 bg-black/25 text-amber-100/85 hover:bg-white/10"
            }`}
          >
            {btn.label}
          </button>
        ))}
      </div>
    </div>
  );
}
