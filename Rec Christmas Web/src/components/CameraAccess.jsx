import React from "react";
import { Camera, CameraOff, RefreshCw, ScanFace, Smile, Sparkles, Video, VideoOff } from "lucide-react";

export default function CameraAccess({
  videoRef,
  isActive,
  isStarting,
  facingMode,
  errorMessage,
  faceDetected,
  scanStatus,
  detectorEngine,
  onStartCamera,
  onStopCamera,
  onToggleFacing,
  onCaptureSelfie,
  onRetakeSelfie,
  onTriggerGreetingManually,
}) {
  return (
    <div className="festive-glass flex flex-col gap-3.5 rounded-[30px] p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 text-base font-bold text-amber-300 sm:text-lg">
          <Camera className="h-5 w-5 text-red-400" />
          <span>Live Christmas Camera</span>
        </h2>

        {faceDetected && isActive ? (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/50 bg-emerald-950/80 px-3 py-1 text-xs font-bold text-emerald-200">
            <Smile className="h-3.5 w-3.5 text-emerald-300" />
            <span>Face Detected!</span>
          </span>
        ) : isActive && scanStatus === "scanning" ? (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/50 bg-amber-950/70 px-3 py-1 text-xs font-semibold text-amber-200">
            <ScanFace className="h-3.5 w-3.5 animate-pulse text-amber-300" />
            <span>
              {detectorEngine === "mediapipe" ? "MediaPipe Scanning..." : "Detecting Face..."}
            </span>
          </span>
        ) : null}
      </div>

      {/* Christmas-themed festive border around live webcam preview */}
      <div className="relative rounded-[26px] bg-gradient-to-br from-red-600 via-amber-400 to-emerald-500 p-1.5 shadow-[0_0_32px_rgba(251,191,36,0.32)]">
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[20px] border-2 border-amber-200/70 bg-black/90">
          <span className="pointer-events-none absolute left-2.5 top-2 z-20 text-xl drop-shadow" aria-hidden="true">
            🎄
          </span>
          <span className="pointer-events-none absolute right-2.5 top-2 z-20 text-xl drop-shadow" aria-hidden="true">
            ⭐
          </span>
          <span className="pointer-events-none absolute bottom-2 left-2.5 z-20 text-xl drop-shadow" aria-hidden="true">
            ❄️
          </span>
          <span className="pointer-events-none absolute bottom-2 right-2.5 z-20 text-xl drop-shadow" aria-hidden="true">
            🎁
          </span>

          {isActive && !faceDetected && (
            <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
              <div className="h-40 w-36 animate-pulse rounded-3xl border-2 border-dashed border-amber-300/80 bg-amber-300/5 sm:h-44 sm:w-40" />
            </div>
          )}

          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className={`h-full w-full object-cover transition-opacity duration-300 ${
              facingMode === "user" ? "-scale-x-100" : ""
            } ${isActive ? "opacity-100" : "opacity-0"}`}
          />

          {!isActive && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-5 text-center">
              <CameraOff className="h-11 w-11 text-amber-300/85" />
              <div>
                <p className="text-sm font-bold text-amber-100 sm:text-base">
                  {isStarting ? "Starting your camera..." : "Allow Camera to Meet Aadhi"}
                </p>
                <p className="mt-1 text-xs text-amber-200/80">
                  Click below to start the camera. Aadhi detects face presence only.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onStartCamera()}
                disabled={isStarting}
                className="inline-flex items-center gap-2 rounded-2xl border-2 border-amber-300 bg-gradient-to-r from-red-700 to-amber-600 px-5 py-2.5 text-sm font-extrabold text-white shadow-lg transition hover:brightness-110 disabled:opacity-50"
              >
                <Camera className="h-4 w-4" />
                <span>{isStarting ? "Starting..." : "Start Camera & Face Detection"}</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {errorMessage && (
        <div className="space-y-2 rounded-2xl border border-red-400/45 bg-red-950/65 p-3 text-xs leading-relaxed text-red-100">
          <p>{errorMessage}</p>
          <button
            type="button"
            onClick={onTriggerGreetingManually}
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-amber-300 bg-amber-600/90 px-3 py-2 text-xs font-extrabold text-white transition hover:bg-amber-500"
          >
            <Sparkles className="h-4 w-4" />
            <span>Start Greeting Manually</span>
          </button>
        </div>
      )}

      {!errorMessage && !faceDetected && (
        <button
          type="button"
          onClick={onTriggerGreetingManually}
          className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-amber-300/45 bg-amber-600/80 px-3 py-2 text-xs font-bold text-white transition hover:bg-amber-500"
        >
          <Sparkles className="h-4 w-4" />
          <span>{isActive ? "Trigger Aadhi Greeting Now" : "Start Greeting Manually"}</span>
        </button>
      )}

      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => onStartCamera()}
          disabled={isStarting}
          className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-emerald-400/40 bg-emerald-700/80 px-3 py-2 text-xs font-bold text-white transition hover:bg-emerald-600 disabled:opacity-50"
        >
          <Video className="h-4 w-4" />
          <span>Start Camera</span>
        </button>

        <button
          type="button"
          onClick={onStopCamera}
          disabled={!isActive}
          className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-red-400/40 bg-red-800/80 px-3 py-2 text-xs font-bold text-white transition hover:bg-red-700 disabled:opacity-40"
        >
          <VideoOff className="h-4 w-4" />
          <span>Stop Camera</span>
        </button>

        <button
          type="button"
          onClick={onCaptureSelfie}
          className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-amber-300/50 bg-amber-600/85 px-3 py-2 text-xs font-bold text-white transition hover:bg-amber-500"
        >
          <Camera className="h-4 w-4" />
          <span>Take Selfie</span>
        </button>

        <button
          type="button"
          onClick={onToggleFacing}
          disabled={!isActive}
          className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-purple-300/40 bg-purple-800/70 px-3 py-2 text-xs font-bold text-white transition hover:bg-purple-700 disabled:opacity-40"
        >
          <RefreshCw className="h-4 w-4" />
          <span>Flip Camera</span>
        </button>
      </div>

      {onRetakeSelfie && (
        <button
          type="button"
          onClick={onRetakeSelfie}
          className="w-full rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-amber-100/85 transition hover:bg-white/10"
        >
          Reset Selfie Booth
        </button>
      )}
    </div>
  );
}
