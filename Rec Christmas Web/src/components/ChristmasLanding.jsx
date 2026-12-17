import React from "react";
import { Camera, ShieldCheck, Sparkles } from "lucide-react";
import AdhiMascot, { MASCOT_STATES } from "./AdhiMascot";

export default function ChristmasLanding({ onStartCelebration, onStartWithoutCamera, isStarting }) {
  return (
    <section className="relative flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center px-4 py-10">
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute left-[8%] top-[14%] animate-pulse text-3xl drop-shadow-[0_0_16px_rgba(253,224,71,0.9)]">
          ⭐
        </div>
        <div className="absolute right-[10%] top-[18%] animate-bounce text-3xl">🎁</div>
        <div className="absolute left-[12%] bottom-[16%] animate-pulse text-3xl">🔔</div>
        <div className="absolute right-[12%] bottom-[14%] animate-bounce text-3xl">🎄</div>
      </div>

      <div className="festive-glass relative z-10 w-full max-w-4xl rounded-[32px] p-6 text-center sm:p-10">
        <div className="mb-5 inline-flex flex-col items-center gap-1 rounded-2xl border border-amber-400/35 bg-black/35 px-5 py-3">
          <p className="text-base font-bold tracking-wide text-amber-300 sm:text-lg">
            Rajalakshmi Engineering College, Chennai
          </p>
          <p className="text-sm font-semibold text-emerald-200 sm:text-base">
            Department of Artificial Intelligence and Machine Learning (AIML)
          </p>
        </div>

        <h1 className="bg-gradient-to-r from-amber-200 via-yellow-300 to-red-300 bg-clip-text text-2xl font-extrabold leading-tight text-transparent sm:text-4xl md:text-5xl">
          🎄 Merry Christmas &amp; Happy Holidays! 🎄
        </h1>

        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-amber-50/90 sm:text-lg">
          &ldquo;May this Christmas bring joy, love, peace, and great success into your life!&rdquo;
        </p>

        <div className="my-7 flex justify-center">
          <AdhiMascot state={MASCOT_STATES.WELCOME} size="hero" showStatusPill={false} />
        </div>

        <div className="flex flex-col items-center gap-3">
          <button
            type="button"
            onClick={onStartCelebration}
            disabled={isStarting}
            className="inline-flex w-full max-w-md items-center justify-center gap-3 rounded-2xl border-2 border-amber-300 bg-gradient-to-r from-red-700 via-red-600 to-amber-600 px-7 py-4 text-lg font-extrabold text-white shadow-[0_14px_35px_rgba(220,38,38,0.5)] transition hover:scale-[1.02] hover:shadow-[0_18px_42px_rgba(251,191,36,0.45)] active:scale-[0.99] disabled:opacity-60"
          >
            <Camera className="h-6 w-6 shrink-0" />
            <span>{isStarting ? "Starting Camera..." : "🎅 Let's Start the Celebration"}</span>
          </button>

          <button
            type="button"
            onClick={onStartWithoutCamera}
            className="inline-flex items-center gap-2 rounded-xl border border-amber-300/30 bg-white/5 px-5 py-2.5 text-sm font-semibold text-amber-100 transition hover:bg-white/10"
          >
            <Sparkles className="h-4 w-4 text-amber-300" />
            <span>Continue Without Camera</span>
          </button>

          <p className="mt-1 text-sm font-medium text-amber-200/95">
            &ldquo;A special Chennai slang Tamil Christmas greeting from Aadhi Santa is waiting for you!&rdquo;
          </p>
        </div>

        <div className="mx-auto mt-6 flex max-w-xl items-start justify-center gap-2.5 rounded-2xl border border-emerald-400/25 bg-emerald-950/50 px-4 py-3 text-left text-xs leading-relaxed text-emerald-100/90 sm:text-sm">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300" />
          <p>
            <strong>Privacy First:</strong> Your camera runs strictly locally on your device to detect face presence and trigger Aadhi&apos;s Tamil greeting. No photos or video are ever uploaded or used to identify you.
          </p>
        </div>
      </div>
    </section>
  );
}
