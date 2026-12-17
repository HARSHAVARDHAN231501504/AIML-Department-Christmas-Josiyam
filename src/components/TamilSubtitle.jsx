import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Loader2, MessageSquareQuote, Volume2 } from "lucide-react";

export default function TamilSubtitle({
  dialogue = null,
  phase = "idle",
  readingIndex = 0,
  totalReadings = 6,
  isSpeaking = false,
  isLoadingAudio = false,
  speechNotice = "",
}) {
  const displayText = dialogue?.display || "";
  if (!displayText) return null;

  const isReading = phase === "reading";
  const progressLabel = isReading
    ? `Good Thing for You ${readingIndex + 1} / ${totalReadings}`
    : phase === "scanning"
    ? "Palm Scanning"
    : phase === "blessing"
    ? "Final Blessing ✨"
    : "Aadhi Josiyar";

  return (
    <div className="festive-glass w-full rounded-3xl p-4 sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-amber-400/20 pb-2.5">
        <div className="flex items-center gap-2 text-sm font-bold text-amber-300">
          {isLoadingAudio ? (
            <Loader2 className="h-4 w-4 animate-spin text-amber-300" />
          ) : isSpeaking ? (
            <Volume2 className="h-4 w-4 animate-pulse text-emerald-300" />
          ) : (
            <MessageSquareQuote className="h-4 w-4 text-red-400" />
          )}
          <span>{progressLabel}</span>
        </div>

        {dialogue?.category && (
          <span className="rounded-full border border-purple-400/40 bg-purple-900/50 px-3 py-0.5 text-xs font-semibold text-purple-100">
            {dialogue.category}
          </span>
        )}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={`${phase}-${dialogue?.id || displayText}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        >
          <p
            className={`rounded-2xl px-4 py-3.5 text-base leading-relaxed transition-all duration-300 sm:text-lg ${
              isSpeaking
                ? "border border-amber-300 bg-gradient-to-r from-red-900/80 via-red-800/70 to-amber-900/60 font-bold text-amber-100 shadow-[0_0_24px_rgba(251,191,36,0.3)]"
                : "border border-white/15 bg-black/35 font-medium text-amber-50/95"
            }`}
          >
            &ldquo;{displayText}&rdquo;
          </p>
        </motion.div>
      </AnimatePresence>

      {speechNotice && (
        <p className="mt-2.5 rounded-xl border border-amber-400/30 bg-amber-950/50 px-3 py-1.5 text-xs text-amber-200">
          {speechNotice}
        </p>
      )}
    </div>
  );
}
