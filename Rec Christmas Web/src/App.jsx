import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import AdhiMascot, { MASCOT_IMAGE_SRC, MASCOT_STATES } from "./components/AdhiMascot";
import CameraAccess from "./components/CameraAccess";
import MusicPlayer, { useFestiveMusic } from "./components/MusicPlayer";
import SelfieBooth from "./components/SelfieBooth";
import TamilSubtitle from "./components/TamilSubtitle";
import { FIXED_INTRO_GREETING } from "./data/tamilGreetings";
import { useCamera } from "./hooks/useCamera";
import { useGreetingQueue } from "./hooks/useGreetingQueue";
import { useTamilSpeech } from "./hooks/useTamilSpeech";

const MAX_DIALOGUES_PER_PERSON = 5;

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

  return (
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
  );
}

export default function App() {
  const [mascotState, setMascotState] = useState(MASCOT_STATES.DANCE);
  const [sessionActive, setSessionActive] = useState(false);
  const [sessionCompleted, setSessionCompleted] = useState(false);
  const [personNumber, setPersonNumber] = useState(0);
  const [personDialogueCount, setPersonDialogueCount] = useState(0);

  const celebrationTimerRef = useRef(null);
  const selfieBoothRef = useRef(null);
  const sessionStartedRef = useRef(false);
  const personDialogueCountRef = useRef(0);

  const camera = useCamera();
  const music = useFestiveMusic();
  const greetingQueue = useGreetingQueue();

  const clearPendingTimers = useCallback(() => {
    if (celebrationTimerRef.current) {
      clearTimeout(celebrationTimerRef.current);
      celebrationTimerRef.current = null;
    }
  }, []);

  const speakGreetingItem = useCallback((item, speakFn) => {
    const segments = Array.isArray(item?.segments)
      ? item.segments
      : [{ display: item.display, speech: item.speech, emotion: item.emotion || "christmas" }];
    setMascotState(MASCOT_STATES.GREETING);
    speakFn(segments);
  }, []);

  const handleDialogueComplete = useCallback(() => {
    if (personDialogueCountRef.current >= MAX_DIALOGUES_PER_PERSON) {
      setSessionCompleted(true);
      setSessionActive(false);
      setMascotState(MASCOT_STATES.CELEBRATION);
      celebrationTimerRef.current = setTimeout(() => {
        setMascotState(MASCOT_STATES.DANCE);
      }, 2800);
      return;
    }

    const nextCount = personDialogueCountRef.current + 1;
    personDialogueCountRef.current = nextCount;
    setPersonDialogueCount(nextCount);

    const next = greetingQueue.pickNextGreeting();
    speakGreetingItem(next, speechRef.current.speakSegments);

    if (nextCount < MAX_DIALOGUES_PER_PERSON) {
      const upcoming = greetingQueue.peekNextGreeting();
      speechRef.current.prewarmSegment(upcoming);
    }
  }, [greetingQueue, speakGreetingItem]);

  const speech = useTamilSpeech({
    onComplete: handleDialogueComplete,
  });

  const speechRef = useRef(speech);
  speechRef.current = speech;

  useEffect(() => {
    if (speech.ttsStatus.configured) {
      speech.prewarmSegment(FIXED_INTRO_GREETING.segments[0]);
    }
  }, [speech.ttsStatus.configured, speech.prewarmSegment]);

  const startNewGreetingSession = useCallback(() => {
    clearPendingTimers();
    sessionStartedRef.current = true;
    personDialogueCountRef.current = 1;

    setPersonNumber((prev) => prev + 1);
    setPersonDialogueCount(1);
    setSessionCompleted(false);
    setSessionActive(true);

    const fixedIntro = greetingQueue.selectFixedIntroGreeting();
    speakGreetingItem(fixedIntro, speechRef.current.speakSegments);

    const upcoming = greetingQueue.peekNextGreeting();
    speechRef.current.prewarmSegment(upcoming);
  }, [clearPendingTimers, greetingQueue, speakGreetingItem]);

  useEffect(() => {
    if (camera.faceDetected && !sessionStartedRef.current) {
      startNewGreetingSession();
    } else if (!camera.faceDetected && sessionCompleted) {
      sessionStartedRef.current = false;
    }
  }, [camera.faceDetected, sessionCompleted, startNewGreetingSession]);

  useEffect(() => {
    if (speech.isSpeaking && !speech.isPaused) {
      setMascotState(MASCOT_STATES.GREETING);
    }
  }, [speech.isPaused, speech.isSpeaking]);

  useEffect(() => {
    return () => {
      clearPendingTimers();
    };
  }, [clearPendingTimers]);

  const handleQuickCapture = () => {
    selfieBoothRef.current?.triggerCapture();
    document.getElementById("selfie-booth")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleQuickRetake = () => {
    selfieBoothRef.current?.retake();
    document.getElementById("selfie-booth")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="relative min-h-screen pb-12">
      <SnowBackdrop />

      {/* Festive Fairy Lights */}
      <div className="fairy-lights-bar sticky top-0 z-40 border-b border-amber-400/20 bg-[#031912]/90 px-2 py-2 backdrop-blur-md">
        {Array.from({ length: 16 }).map((_, i) => (
          <span key={i} className="fairy-bulb" aria-hidden="true" />
        ))}
      </div>

      {/* Header */}
      <header className="sticky top-[30px] z-30 border-b border-amber-400/20 bg-[#041f16]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <div className="flex items-center gap-3">
            <img
              src={MASCOT_IMAGE_SRC}
              alt="Aadhi Santa Mascot"
              className="h-11 w-11 rounded-full border-2 border-amber-400 bg-black object-contain"
            />
            <div>
              <h1 className="text-sm font-extrabold text-amber-300 sm:text-base">
                🎄 AIML Christmas Magic – Meet Aadhi Santa 🎅
              </h1>
              <p className="text-[11px] text-emerald-200/90 sm:text-xs">
                Rajalakshmi Engineering College, Chennai • Artificial Intelligence &amp; Machine Learning Department
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <nav className="hidden items-center gap-1.5 text-xs font-bold md:flex" aria-label="Sections">
              <a
                href="#adhi-stage"
                className="rounded-full px-3 py-1.5 text-amber-100 transition hover:bg-white/10"
              >
                Aadhi Stage
              </a>
              <a
                href="#selfie-booth"
                className="rounded-full px-3 py-1.5 text-amber-100 transition hover:bg-white/10"
              >
                Selfie Booth
              </a>
            </nav>

            <MusicPlayer isPlaying={music.isPlaying} onToggle={music.toggleMusic} />
          </div>
        </div>
      </header>

      {/* Main Stage + Selfie Booth */}
      <main className="mx-auto max-w-7xl space-y-8 px-4 pt-6">
        <section id="adhi-stage" className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          <div className="flex flex-col items-center gap-5 lg:col-span-7">
            <div className="festive-glass relative flex w-full flex-col items-center rounded-[34px] px-4 py-7 sm:px-8 sm:py-9">
              <div className="mb-4 flex flex-wrap items-center justify-center gap-2">
                <span className="rounded-full border border-amber-400/45 bg-red-900/60 px-3.5 py-1 text-xs font-bold text-amber-200">
                  🎅 Official REC Christmas Mascot – Aadhi
                </span>
                {sessionActive && (
                  <span className="rounded-full border border-emerald-400/45 bg-emerald-900/60 px-3 py-1 text-xs font-bold text-emerald-200">
                    Person #{personNumber} • Dialogue {personDialogueCount} / {MAX_DIALOGUES_PER_PERSON}
                  </span>
                )}
                {sessionCompleted && (
                  <span className="rounded-full border border-amber-300/60 bg-amber-900/70 px-3 py-1 text-xs font-bold text-amber-200">
                    Complete • Ready for Next Person
                  </span>
                )}
              </div>

              <AdhiMascot state={mascotState} size="hero" />
            </div>

            <TamilSubtitle
              segments={greetingQueue.currentSegments}
              activeSegmentIndex={speech.activeSegmentIndex}
              isSpeaking={speech.isSpeaking}
              category={greetingQueue.currentGreeting?.category}
              greetingId={`${greetingQueue.currentGreeting?.id}-${personNumber}-${personDialogueCount}`}
            />
          </div>

          <div className="lg:col-span-5">
            <CameraAccess
              videoRef={camera.videoRef}
              isActive={camera.isActive}
              isStarting={camera.isStarting}
              facingMode={camera.facingMode}
              errorMessage={camera.errorMessage}
              faceDetected={camera.faceDetected}
              scanStatus={camera.scanStatus}
              detectorEngine={camera.detectorEngine}
              onStartCamera={camera.startCamera}
              onStopCamera={() => {
                camera.stopCamera();
                sessionStartedRef.current = false;
              }}
              onToggleFacing={camera.toggleFacingMode}
              onCaptureSelfie={handleQuickCapture}
              onRetakeSelfie={handleQuickRetake}
              onTriggerGreetingManually={() => {
                camera.markFaceDetectedManually();
                startNewGreetingSession();
              }}
            />
          </div>
        </section>

        {/* Christmas Selfie Booth */}
        <SelfieBooth
          ref={selfieBoothRef}
          videoRef={camera.videoRef}
          isCameraActive={camera.isActive}
          facingMode={camera.facingMode}
          onStartCamera={camera.startCamera}
        />
      </main>
    </div>
  );
}
