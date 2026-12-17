import React, { useState } from "react";
import { motion } from "framer-motion";
import { Check, Home, RotateCcw, Share2, Sparkles, Star } from "lucide-react";

export default function JosiyamResult({
  sessionDialogues = [],
  onReadAgain,
  onReturnHome,
}) {
  const [shareStatus, setShareStatus] = useState("");

  const handleShare = async () => {
    const shareTitle = "🎄 AADHI JOSIYAM ✨ – My 6 Christmas Palm Blessings!";
    const highlightLines = sessionDialogues
      .slice(0, 3)
      .map((item, idx) => `${idx + 1}. ${item.display}`)
      .join("\n");
    const shareText = `${shareTitle}\n\n${highlightLines}\n\nShow your palm to Santa Aadhi and hear 6 wonderful blessings! 🎅✨`;

    try {
      if (typeof navigator !== "undefined" && navigator.share) {
        await navigator.share({
          title: shareTitle,
          text: shareText,
          url: window.location.href,
        });
        setShareStatus("Blessings shared!");
      } else if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(`${shareText}\n${window.location.href}`);
        setShareStatus("Blessings copied to clipboard!");
      }
    } catch {
      // User cancelled share dialog
    }

    setTimeout(() => setShareStatus(""), 3000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 14, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="festive-glass relative overflow-hidden rounded-[30px] p-5 sm:p-7"
    >
      <div className="pointer-events-none absolute right-4 top-4 text-2xl animate-pulse" aria-hidden="true">
        ✨
      </div>
      <div className="pointer-events-none absolute left-4 top-4 text-2xl animate-bounce" aria-hidden="true">
        🎉
      </div>

      <div className="text-center">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-amber-300/50 bg-amber-950/60 px-4 py-1 text-xs font-bold text-amber-200">
          <Sparkles className="h-4 w-4 text-amber-300" />
          <span>6 / 6 Blessings Complete!</span>
        </div>

        <h2 className="bg-gradient-to-r from-amber-200 via-yellow-300 to-emerald-200 bg-clip-text text-xl font-extrabold text-transparent sm:text-2xl">
          I have shared all 6 wonderful things for you!
        </h2>

        <p className="mt-3 text-base font-semibold leading-relaxed text-amber-100 sm:text-lg">
          &ldquo;May you always be happy, and may all your dreams come true!&rdquo;
        </p>
        <p className="mt-1.5 text-sm font-medium leading-relaxed text-emerald-200 sm:text-base">
          &ldquo;May good things happen throughout your entire life!&rdquo;
        </p>
      </div>

      {sessionDialogues.length > 0 && (
        <div className="mt-5 max-h-60 space-y-2 overflow-y-auto rounded-2xl border border-amber-400/20 bg-black/35 p-3">
          {sessionDialogues.map((item, idx) => (
            <div
              key={item.id}
              className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs leading-relaxed text-amber-50/95 sm:text-sm"
            >
              <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-500/25 text-[11px] font-bold text-amber-300">
                {idx + 1}
              </span>
              <div>
                <p>{item.display}</p>
                <span className="mt-0.5 inline-flex items-center gap-1 text-[11px] text-purple-200/85">
                  <Star className="h-3 w-3 text-amber-300" />
                  {item.category}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {shareStatus && (
        <div className="mt-3 flex items-center justify-center gap-1.5 rounded-xl border border-emerald-400/40 bg-emerald-950/70 px-3 py-2 text-xs font-bold text-emerald-200">
          <Check className="h-4 w-4" />
          <span>{shareStatus}</span>
        </div>
      )}

      <div className="mt-5 flex flex-col gap-2.5 sm:grid sm:grid-cols-3">
        <button
          type="button"
          onClick={onReadAgain}
          className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-2xl border-2 border-amber-300 bg-gradient-to-r from-red-700 to-amber-600 px-4 py-3 text-sm font-extrabold text-white shadow-lg transition hover:brightness-110"
        >
          <RotateCcw className="h-4 w-4 shrink-0" />
          <span>Read Palm Again</span>
        </button>

        <button
          type="button"
          onClick={handleShare}
          className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-2xl border border-emerald-400/50 bg-emerald-700/85 px-4 py-3 text-sm font-extrabold text-white shadow-lg transition hover:bg-emerald-600"
        >
          <Share2 className="h-4 w-4 shrink-0" />
          <span>Share Blessings</span>
        </button>

        <button
          type="button"
          onClick={onReturnHome}
          className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-2xl border border-white/25 bg-black/50 px-4 py-3 text-sm font-bold text-amber-100 transition hover:bg-black/75"
        >
          <Home className="h-4 w-4 shrink-0" />
          <span>Back to Home</span>
        </button>
      </div>
    </motion.div>
  );
}
