import { useCallback, useEffect, useRef, useState } from "react";

const NEURAL_TTS_ENDPOINT = "/api/tts/speak";
const NEURAL_STATUS_ENDPOINT = "/api/tts/status";
const NEURAL_VERIFY_ENDPOINT = "/api/tts/verify";

function sanitizeSpeech(rawText) {
  return String(rawText || "")
    .replace(/\s{2,}/g, " ")
    .trim();
}

function pickBrowserVoice(liveVoices, preferTamil = false) {
  const list = liveVoices || [];
  if (preferTamil) {
    const tamil = list.filter((v) => v.lang?.toLowerCase().startsWith("ta"));
    if (tamil.length > 0) return { voice: tamil[0], isTamil: true };
  }

  const liveEnglish = list.filter((v) => v.lang?.toLowerCase().startsWith("en"));
  if (liveEnglish.length === 0) return { voice: null, isTamil: false };

  const natural = liveEnglish.filter((v) => /natural|online|google/i.test(v.name));
  const pool = natural.length > 0 ? natural : liveEnglish;

  const maleMatch = pool.find((v) =>
    /george|daniel|brian|andrew|guy|ryan|christopher|eric|mark|david|uk english male/i.test(
      v.name
    )
  );
  return { voice: maleMatch || pool[0], isTamil: false };
}

export function useTamilSpeech({ onComplete } = {}) {
  const [volume, setVolumeState] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isLoadingAudio, setIsLoadingAudio] = useState(false);
  const [activeSegmentIndex, setActiveSegmentIndex] = useState(-1);
  const [currentSegments, setCurrentSegments] = useState([]);
  const [speechNotice, setSpeechNotice] = useState("");
  const [voices, setVoices] = useState([]);
  const [ttsStatus, setTtsStatus] = useState({
    checked: false,
    backendReachable: false,
    configured: false,
    activeProvider: null,
    verifiedVoiceName: "",
  });

  const sessionRef = useRef(0);
  const fallbackTimerRef = useRef(null);
  const neuralAudioRef = useRef(null);
  const usingBrowserVoiceRef = useRef(false);
  const audioCacheRef = useRef(new Map());
  const inflightCacheRef = useRef(new Map());
  const volumeRef = useRef(volume);
  const isMutedRef = useRef(isMuted);
  const voicesRef = useRef(voices);
  const onCompleteRef = useRef(onComplete);

  volumeRef.current = volume;
  isMutedRef.current = isMuted;
  voicesRef.current = voices;
  onCompleteRef.current = onComplete;

  const isSpeechSupported =
    typeof window !== "undefined" &&
    "speechSynthesis" in window &&
    typeof window.SpeechSynthesisUtterance === "function";

  useEffect(() => {
    if (!isSpeechSupported) return undefined;
    const updateVoices = () => {
      const list = window.speechSynthesis.getVoices() || [];
      setVoices(list);
      voicesRef.current = list;
    };
    updateVoices();
    window.speechSynthesis.addEventListener("voiceschanged", updateVoices);
    return () => {
      window.speechSynthesis.removeEventListener("voiceschanged", updateVoices);
    };
  }, [isSpeechSupported]);

  const refreshTtsStatus = useCallback(async () => {
    try {
      const res = await fetch(NEURAL_STATUS_ENDPOINT);
      if (!res.ok) throw new Error("Status unavailable");
      const data = await res.json();
      let verifiedVoiceName = "";

      if (data.configured) {
        try {
          const vRes = await fetch(NEURAL_VERIFY_ENDPOINT);
          if (vRes.ok) {
            const vData = await vRes.json();
            if (vData.ok && vData.voiceName) {
              verifiedVoiceName = vData.voiceName;
            }
          }
        } catch {
          // Optional verify call
        }
      }

      setTtsStatus({
        checked: true,
        backendReachable: true,
        configured: Boolean(data.configured),
        activeProvider: data.activeProvider || null,
        verifiedVoiceName,
      });
      return data;
    } catch {
      setTtsStatus({
        checked: true,
        backendReachable: false,
        configured: false,
        activeProvider: null,
        verifiedVoiceName: "",
      });
      return null;
    }
  }, []);

  useEffect(() => {
    refreshTtsStatus();
  }, [refreshTtsStatus]);

  const clearFallbackTimer = useCallback(() => {
    if (fallbackTimerRef.current) {
      clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
  }, []);

  const stop = useCallback(() => {
    sessionRef.current += 1;
    clearFallbackTimer();
    usingBrowserVoiceRef.current = false;

    if (neuralAudioRef.current) {
      try {
        neuralAudioRef.current.onended = null;
        neuralAudioRef.current.onerror = null;
        neuralAudioRef.current.pause();
        neuralAudioRef.current.currentTime = 0;
      } catch {
        // Ignore cleanup errors
      }
      neuralAudioRef.current = null;
    }

    if (isSpeechSupported) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore cancel errors
      }
    }

    setIsLoadingAudio(false);
    setIsSpeaking(false);
    setIsPaused(false);
    setActiveSegmentIndex(-1);
  }, [clearFallbackTimer, isSpeechSupported]);

  const fetchSantaAudioUrl = useCallback(async (segment) => {
    const cleanSpeech = sanitizeSpeech(segment.speech || segment.display);
    const emotion = segment.emotion || "josiyam";
    const cacheKey = `${emotion}|${cleanSpeech}`;

    if (audioCacheRef.current.has(cacheKey)) {
      return audioCacheRef.current.get(cacheKey);
    }

    if (inflightCacheRef.current.has(cacheKey)) {
      return inflightCacheRef.current.get(cacheKey);
    }

    const promise = (async () => {
      const res = await fetch(NEURAL_TTS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: cleanSpeech,
          displayText: segment.display || cleanSpeech,
          emotion,
        }),
      });

      if (!res.ok) {
        const errBody = await res.json().catch(() => ({}));
        const err = new Error(errBody?.message || `ElevenLabs TTS HTTP ${res.status}`);
        err.code = errBody?.error || "TTS_ERROR";
        throw err;
      }

      const blob = await res.blob();
      const objectUrl = URL.createObjectURL(blob);
      audioCacheRef.current.set(cacheKey, objectUrl);
      return objectUrl;
    })();

    inflightCacheRef.current.set(cacheKey, promise);
    try {
      return await promise;
    } finally {
      inflightCacheRef.current.delete(cacheKey);
    }
  }, []);

  const prewarmSegment = useCallback(
    (segment) => {
      if (!ttsStatus.configured || (!segment?.speech && !segment?.display)) return;
      fetchSantaAudioUrl(segment).catch(() => {});
    },
    [fetchSantaAudioUrl, ttsStatus.configured]
  );

  const speakSegments = useCallback(
    (segmentsInput, { triggerCompleteCallback = true, onAllDone } = {}) => {
      const normalized = (Array.isArray(segmentsInput) ? segmentsInput : [segmentsInput])
        .map((item) => {
          if (typeof item === "string") {
            return { display: item.trim(), speech: item.trim(), emotion: "josiyam" };
          }
          return {
            display: String(item?.display || item?.speech || "").trim(),
            speech: String(item?.speech || item?.display || "").trim(),
            emotion: item?.emotion || "josiyam",
          };
        })
        .filter((s) => s.speech.length > 0);

      if (normalized.length === 0) return;

      stop();
      const mySession = sessionRef.current;
      setCurrentSegments(normalized);
      setIsSpeaking(true);
      setIsPaused(false);
      setActiveSegmentIndex(0);
      setSpeechNotice("");

      const finishAll = () => {
        if (sessionRef.current !== mySession) return;
        usingBrowserVoiceRef.current = false;
        setIsLoadingAudio(false);
        setIsSpeaking(false);
        setIsPaused(false);
        setActiveSegmentIndex(-1);
        if (onAllDone) {
          onAllDone();
        } else if (triggerCompleteCallback && onCompleteRef.current) {
          onCompleteRef.current();
        }
      };

      const runTimedSubtitleFallback = (index, noticeText = "") => {
        if (sessionRef.current !== mySession) return;
        if (noticeText) setSpeechNotice(noticeText);
        setIsLoadingAudio(false);
        setActiveSegmentIndex(index);

        const words = normalized[index].display.split(/\s+/).length;
        const durationMs = Math.max(3200, Math.min(8000, words * 450));

        fallbackTimerRef.current = setTimeout(() => {
          if (sessionRef.current !== mySession) return;
          if (index + 1 < normalized.length) {
            speakAtIndex(index + 1);
          } else {
            finishAll();
          }
        }, durationMs);
      };

      const speakWithBrowserFallback = (index, noticeText = "") => {
        if (sessionRef.current !== mySession) return;
        if (index >= normalized.length) {
          finishAll();
          return;
        }

        const effectiveVol = isMutedRef.current ? 0 : volumeRef.current;
        if (!isSpeechSupported || effectiveVol === 0) {
          runTimedSubtitleFallback(index, noticeText);
          return;
        }

        if (noticeText) setSpeechNotice(noticeText);
        setIsLoadingAudio(false);
        setActiveSegmentIndex(index);
        usingBrowserVoiceRef.current = true;

        const liveVoices = window.speechSynthesis.getVoices() || voicesRef.current;
        const { voice: chosenVoice, isTamil } = pickBrowserVoice(liveVoices, true);
        const spokenText = sanitizeSpeech(
          isTamil
            ? normalized[index].speech || normalized[index].display
            : normalized[index].display || normalized[index].speech
        );

        const utterance = new window.SpeechSynthesisUtterance(spokenText);
        if (chosenVoice) {
          utterance.voice = chosenVoice;
          utterance.lang = chosenVoice.lang || (isTamil ? "ta-IN" : "en-US");
        } else {
          utterance.lang = "en-US";
        }

        utterance.rate = 1.02;
        utterance.pitch = 0.76;
        utterance.volume = effectiveVol;

        let settled = false;
        const words = spokenText.split(/\s+/).length;
        const watchdogMs = Math.max(6000, words * 750 + 3500);

        const moveNext = () => {
          if (settled || sessionRef.current !== mySession) return;
          settled = true;
          clearFallbackTimer();
          usingBrowserVoiceRef.current = false;
          if (index + 1 < normalized.length) {
            speakAtIndex(index + 1);
          } else {
            finishAll();
          }
        };

        utterance.onend = moveNext;
        utterance.onerror = () => {
          if (settled || sessionRef.current !== mySession) return;
          settled = true;
          clearFallbackTimer();
          usingBrowserVoiceRef.current = false;
          runTimedSubtitleFallback(
            index,
            "Browser audio was blocked before interaction; click Play or Replay to hear Aadhi."
          );
        };

        fallbackTimerRef.current = setTimeout(moveNext, watchdogMs);

        try {
          window.speechSynthesis.cancel();
          window.speechSynthesis.speak(utterance);
        } catch {
          clearFallbackTimer();
          usingBrowserVoiceRef.current = false;
          runTimedSubtitleFallback(index, noticeText);
        }
      };

      const speakAtIndex = async (index) => {
        if (sessionRef.current !== mySession) return;
        if (index >= normalized.length) {
          finishAll();
          return;
        }

        setActiveSegmentIndex(index);
        setIsLoadingAudio(true);

        try {
          const audioUrl = await fetchSantaAudioUrl(normalized[index]);
          if (sessionRef.current !== mySession) return;

          if (index + 1 < normalized.length) {
            prewarmSegment(normalized[index + 1]);
          }

          const audio = new Audio(audioUrl);
          audio.volume = isMutedRef.current ? 0 : volumeRef.current;
          neuralAudioRef.current = audio;
          usingBrowserVoiceRef.current = false;
          setIsLoadingAudio(false);
          setSpeechNotice("");

          let settled = false;
          audio.onended = () => {
            if (settled || sessionRef.current !== mySession) return;
            settled = true;
            audio.onended = null;
            audio.onerror = null;
            if (index + 1 < normalized.length) {
              speakAtIndex(index + 1);
            } else {
              finishAll();
            }
          };

          audio.onerror = () => {
            if (settled || sessionRef.current !== mySession) return;
            settled = true;
            audio.onended = null;
            audio.onerror = null;
            speakWithBrowserFallback(
              index,
              "ElevenLabs audio playback failed; using built-in Santa voice fallback."
            );
          };

          await audio.play();
        } catch (err) {
          if (sessionRef.current !== mySession) return;
          const isQuota = err?.code === "QUOTA_EXCEEDED" || /quota|credit/i.test(err?.message || "");
          speakWithBrowserFallback(
            index,
            isQuota
              ? "ElevenLabs credits are currently at 0; using built-in browser Santa voice fallback."
              : "ElevenLabs voice service is temporarily unavailable; using built-in Santa voice fallback."
          );
        }
      };

      speakAtIndex(0);
    },
    [clearFallbackTimer, fetchSantaAudioUrl, isSpeechSupported, prewarmSegment, stop]
  );

  const pause = useCallback(() => {
    if (!isSpeaking || isPaused) return;
    if (neuralAudioRef.current) {
      neuralAudioRef.current.pause();
      setIsPaused(true);
      return;
    }
    if (usingBrowserVoiceRef.current && isSpeechSupported) {
      try {
        window.speechSynthesis.pause();
        setIsPaused(true);
      } catch {
        // Ignore unsupported pause
      }
    }
  }, [isPaused, isSpeaking, isSpeechSupported]);

  const resume = useCallback(() => {
    if (!isSpeaking || !isPaused) return;
    if (neuralAudioRef.current) {
      neuralAudioRef.current.play().catch(() => {});
      setIsPaused(false);
      return;
    }
    if (usingBrowserVoiceRef.current && isSpeechSupported) {
      try {
        window.speechSynthesis.resume();
        setIsPaused(false);
      } catch {
        // Ignore unsupported resume
      }
    }
  }, [isPaused, isSpeaking, isSpeechSupported]);

  const replay = useCallback(() => {
    if (currentSegments.length > 0) {
      speakSegments(currentSegments);
    }
  }, [currentSegments, speakSegments]);

  const setVolume = useCallback((nextVal) => {
    const clamped = Math.min(1, Math.max(0, Number(nextVal)));
    setVolumeState(clamped);
    volumeRef.current = clamped;
    if (clamped > 0 && isMutedRef.current) {
      setIsMuted(false);
      isMutedRef.current = false;
    }
    if (neuralAudioRef.current) {
      neuralAudioRef.current.volume = clamped;
    }
  }, []);

  const toggleMute = useCallback(() => {
    const nextMuted = !isMutedRef.current;
    setIsMuted(nextMuted);
    isMutedRef.current = nextMuted;
    if (neuralAudioRef.current) {
      neuralAudioRef.current.volume = nextMuted ? 0 : volumeRef.current;
    }
  }, []);

  useEffect(() => {
    const cache = audioCacheRef.current;
    return () => {
      stop();
      cache.forEach((url) => URL.revokeObjectURL(url));
      cache.clear();
    };
  }, [stop]);

  return {
    volume,
    setVolume,
    isMuted,
    toggleMute,
    isSpeaking,
    isPaused,
    isLoadingAudio,
    activeSegmentIndex,
    currentSegments,
    speechNotice,
    ttsStatus,
    refreshTtsStatus,
    prewarmSegment,
    speakSegments,
    pause,
    resume,
    stop,
    replay,
  };
}
