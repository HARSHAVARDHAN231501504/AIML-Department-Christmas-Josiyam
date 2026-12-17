import React from "react";
import { Hand, ShieldCheck, Sparkles } from "lucide-react";
import AadhiMascot, { MASCOT_STATES } from "./AadhiMascot";

export default function JosiyamLanding({ onStartExperience, isStarting }) {
  return (
    <section className="relative flex min-h-[calc(100vh-5rem)] flex-col items-center justify-center px-4 py-8">
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute left-[7%] top-[12%] animate-pulse text-3xl drop-shadow-[0_0_16px_rgba(253,224,71,0.9)]">
          ⭐
        </div>
        <div className="absolute right-[9%] top-[16%] animate-bounce text-3xl">🎁</div>
        <div className="absolute left-[11%] bottom-[15%] animate-pulse text-3xl">🔮</div>
        <div className="absolute right-[11%] bottom-[14%] animate-bounce text-3xl">🎄</div>
      </div>

      <div className="festive-glass relative z-10 w-full max-w-4xl rounded-[32px] p-6 text-center sm:p-10">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-purple-400/40 bg-purple-950/60 px-4 py-1.5 text-xs font-bold tracking-wide text-purple-200 sm:text-sm">
          <Sparkles className="h-4 w-4 text-amber-300" />
          <span>AI Christmas Palm Reading • Santa Aadhi Josiyam</span>
        </div>

        <h1 className="bg-gradient-to-r from-amber-200 via-yellow-300 to-red-300 bg-clip-text text-3xl font-extrabold leading-tight text-transparent sm:text-5xl">
          🎄 AADHI JOSIYAM ✨
        </h1>

        <p className="mx-auto mt-4 max-w-2xl text-lg font-bold leading-relaxed text-amber-200 sm:text-2xl">
          &ldquo;Welcome! Shall I read your palm and tell you some wonderful things?&rdquo;
        </p>

        <p className="mx-auto mt-2.5 max-w-2xl text-sm leading-relaxed text-emerald-100/95 sm:text-lg">
          &ldquo;Show your open palm in front of the camera. Aadhi is going to share 6 positive blessings just for you!&rdquo;
        </p>

        <div className="my-7 flex justify-center">
          <AadhiMascot state={MASCOT_STATES.WELCOME} size="hero" showStatusPill={false} />
        </div>

        <div className="flex flex-col items-center gap-3">
          <button
            type="button"
            onClick={onStartExperience}
            disabled={isStarting}
            className="inline-flex w-full max-w-md cursor-pointer items-center justify-center gap-3 rounded-2xl border-2 border-amber-300 bg-gradient-to-r from-red-700 via-red-600 to-amber-600 px-7 py-4 text-lg font-extrabold text-white shadow-[0_14px_35px_rgba(220,38,38,0.5)] transition hover:scale-[1.02] hover:shadow-[0_18px_42px_rgba(251,191,36,0.48)] active:scale-[0.99] disabled:opacity-60 sm:text-xl"
          >
            <Hand className="h-6 w-6 shrink-0" />
            <span>{isStarting ? "Starting Camera..." : "Start Palm Reading"}</span>
          </button>
        </div>

        <div className="mx-auto mt-6 flex max-w-xl items-start justify-center gap-2.5 rounded-2xl border border-emerald-400/25 bg-emerald-950/50 px-4 py-3 text-left text-xs leading-relaxed text-emerald-100/90 sm:text-sm">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300" />
          <p>
            <strong>Privacy &amp; Entertainment Notice:</strong> Your palm image is processed strictly locally in your browser and is never uploaded or stored. Hand detection is used purely for festive Christmas entertainment.
          </p>
        </div>
      </div>
    </section>
  );
}
