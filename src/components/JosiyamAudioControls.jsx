import React from "react";
import {
  Pause,
  Play,
  RotateCcw,
  SkipForward,
  Square,
  Volume2,
  VolumeX,
} from "lucide-react";

export default function JosiyamAudioControls({
  isSpeaking,
  isPaused,
  hasActiveDialogue,
  canNext,
  volume,
  isMuted,
  onPause,
  onResume,
  onReplay,
  onNext,
  onStop,
  onVolumeChange,
  onToggleMute,
}) {
  return (
    <div className="festive-glass w-full rounded-3xl p-4">
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-2">
          {isSpeaking && !isPaused ? (
            <button
              type="button"
              onClick={onPause}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-amber-300/60 bg-amber-600/85 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-amber-500 sm:text-sm"
            >
              <Pause className="h-4 w-4" />
              <span>Pause</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={isPaused ? onResume : onReplay}
              disabled={!hasActiveDialogue}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-emerald-400/60 bg-emerald-700/85 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-emerald-600 disabled:cursor-not-allowed disabled:opacity-40 sm:text-sm"
            >
              <Play className="h-4 w-4" />
              <span>{isPaused ? "Resume" : "Play"}</span>
            </button>
          )}

          <button
            type="button"
            onClick={onReplay}
            disabled={!hasActiveDialogue}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-purple-300/45 bg-purple-800/75 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-40 sm:text-sm"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Replay</span>
          </button>

          <button
            type="button"
            onClick={onNext}
            disabled={!canNext}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-amber-300/45 bg-red-700/80 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-red-600 disabled:cursor-not-allowed disabled:opacity-40 sm:text-sm"
          >
            <SkipForward className="h-4 w-4" />
            <span>Next</span>
          </button>

          <button
            type="button"
            onClick={onStop}
            disabled={!isSpeaking && !hasActiveDialogue}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-white/20 bg-black/50 px-3.5 py-2 text-xs font-bold text-amber-100 transition hover:bg-black/75 disabled:cursor-not-allowed disabled:opacity-40 sm:text-sm"
          >
            <Square className="h-4 w-4" />
            <span>Stop</span>
          </button>
        </div>

        {/* Volume Controls */}
        <div className="flex items-center gap-2 rounded-xl border border-amber-300/25 bg-black/35 px-3 py-1.5">
          <button
            type="button"
            onClick={onToggleMute}
            aria-label={isMuted ? "Unmute Santa voice" : "Mute Santa voice"}
            className="cursor-pointer text-amber-200 transition hover:text-white"
          >
            {isMuted || volume === 0 ? (
              <VolumeX className="h-4 w-4 text-red-400" />
            ) : (
              <Volume2 className="h-4 w-4 text-emerald-300" />
            )}
          </button>
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={isMuted ? 0 : volume}
            onChange={(e) => onVolumeChange(e.target.value)}
            aria-label="Santa voice volume"
            className="h-1.5 w-24 cursor-pointer accent-amber-400 sm:w-28"
          />
        </div>
      </div>
    </div>
  );
}
