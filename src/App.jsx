import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import AadhiMascot, { MASCOT_IMAGE_SRC, MASCOT_STATES } from "./components/AadhiMascot";
import JosiyamDialogueEngine from "./components/JosiyamDialogueEngine";
import JosiyamLanding from "./components/JosiyamLanding";
import JosiyamResult from "./components/JosiyamResult";
import MusicPlayer, { useFestiveMusic } from "./components/MusicPlayer";
import PalmCamera from "./components/PalmCamera";
import { AADHI_WELCOME_DIALOGUE } from "./data/josiyamDialogues";
import { useDialogueQueue } from "./hooks/useDialogueQueue";
import { useHandDetection } from "./hooks/useHandDetection";
import { DIALOGUES_PER_SESSION, useJosiyamSession } from "./hooks/useJosiyamSession";
import { useTamilSpeech } from "./hooks/useTamilSpeech";

function SnowBackdrop() {
  const flakes = useMemo(
    () =>
      Array.from({ length: 24 }, (_, idx) => ({
        id: idx,
        left: `${(idx * 4.3) % 100}%`,
        size: 10 + (idx % 4) * 4,
        duration: 8 + (idx % 6) * 2,
        delay: -(idx * 0.7),
        drift: `${idx % 2 === 0 ? "" : "-"}${18 + (idx % 4) * 10}px`,
      })),
    []
  );

  const sparkles = useMemo(
    () =>
      Array.from({ length: 10 }, (_, idx) => ({
        id: idx,
        left: `${(idx * 9.7 + 5) % 96}%`,
        top: `${(idx * 13.5 + 10) % 88}%`,
        delay: `${idx * 0.45}s`,
      })),
    []
  );

  return (
    <>
      <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden" aria-hidden="true">
        {flakes.map((flake) => (
          <span
            key={flake.id}
            className="snow-flake"
            style={{
              left: flake.left,
              fontSize: `${flake.size}px`,
              animationDuration: `${flake.duration}s`,
              animationDelay: `${flake.delay}s`,
              "--snow-drift": flake.drift,
            }}
          >
            ❄
          </span>
        ))}
      </div>

      <div className="pointer-events-none fixed inset-0 z-20 overflow-hidden" aria-hidden="true">
        {sparkles.map((sp) => (
          <span
            key={sp.id}
            className="magic-sparkle text-sm text-amber-300/75"
            style={{
              left: sp.left,
              top: sp.top,
              animationDelay: sp.delay,
            }}
          >
            ✦
          </span>
        ))}
      </div>
    </>
  );
}

export default function App() {
  const [view, setView] = useState("landing"); // landing | experience
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);

  const scanTriggeredRef = useRef(false);
  const handDetection = useHandDetection();
  const music = useFestiveMusic();
  const session = useJosiyamSession();

  const speech = useTamilSpeech();

  const handleReadingFinished = useCallback(() => {
    setIsScanning(false);
    setScanProgress(100);
    handDetection.stopCamera();
  }, [handDetection]);

  const queue = useDialogueQueue({
    speech,
    onReadingFinished: handleReadingFinished,
  });

  useEffect(() => {
    if (speech.ttsStatus.configured) {
      speech.prewarmSegment(AADHI_WELCOME_DIALOGUE);
    }
  }, [speech.ttsStatus.configured, speech.prewarmSegment]);

  const triggerPalmScanAndReading = useCallback(() => {
    if (scanTriggeredRef.current) return;
    scanTriggeredRef.current = true;
    setIsScanning(true);
    setScanProgress(12);
    const tenDialogues = session.startNewSession();
    queue.startScanningAndReading(tenDialogues);
  }, [queue, session]);

  useEffect(() => {
    if (
      view === "experience" &&
      !scanTriggeredRef.current &&
      handDetection.isActive &&
      handDetection.stabilityProgress >= 100 &&
      queue.phase !== "scanning" &&
      queue.phase !== "reading" &&
      queue.phase !== "blessing" &&
      queue.phase !== "done"
    ) {
      triggerPalmScanAndReading();
    }
  }, [
    handDetection.isActive,
    handDetection.stabilityProgress,
    queue.phase,
    triggerPalmScanAndReading,
    view,
  ]);

  useEffect(() => {
    if (queue.phase === "scanning") {
      setIsScanning(true);
      setScanProgress(Math.min(95, (queue.scanStepIndex + 1) * 32));
    } else if (queue.phase === "reading" || queue.phase === "blessing" || queue.phase === "done") {
      setIsScanning(false);
      setScanProgress(100);
    }
  }, [queue.phase, queue.scanStepIndex]);

  const handleEnterExperience = useCallback(async () => {
    scanTriggeredRef.current = false;
    setIsScanning(false);
    setScanProgress(0);
    setView("experience");

    queue.playWelcome(AADHI_WELCOME_DIALOGUE);
    await handDetection.startCamera("user");
  }, [handDetection, queue]);

  const handleReadAgain = useCallback(async () => {
    queue.stopAll();
    session.clearSession();
    handDetection.resetStability();
    scanTriggeredRef.current = false;
    setIsScanning(false);
    setScanProgress(0);

    queue.playWelcome(AADHI_WELCOME_DIALOGUE);
    if (!handDetection.isActive) {
      await handDetection.startCamera();
    }
  }, [handDetection, queue, session]);

  const handleReturnHome = useCallback(() => {
    queue.stopAll();
    session.clearSession();
    handDetection.stopCamera();
    scanTriggeredRef.current = false;
    setIsScanning(false);
    setScanProgress(0);
    setView("landing");
  }, [handDetection, queue, session]);

  const mascotState = useMemo(() => {
    if (queue.phase === "done") return MASCOT_STATES.CELEBRATION;
    if (queue.phase === "scanning") return MASCOT_STATES.SCANNING;
    if (speech.isSpeaking && !speech.isPaused) return MASCOT_STATES.SPEAKING;
    if (queue.phase === "welcome") return MASCOT_STATES.WELCOME;
    return MASCOT_STATES.IDLE;
  }, [queue.phase, speech.isPaused, speech.isSpeaking]);

  return (
    <div className="relative min-h-screen pb-12">
      <SnowBackdrop />

      {/* Twinkling Christmas Lights */}
      <div className="fairy-lights-bar sticky top-0 z-40 border-b border-amber-400/20 bg-[#031912]/90 px-2 py-2 backdrop-blur-md">
        {Array.from({ length: 16 }).map((_, i) => (
          <span key={i} className="fairy-bulb" aria-hidden="true" />
        ))}
      </div>

      {/* Header */}
      <header className="sticky top-[30px] z-30 border-b border-amber-400/20 bg-[#041f16]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <button
            type="button"
            onClick={handleReturnHome}
            className="flex cursor-pointer items-center gap-3 text-left"
          >
            <img
              src={MASCOT_IMAGE_SRC}
              alt="Aadhi Santa Mascot"
              className="h-11 w-11 rounded-full border-2 border-amber-400 bg-black object-contain"
            />
            <div>
              <h1 className="text-sm font-extrabold text-amber-300 sm:text-base">
                🎄 AADHI JOSIYAM ✨
              </h1>
              <p className="text-[11px] text-emerald-200/90 sm:text-xs">
                AI Christmas Palm Reading • Santa Aadhi
              </p>
            </div>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            {view === "experience" && (
              <button
                type="button"
                onClick={handleReturnHome}
                className="cursor-pointer rounded-full border border-amber-300/35 bg-black/45 px-3.5 py-2 text-xs font-bold text-amber-100 transition hover:bg-white/10"
              >
                Home
              </button>
            )}
            <MusicPlayer isPlaying={music.isPlaying} onToggle={music.toggleMusic} />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 pt-6">
        {view === "landing" ? (
          <JosiyamLanding
            onStartExperience={handleEnterExperience}
            isStarting={handDetection.isStarting}
          />
        ) : (
          <div className="space-y-6">
            <section className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
              <div className="flex flex-col items-center gap-4 lg:col-span-6">
                <div className="festive-glass relative flex w-full flex-col items-center rounded-[34px] px-4 py-6 sm:px-8 sm:py-8">
                  <div className="mb-4 flex flex-wrap items-center justify-center gap-2">
                    <span className="rounded-full border border-amber-400/45 bg-red-900/60 px-3.5 py-1 text-xs font-bold text-amber-200">
                      🎅 Aadhi Christmas Palm Reader
                    </span>
                    {queue.phase === "reading" && (
                      <span className="rounded-full border border-emerald-400/45 bg-emerald-900/60 px-3 py-1 text-xs font-bold text-emerald-200">
                        Good Thing {queue.readingIndex + 1} / {DIALOGUES_PER_SESSION}
                      </span>
                    )}
                    {queue.phase === "done" && (
                      <span className="rounded-full border border-amber-300/60 bg-amber-900/70 px-3 py-1 text-xs font-bold text-amber-200">
                        6 / 6 Complete ✨
                      </span>
                    )}
                  </div>

                  <AadhiMascot state={mascotState} size="hero" />
                </div>

                <JosiyamDialogueEngine
                  activeDialogue={queue.activeDialogue}
                  phase={queue.phase}
                  readingIndex={queue.readingIndex}
                  totalReadings={DIALOGUES_PER_SESSION}
                  speech={speech}
                  onNext={queue.nextDialogue}
                  onReplay={queue.replayCurrent}
                  onStop={() => {
                    queue.stopAll();
                  }}
                />
              </div>

              <div className="lg:col-span-6">
                {queue.phase === "done" ? (
                  <JosiyamResult
                    sessionDialogues={session.sessionDialogues}
                    onReadAgain={handleReadAgain}
                    onReturnHome={handleReturnHome}
                  />
                ) : (
                  <PalmCamera
                    videoRef={handDetection.videoRef}
                    isActive={handDetection.isActive}
                    isStarting={handDetection.isStarting}
                    isModelLoading={handDetection.isModelLoading}
                    facingMode={handDetection.facingMode}
                    errorMessage={handDetection.errorMessage}
                    hasPermissionDenied={handDetection.hasPermissionDenied}
                    landmarks={handDetection.landmarks}
                    handedness={handDetection.handedness}
                    handState={handDetection.handState}
                    instructionText={handDetection.instructionText}
                    stabilityProgress={handDetection.stabilityProgress}
                    isScanning={isScanning}
                    scanProgress={scanProgress}
                    isReadingActive={queue.phase === "reading" || queue.phase === "blessing"}
                    onStartCamera={handDetection.startCamera}
                    onStopCamera={handDetection.stopCamera}
                    onToggleFacing={handDetection.toggleFacingMode}
                    onStartReadingManually={triggerPalmScanAndReading}
                  />
                )}
              </div>
            </section>
          </div>
        )}
      </main>
    </div>
  );
}
