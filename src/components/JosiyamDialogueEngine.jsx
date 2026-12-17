import React from "react";
import JosiyamAudioControls from "./JosiyamAudioControls";
import TamilSubtitle from "./TamilSubtitle";

export default function JosiyamDialogueEngine({
  activeDialogue,
  phase,
  readingIndex,
  totalReadings = 6,
  speech,
  onNext,
  onReplay,
  onStop,
}) {
  const canNext = phase === "scanning" || phase === "reading" || phase === "blessing";

  return (
    <div className="flex w-full flex-col gap-3">
      {phase === "reading" && (
        <div className="festive-glass flex items-center justify-between gap-3 rounded-2xl px-4 py-2.5">
          <span className="text-xs font-bold text-amber-200 sm:text-sm">
            Good Thing for You {readingIndex + 1} / {totalReadings}
          </span>
          <div className="flex items-center gap-1" aria-hidden="true">
            {Array.from({ length: totalReadings }, (_, idx) => (
              <span
                key={idx}
                className={`h-2 w-3.5 rounded-full transition-all sm:w-4 ${
                  idx < readingIndex
                    ? "bg-emerald-400"
                    : idx === readingIndex
                    ? "scale-110 bg-amber-300 shadow-[0_0_8px_rgba(253,224,71,0.9)]"
                    : "bg-white/20"
                }`}
              />
            ))}
          </div>
        </div>
      )}

      <TamilSubtitle
        dialogue={activeDialogue}
        phase={phase}
        readingIndex={readingIndex}
        totalReadings={totalReadings}
        isSpeaking={speech.isSpeaking}
        isLoadingAudio={speech.isLoadingAudio}
        speechNotice={speech.speechNotice}
      />

      <JosiyamAudioControls
        isSpeaking={speech.isSpeaking}
        isPaused={speech.isPaused}
        hasActiveDialogue={Boolean(activeDialogue)}
        canNext={canNext}
        volume={speech.volume}
        isMuted={speech.isMuted}
        onPause={speech.pause}
        onResume={speech.resume}
        onReplay={onReplay}
        onNext={onNext}
        onStop={onStop}
        onVolumeChange={speech.setVolume}
        onToggleMute={speech.toggleMute}
      />
    </div>
  );
}
