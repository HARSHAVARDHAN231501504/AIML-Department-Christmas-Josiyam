import React from "react";
import { motion } from "framer-motion";

export const MASCOT_IMAGE_SRC = "/assets/adhi-christmas.jpg";

export const MASCOT_STATES = {
  IDLE: "IDLE",
  WELCOME: "WELCOME",
  SCANNING: "SCANNING",
  SPEAKING: "SPEAKING",
  CELEBRATION: "CELEBRATION",
  GOODBYE: "GOODBYE",
};

const STATE_LABELS = {
  IDLE: "Aadhi Josiyar is ready! ✨",
  WELCOME: "Welcome! Show your open palm! 🖐️",
  SCANNING: "Aadhi is reading your palm... 🔮",
  SPEAKING: "Aadhi is speaking... 🎅",
  CELEBRATION: "Celebration! Wishing you the best! 🎉",
  GOODBYE: "See you soon! ✨",
};

const CSS_STATE_CLASSES = {
  IDLE: "adhi-anim-dance",
  WELCOME: "adhi-anim-welcome",
  SCANNING: "adhi-anim-scanning",
  SPEAKING: "adhi-anim-greeting",
  CELEBRATION: "adhi-anim-celebration",
  GOODBYE: "adhi-anim-goodbye",
};

const MOTION_VARIANTS = {
  IDLE: {
    y: [0, -10, 0],
    rotate: [-1.5, 1.5, -1.5],
    scale: [1, 1.018, 1],
    transition: { duration: 2.8, repeat: Infinity, ease: "easeInOut" },
  },
  WELCOME: {
    y: [22, -12, 0],
    scale: [0.92, 1.05, 1],
    rotate: [0, -2.5, 0],
    transition: { duration: 0.85, ease: "easeOut" },
  },
  SCANNING: {
    y: [0, -5, 0],
    rotate: [-1.4, 1.4, -1.4],
    scale: [1, 1.022, 1],
    transition: { duration: 1.8, repeat: Infinity, ease: "easeInOut" },
  },
  SPEAKING: {
    y: [0, -7, 2, -7, 0],
    rotate: [-1.8, 1.8, -1.8],
    scale: [1, 1.028, 1],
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
  lg: "w-60 h-60 sm:w-72 sm:h-72 lg:w-[340px] lg:h-[340px]",
  hero: "w-56 h-56 sm:w-72 sm:h-72 md:w-[350px] md:h-[350px]",
};

export default function AadhiMascot({
  state = MASCOT_STATES.IDLE,
  size = "lg",
  showStatusPill = true,
  showAura = true,
  className = "",
}) {
  const activeState = MASCOT_STATES[state] ? state : MASCOT_STATES.IDLE;
  const cssAnimClass = CSS_STATE_CLASSES[activeState];
  const sizeClass = SIZE_CLASSES[size] || SIZE_CLASSES.lg;

  return (
    <div className={`relative inline-flex flex-col items-center justify-center ${className}`}>
      <div className={`relative flex items-center justify-center ${sizeClass}`}>
        {showAura && (
          <div className="pointer-events-none absolute -inset-5" aria-hidden="true">
            <div className="adhi-aura-ring absolute inset-0 rounded-[36px] border-2 border-dashed border-amber-300/45" />
            <div
              className={`absolute inset-2 rounded-[32px] border transition-all duration-500 ${
                activeState === MASCOT_STATES.CELEBRATION
                  ? "border-amber-300/85 shadow-[0_0_52px_rgba(251,191,36,0.65)]"
                  : activeState === MASCOT_STATES.SCANNING
                  ? "border-purple-300/80 shadow-[0_0_46px_rgba(192,132,252,0.55),0_0_24px_rgba(251,191,36,0.45)]"
                  : activeState === MASCOT_STATES.SPEAKING
                  ? "border-emerald-300/80 shadow-[0_0_42px_rgba(16,185,129,0.5)]"
                  : "border-red-500/45 shadow-[0_0_30px_rgba(220,38,38,0.35)]"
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
              alt="Aadhi Christmas Josiyam Mascot"
              className="adhi-exact-img"
              draggable={false}
            />
          </div>
        </motion.div>
      </div>

      {showStatusPill && (
        <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-amber-400/50 bg-black/65 px-4 py-1.5 text-xs font-semibold text-amber-200 shadow-lg backdrop-blur-md sm:text-sm">
          <span
            className={`h-2.5 w-2.5 rounded-full ${
              activeState === MASCOT_STATES.SPEAKING
                ? "animate-ping bg-emerald-400"
                : activeState === MASCOT_STATES.SCANNING
                ? "animate-pulse bg-purple-300"
                : activeState === MASCOT_STATES.CELEBRATION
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
