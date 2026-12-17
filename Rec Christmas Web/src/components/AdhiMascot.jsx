import React from "react";
import { motion } from "framer-motion";

export const MASCOT_IMAGE_SRC = "/assets/adhi-christmas.jpg";

export const MASCOT_STATES = {
  IDLE: "IDLE",
  WELCOME: "WELCOME",
  GREETING: "GREETING",
  DANCE: "DANCE",
  CELEBRATION: "CELEBRATION",
  GOODBYE: "GOODBYE",
};

const STATE_LABELS = {
  IDLE: "Aadhi is dancing!",
  WELCOME: "Welcome! Face detected!",
  GREETING: "Aadhi is speaking...",
  DANCE: "Aadhi's Christmas Dance!",
  CELEBRATION: "Celebration Time!",
  GOODBYE: "See you soon!",
};

const CSS_STATE_CLASSES = {
  IDLE: "adhi-anim-idle",
  WELCOME: "adhi-anim-welcome",
  GREETING: "adhi-anim-greeting",
  DANCE: "adhi-anim-dance",
  CELEBRATION: "adhi-anim-celebration",
  GOODBYE: "adhi-anim-goodbye",
};

const MOTION_VARIANTS = {
  IDLE: {
    y: [0, -8, 0],
    rotate: [0, 0.8, 0, -0.8, 0],
    scale: 1,
    transition: { duration: 3.2, repeat: Infinity, ease: "easeInOut" },
  },
  WELCOME: {
    y: [22, -14, 0],
    scale: [0.9, 1.05, 1],
    rotate: [0, -2.5, 0],
    transition: { duration: 0.85, ease: "easeOut" },
  },
  GREETING: {
    y: [0, -7, 2, -7, 0],
    rotate: [-1.8, 1.8, -1.8],
    scale: [1, 1.025, 1],
    transition: { duration: 1.9, repeat: Infinity, ease: "easeInOut" },
  },
  DANCE: {
    x: [-12, 12, -12],
    y: [0, -16, 0, -16, 0],
    rotate: [-4.2, 4.2, -4.2],
    scale: [1, 1.03, 1],
    transition: { duration: 1.85, repeat: Infinity, ease: "easeInOut" },
  },
  CELEBRATION: {
    y: [0, -20, 0, -16, 0],
    rotate: [-5, 5, -3, 3, 0],
    scale: [1, 1.05, 1, 1.04, 1],
    transition: { duration: 1.35, repeat: Infinity, ease: "easeInOut" },
  },
  GOODBYE: {
    rotate: [-3, 3, -3],
    y: [0, -6, 0],
    scale: 1,
    transition: { duration: 2.4, repeat: Infinity, ease: "easeInOut" },
  },
};

const SIZE_CLASSES = {
  sm: "w-24 h-24 sm:w-28 sm:h-28",
  md: "w-52 h-52 sm:w-64 sm:h-64",
  lg: "w-64 h-64 sm:w-80 sm:h-80 lg:w-[370px] lg:h-[370px]",
  hero: "w-64 h-64 sm:w-80 sm:h-80 md:w-[380px] md:h-[380px]",
};

export default function AdhiMascot({
  state = MASCOT_STATES.DANCE,
  size = "lg",
  showStatusPill = true,
  showAura = true,
  className = "",
}) {
  const activeState = MASCOT_STATES[state] ? state : MASCOT_STATES.DANCE;
  const cssAnimClass = CSS_STATE_CLASSES[activeState];
  const sizeClass = SIZE_CLASSES[size] || SIZE_CLASSES.lg;

  return (
    <div className={`relative inline-flex flex-col items-center justify-center ${className}`}>
      <div className={`relative flex items-center justify-center ${sizeClass}`}>
        {showAura && (
          <div className="pointer-events-none absolute -inset-5" aria-hidden="true">
            <div className="adhi-aura-ring absolute inset-0 rounded-[36px] border-2 border-dashed border-amber-300/45" />
            <div
              className={`absolute inset-2 rounded-[32px] border border-red-500/40 transition-all duration-500 ${
                activeState === MASCOT_STATES.CELEBRATION || activeState === MASCOT_STATES.DANCE
                  ? "border-amber-300/75 shadow-[0_0_48px_rgba(251,191,36,0.55)]"
                  : activeState === MASCOT_STATES.GREETING
                  ? "border-emerald-300/75 shadow-[0_0_40px_rgba(16,185,129,0.45)]"
                  : "shadow-[0_0_28px_rgba(220,38,38,0.35)]"
              }`}
            />
            <span className="absolute -top-2 left-4 text-xl drop-shadow-[0_0_8px_rgba(253,224,71,0.8)]">
              ❄️
            </span>
            <span className="absolute -top-2 right-4 text-xl drop-shadow-[0_0_8px_rgba(253,224,71,0.8)]">
              ✨
            </span>
            <span className="absolute -bottom-2 left-6 text-xl drop-shadow-[0_0_8px_rgba(253,224,71,0.8)]">
              🎄
            </span>
            <span className="absolute -bottom-2 right-6 text-xl drop-shadow-[0_0_8px_rgba(253,224,71,0.8)]">
              ⭐
            </span>
          </div>
        )}

        <motion.div
          key={activeState}
          animate={MOTION_VARIANTS[activeState]}
          className={`relative z-10 h-full w-full ${cssAnimClass}`}
          style={{ transformOrigin: "center bottom" }}
        >
          <div className="h-full w-full overflow-hidden rounded-[28px] border-[3px] border-amber-400 bg-black shadow-[0_22px_55px_rgba(0,0,0,0.7),0_0_32px_rgba(251,191,36,0.45)]">
            <img
              src={MASCOT_IMAGE_SRC}
              alt="Rajalakshmi Engineering College Official Christmas Mascot Aadhi"
              className="adhi-exact-img"
              draggable={false}
            />
          </div>
        </motion.div>
      </div>

      {showStatusPill && (
        <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-amber-400/50 bg-black/60 px-4 py-1.5 text-xs font-semibold text-amber-200 shadow-lg backdrop-blur-md sm:text-sm">
          <span
            className={`h-2.5 w-2.5 rounded-full ${
              activeState === MASCOT_STATES.GREETING
                ? "animate-ping bg-emerald-400"
                : activeState === MASCOT_STATES.CELEBRATION || activeState === MASCOT_STATES.DANCE
                ? "animate-pulse bg-amber-300"
                : "bg-red-400"
            }`}
          />
          <span>{STATE_LABELS[activeState]}</span>
        </div>
      )}
    </div>
  );
}
