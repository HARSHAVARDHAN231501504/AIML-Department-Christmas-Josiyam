import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageSquareQuote, Volume2 } from "lucide-react";

export default function TamilSubtitle({
  segments = [],
  activeSegmentIndex = -1,
  isSpeaking = false,
  category = "",
  greetingId = "",
}) {
  if (!segments || segments.length === 0) return null;

  return (
    <div className="festive-glass w-full rounded-3xl p-4 sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-amber-400/20 pb-2">
        <div className="flex items-center gap-2 text-sm font-bold text-amber-300">
          {isSpeaking ? (
            <Volume2 className="h-4 w-4 animate-pulse text-emerald-300" />
          ) : (
            <MessageSquareQuote className="h-4 w-4 text-red-400" />
          )}
          <span>
            {isSpeaking ? "Aadhi is speaking now..." : "Aadhi's Christmas Dialogue"}
          </span>
        </div>

        {category && (
          <span className="rounded-full border border-purple-400/40 bg-purple-900/50 px-3 py-0.5 text-xs font-semibold text-purple-100">
            {category}
          </span>
        )}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={greetingId || segments[0]?.display}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="space-y-2.5"
        >
          {segments.map((seg, index) => {
            const isCurrent = isSpeaking && index === activeSegmentIndex;
            const isFallbackHighlight = isSpeaking && activeSegmentIndex === -1 && index === 0;
            const highlighted = isCurrent || isFallbackHighlight;

            return (
              <p
                key={index}
                className={`rounded-2xl px-4 py-3 text-base leading-relaxed transition-all duration-300 sm:text-lg ${
                  highlighted
                    ? "border border-amber-300 bg-gradient-to-r from-red-900/80 via-red-800/70 to-amber-900/60 font-bold text-amber-100 shadow-[0_0_24px_rgba(251,191,36,0.3)]"
                    : "border border-white/10 bg-black/30 font-medium text-amber-50/90"
                }`}
              >
                &ldquo;{seg.display}&rdquo;
              </p>
            );
          })}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
