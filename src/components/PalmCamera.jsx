import React from "react";
import {
  Camera,
  CameraOff,
  Hand,
  RefreshCw,
  RotateCcw,
  Sparkles,
  VideoOff,
} from "lucide-react";
import HandDetection from "./HandDetection";
import PalmScanning from "./PalmScanning";

export default function PalmCamera({
  videoRef,
  isActive,
  isStarting,
  isModelLoading,
  facingMode,
  errorMessage,
  hasPermissionDenied,
  landmarks,
  handedness,
  handState,
  instructionText,
  stabilityProgress,
  isScanning,
  scanProgress,
  isReadingActive,
  onStartCamera,
  onStopCamera,
  onToggleFacing,
  onStartReadingManually,
}) {
  const showGuide = isActive && !isScanning && !isReadingActive && handState !== "ready";

  return (
    <div className="festive-glass flex flex-col gap-3.5 rounded-[30px] p-4 sm:p-5">
      {/* Header & Status Pill */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 text-base font-bold text-amber-300 sm:text-lg">
          <Hand className="h-5 w-5 text-red-400" />
          <span>Live Palm Camera</span>
        </h2>

        {isScanning ? (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-400/60 bg-purple-950/80 px-3 py-1 text-xs font-bold text-purple-200">
            <Sparkles className="h-3.5 w-3.5 animate-pulse text-amber-300" />
            <span>Scanning Palm...</span>
          </span>
        ) : isReadingActive ? (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/50 bg-emerald-950/80 px-3 py-1 text-xs font-bold text-emerald-200">
            <Sparkles className="h-3.5 w-3.5 text-emerald-300" />
            <span>Aadhi is Speaking ✨</span>
          </span>
        ) : isActive && handState === "ready" ? (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/50 bg-emerald-950/80 px-3 py-1 text-xs font-bold text-emerald-200">
            <span>Palm Detected {handedness ? `(${handedness})` : ""}</span>
          </span>
        ) : isActive ? (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/50 bg-amber-950/70 px-3 py-1 text-xs font-semibold text-amber-200">
            <span>{isModelLoading ? "Loading AI Hand Model..." : "Looking for Open Palm..."}</span>
          </span>
        ) : null}
      </div>

      {/* Live Instruction Banner */}
      {isActive && !isReadingActive && (
        <div
          className={`rounded-2xl border px-3.5 py-2.5 text-center text-sm font-bold transition sm:text-base ${
            isScanning || handState === "ready"
              ? "border-emerald-400/50 bg-emerald-950/60 text-emerald-100"
              : handState === "adjust"
              ? "border-amber-400/60 bg-amber-950/60 text-amber-100"
              : "border-purple-400/40 bg-purple-950/50 text-amber-100"
          }`}
        >
          <p>{isScanning ? "Now I am going to read your palm!" : instructionText}</p>
          {!isScanning && stabilityProgress > 0 && stabilityProgress < 100 && (
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-black/50">
              <div
                className="h-full rounded-full bg-gradient-to-r from-amber-400 to-emerald-400 transition-all duration-150"
                style={{ width: `${stabilityProgress}%` }}
              />
            </div>
          )}
        </div>
      )}

      {/* Camera Frame */}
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
            🔮
          </span>

          {/* Palm Positioning Guide */}
          {showGuide && (
            <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center">
              <div className="flex h-44 w-36 animate-pulse flex-col items-center justify-center rounded-[32px] border-2 border-dashed border-amber-300/85 bg-amber-300/5 sm:h-52 sm:w-44">
                <Hand className="h-14 w-14 text-amber-200/70 sm:h-16 sm:w-16" />
                <span className="mt-2 rounded-full bg-black/60 px-2.5 py-0.5 text-[11px] font-bold text-amber-200">
                  Place Open Palm Here
                </span>
              </div>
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

          {/* 21-Landmark MediaPipe Overlay */}
          {isActive && (
            <HandDetection
              landmarks={landmarks}
              videoRef={videoRef}
              facingMode={facingMode}
              isScanning={isScanning}
              handState={handState}
            />
          )}

          {/* Golden Scanning Effect */}
          <PalmScanning isScanning={isScanning} scanProgress={scanProgress} />

          {/* Inactive / Retry Camera Overlay */}
          {!isActive && (
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-3 p-5 text-center">
              <CameraOff className="h-11 w-11 text-amber-300/85" />
              <div>
                <p className="text-sm font-bold text-amber-100 sm:text-base">
                  {isStarting
                    ? "Starting Camera..."
                    : hasPermissionDenied
                    ? "Camera Permission Needed"
                    : "Start Camera to Show Your Open Palm"}
                </p>
                <p className="mt-1 text-xs text-amber-200/80">
                  Hold one open palm facing the camera. Images stay strictly on your device.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onStartCamera()}
                disabled={isStarting}
                className="inline-flex cursor-pointer items-center gap-2 rounded-2xl border-2 border-amber-300 bg-gradient-to-r from-red-700 to-amber-600 px-5 py-2.5 text-sm font-extrabold text-white shadow-lg transition hover:brightness-110 disabled:opacity-50"
              >
                {hasPermissionDenied ? (
                  <>
                    <RotateCcw className="h-4 w-4" />
                    <span>Retry Camera</span>
                  </>
                ) : (
                  <>
                    <Camera className="h-4 w-4" />
                    <span>{isStarting ? "Starting..." : "Start Camera"}</span>
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Camera Error Message with Retry */}
      {errorMessage && (
        <div className="space-y-2 rounded-2xl border border-red-400/45 bg-red-950/65 p-3 text-xs leading-relaxed text-red-100">
          <p>{errorMessage}</p>
          <button
            type="button"
            onClick={() => onStartCamera()}
            className="inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-amber-300 bg-amber-600/90 px-3 py-2 text-xs font-extrabold text-white transition hover:bg-amber-500"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Retry Camera Permission</span>
          </button>
        </div>
      )}

      {/* Manual trigger fallback if visitor wants to start reading without waiting */}
      {!isScanning && !isReadingActive && onStartReadingManually && (
        <button
          type="button"
          onClick={onStartReadingManually}
          className="inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-amber-300/45 bg-amber-600/80 px-3 py-2 text-xs font-bold text-white transition hover:bg-amber-500 sm:text-sm"
        >
          <Sparkles className="h-4 w-4" />
          <span>{isActive ? "Scan Palm & Start Reading Now" : "Start Reading Without Camera"}</span>
        </button>
      )}

      {/* Camera Action Buttons */}
      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={onToggleFacing}
          disabled={!isActive || isStarting}
          className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-purple-300/40 bg-purple-800/70 px-3 py-2.5 text-xs font-bold text-white transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-40 sm:text-sm"
        >
          <RefreshCw className="h-4 w-4" />
          <span>Flip Camera</span>
        </button>

        <button
          type="button"
          onClick={onStopCamera}
          disabled={!isActive}
          className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-red-400/40 bg-red-800/80 px-3 py-2.5 text-xs font-bold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-40 sm:text-sm"
        >
          <VideoOff className="h-4 w-4" />
          <span>Stop Camera</span>
        </button>
      </div>

      <p className="text-center text-[11px] leading-relaxed text-emerald-200/80">
        * Palm detection is used solely for interactive Christmas entertainment, not scientific fortune-telling.
      </p>
    </div>
  );
}
