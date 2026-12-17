import React from "react";
import { ListFilter, Pause, Play, RotateCcw, SkipForward, Sparkles, Square, Users } from "lucide-react";

export default function GreetingEngine({
  categories,
  selectedCategory,
  onSelectCategory,
  currentGreeting,
  usedCount,
  totalCount,
  cycleCount,
  personNumber,
  personDialogueCount,
  maxDialoguesPerPerson,
  sessionCompleted,
  isSpeaking,
  isPaused,
  autoRotateEnabled,
  onToggleAutoRotate,
  onPause,
  onResume,
  onStop,
  onReplayGreeting,
  onNextGreeting,
  onNextPersonSession,
  onOpenVoiceSettings,
}) {
  return (
    <div className="festive-glass rounded-3xl p-4 sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-base font-bold text-amber-300 sm:text-lg">
            🎄 Aadhi&apos;s Greeting Controls (Person #{personNumber} • Dialogue{" "}
            {Math.min(personDialogueCount, maxDialoguesPerPerson)} / {maxDialoguesPerPerson})
          </h2>
          <p className="text-xs text-amber-100/80">
            Cyclic Pool: {usedCount} / {totalCount} used (Cycle {cycleCount}) •{" "}
            {currentGreeting?.isFixedIntro ? "Fixed Welcome Intro" : currentGreeting?.category}
          </p>
        </div>

        <button
          type="button"
          onClick={onToggleAutoRotate}
          className={`rounded-full border px-3 py-1 text-xs font-bold transition ${
            autoRotateEnabled
              ? "border-emerald-300 bg-emerald-700/80 text-white"
              : "border-white/20 bg-black/40 text-amber-100/80"
          }`}
        >
          {autoRotateEnabled ? "Auto-Rotate: On" : "Auto-Rotate: Off"}
        </button>
      </div>

      {/* 10-Dialogue Progress Bar */}
      <div className="mb-3">
        <div className="h-2 w-full overflow-hidden rounded-full bg-black/45">
          <div
            className="h-full rounded-full bg-gradient-to-r from-red-500 via-amber-400 to-emerald-400 transition-all duration-500"
            style={{
              width: `${Math.min(100, (personDialogueCount / maxDialoguesPerPerson) * 100)}%`,
            }}
          />
        </div>
        {sessionCompleted && (
          <p className="mt-1.5 text-xs font-semibold text-emerald-300">
            Completed all {maxDialoguesPerPerson} dialogues for Person #{personNumber}! Step back &amp; let the next person step in, or click &ldquo;Next Person Cycle&rdquo; below.
          </p>
        )}
      </div>

      {/* Playback Controls: Pause, Resume, Stop, Replay, Change Voice */}
      <div className="mb-3 grid grid-cols-2 gap-2 sm:grid-cols-5">
        {isPaused ? (
          <button
            type="button"
            onClick={onResume}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-emerald-400/50 bg-emerald-700/85 px-3 py-2 text-xs font-bold text-white transition hover:bg-emerald-600"
          >
            <Play className="h-3.5 w-3.5" />
            <span>Resume</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={onPause}
            disabled={!isSpeaking}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-amber-400/45 bg-amber-700/85 px-3 py-2 text-xs font-bold text-white transition hover:bg-amber-600 disabled:opacity-40"
          >
            <Pause className="h-3.5 w-3.5" />
            <span>Pause</span>
          </button>
        )}

        <button
          type="button"
          onClick={onStop}
          className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-red-400/45 bg-red-800/85 px-3 py-2 text-xs font-bold text-white transition hover:bg-red-700"
        >
          <Square className="h-3.5 w-3.5" />
          <span>Stop</span>
        </button>

        <button
          type="button"
          onClick={onReplayGreeting}
          className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-amber-300/45 bg-red-700/80 px-3 py-2 text-xs font-bold text-white transition hover:bg-red-600"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Replay</span>
        </button>

        <button
          type="button"
          onClick={onNextGreeting}
          className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-emerald-300/45 bg-emerald-700/80 px-3 py-2 text-xs font-bold text-white transition hover:bg-emerald-600"
        >
          <SkipForward className="h-3.5 w-3.5" />
          <span>Next</span>
        </button>

        <button
          type="button"
          onClick={onOpenVoiceSettings}
          className="col-span-2 inline-flex items-center justify-center gap-1.5 rounded-xl border border-purple-300/45 bg-purple-800/80 px-3 py-2 text-xs font-bold text-white transition hover:bg-purple-700 sm:col-span-1"
        >
          <span>Change Voice</span>
        </button>
      </div>

      {/* Category & Cyclic Next Person Session Controls */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end">
        <div className="flex-1">
          <label
            htmlFor="greeting-category-select"
            className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-emerald-200"
          >
            <ListFilter className="h-3.5 w-3.5" />
            <span>Filter Rotation Category</span>
          </label>
          <select
            id="greeting-category-select"
            value={selectedCategory}
            onChange={(e) => onSelectCategory(e.target.value)}
            className="w-full rounded-xl border border-amber-400/35 bg-[#062319] px-3 py-2 text-xs font-medium text-amber-50 outline-none focus:border-amber-300 sm:text-sm"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          onClick={onNextPersonSession}
          className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-amber-300 bg-gradient-to-r from-amber-600 to-red-700 px-4 py-2.5 text-xs font-bold text-white transition hover:brightness-110"
        >
          {sessionCompleted ? <Users className="h-4 w-4" /> : <Sparkles className="h-4 w-4" />}
          <span>Next Person (New {maxDialoguesPerPerson}-Dialogue Cycle)</span>
        </button>
      </div>
    </div>
  );
}
