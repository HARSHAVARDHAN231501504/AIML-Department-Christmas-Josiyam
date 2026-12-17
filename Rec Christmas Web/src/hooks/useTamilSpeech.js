import { useCallback, useEffect, useMemo, useRef, useState } from "react";

export const VOICE_PRESETS = [
  {
    id: "santa",
    label: "🎅 Classic Jolly Santa (Deep & Fast)",
    description: "Deep baritone Santa Claus pitch talking cheerfully with faculty, staff, and students",
    pitch: 0.72,
    rateMultiplier: 1.04,
    preferredGender: "male",
  },
  {
    id: "excited",
    label: "🎉 Cheerful & Playful Santa",
    description: "Brighter energetic holiday greeting style",
    pitch: 0.84,
    rateMultiplier: 1.08,
    preferredGender: "male",
  },
  {
    id: "mentor",
    label: "💡 Warm Campus Mentor Santa",
    description: "Steady encouraging baritone for inspiration, leadership, and holiday cheer",
    pitch: 0.76,
    rateMultiplier: 1.02,
    preferredGender: "male",
  },
];

const STORAGE_KEY = "rec_aiml_english_santa_voice_v2";
const NEURAL_TTS_ENDPOINT = import.meta.env?.VITE_TAMIL_NEURAL_TTS_URL || "/api/tts/speak";
const NEURAL_STATUS_ENDPOINT = "/api/tts/status";

function loadStoredSettings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function saveStoredSettings(settings) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  } catch {
    // Ignore storage quota errors
  }
}

function sanitizeEnglishSpeech(rawText) {
  return String(rawText || "")
    .replace(/[—–]+/g, ", ")
    .replace(/!{2,}/g, "!")
    .replace(/\.{2,}/g, ".")
    .replace(/\s{2,}/g, " ")
    .trim();
}

export function useTamilSpeech({ onComplete } = {}) {
  const stored = useMemo(() => loadStoredSettings(), []);

  const [presetId, setPresetId] = useState(stored?.presetId || "santa");
  const [selectedVoiceURI, setSelectedVoiceURI] = useState(stored?.selectedVoiceURI || "");
  const [rate, setRate] = useState(typeof stored?.rate === "number" ? stored.rate : 1.14);
  const [volume, setVolume] = useState(typeof stored?.volume === "number" ? stored.volume : 1);

  const [voices, setVoices] = useState([]);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [activeSegmentIndex, setActiveSegmentIndex] = useState(-1);
  const [currentSegments, setCurrentSegments] = useState([]);
  const [speechNoticeEn, setSpeechNoticeEn] = useState("");
  const [ttsStatus, setTtsStatus] = useState({
    checked: false,
    backendReachable: false,
    configured: false,
    activeProvider: null,
    verifiedVoiceName: "",
    supportedProviders: [],
  });
  const [activeAudioMode, setActiveAudioMode] = useState("checking");

  const sessionRef = useRef(0);
  const fallbackTimerRef = useRef(null);
  const pauseTimerRef = useRef(null);
  const speakDelayTimerRef = useRef(null);
  const neuralAudioRef = useRef(null);
  const audioCacheRef = useRef(new Map());
  const inflightCacheRef = useRef(new Map());
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const isSpeechSupported =
    typeof window !== "undefined" &&
    "speechSynthesis" in window &&
    typeof window.SpeechSynthesisUtterance === "function";

  const refreshTtsStatus = useCallback(async () => {
    try {
      const res = await fetch(NEURAL_STATUS_ENDPOINT);
      if (!res.ok) throw new Error("Status unavailable");
      const data = await res.json();
      let verifiedVoiceName = "";
      if (data.configured) {
        try {
          const vRes = await fetch("/api/tts/verify");
          if (vRes.ok) {
            const vData = await vRes.json();
            if (vData.ok && vData.voiceName) {
              verifiedVoiceName = vData.voiceName;
            }
          }
        } catch {
          // Ignore optional verify network failure
        }
      }
      setTtsStatus({
        checked: true,
        backendReachable: true,
        configured: Boolean(data.configured),
        activeProvider: data.activeProvider || null,
        verifiedVoiceName,
        supportedProviders: Array.isArray(data.supportedProviders) ? data.supportedProviders : [],
      });
      setActiveAudioMode(data.configured ? "neural" : "browser-fallback");
      return data;
    } catch {
      setTtsStatus((prev) => ({
        ...prev,
        checked: true,
        backendReachable: false,
        configured: false,
        activeProvider: null,
        verifiedVoiceName: "",
      }));
      setActiveAudioMode(isSpeechSupported ? "browser-fallback" : "captions-only");
      return null;
    }
  }, [isSpeechSupported]);

  useEffect(() => {
    refreshTtsStatus();
  }, [refreshTtsStatus]);

  useEffect(() => {
    if (!isSpeechSupported) return undefined;
    const updateVoices = () => {
      setVoices(window.speechSynthesis.getVoices() || []);
    };
    updateVoices();
    window.speechSynthesis.addEventListener("voiceschanged", updateVoices);
    return () => {
      window.speechSynthesis.removeEventListener("voiceschanged", updateVoices);
    };
  }, [isSpeechSupported]);

  useEffect(() => {
    saveStoredSettings({ presetId, selectedVoiceURI, rate, volume });
  }, [presetId, selectedVoiceURI, rate, volume]);

  const englishVoices = useMemo(() => {
    return voices.filter((v) => v.lang?.toLowerCase().startsWith("en"));
  }, [voices]);

  const activePreset = useMemo(
    () => VOICE_PRESETS.find((p) => p.id === presetId) || VOICE_PRESETS[0],
    [presetId]
  );

  // Prefer warm natural male English voices for Santa Claus delivery
  const pickSantaEnglishVoice = useCallback(
    (liveVoices = voices) => {
      const liveEnglish = liveVoices.filter((v) => v.lang?.toLowerCase().startsWith("en"));
      if (selectedVoiceURI) {
        const manual = liveEnglish.find((v) => v.voiceURI === selectedVoiceURI);
        if (manual) return manual;
      }
      if (liveEnglish.length === 0) return null;

      const natural = liveEnglish.filter((v) => /natural|online|google/i.test(v.name));
      const pool = natural.length > 0 ? natural : liveEnglish;

      const maleMatch = pool.find((v) =>
        /george|daniel|brian|andrew|guy|ryan|christopher|eric|mark|david|uk english male/i.test(
          v.name
        )
      );
      return maleMatch || pool[0];
    },
    [selectedVoiceURI, voices]
  );

  const clearTimers = useCallback(() => {
    if (fallbackTimerRef.current) {
      clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
    if (pauseTimerRef.current) {
      clearTimeout(pauseTimerRef.current);
      pauseTimerRef.current = null;
    }
    if (speakDelayTimerRef.current) {
      clearTimeout(speakDelayTimerRef.current);
      speakDelayTimerRef.current = null;
    }
  }, []);

  const stop = useCallback(() => {
    sessionRef.current += 1;
    clearTimers();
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
    setIsSpeaking(false);
    setIsPaused(false);
    setActiveSegmentIndex(-1);
  }, [clearTimers, isSpeechSupported]);

  const fetchNeuralAudioUrl = useCallback(
    async (segment) => {
      const cleanSpeech = sanitizeEnglishSpeech(segment.speech || segment.display);
      const emotion = segment.emotion || "christmas";
      const cacheKey = `${activePreset.id}|${emotion}|${cleanSpeech}`;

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
            displayText: cleanSpeech,
            emotion,
            preset: activePreset.id,
          }),
        });

        if (!res.ok) {
          const errBody = await res.json().catch(() => ({}));
          const err = new Error(errBody?.message || `TTS HTTP ${res.status}`);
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
    },
    [activePreset.id]
  );

  const prewarmSegment = useCallback(
    (segment) => {
      if (!ttsStatus.configured || !segment?.speech) return;
      fetchNeuralAudioUrl(segment).catch(() => {});
    },
    [fetchNeuralAudioUrl, ttsStatus.configured]
  );

  const speakSegments = useCallback(
    (segmentsInput, { triggerCompleteCallback = true } = {}) => {
      const normalized = (Array.isArray(segmentsInput) ? segmentsInput : [segmentsInput])
        .map((item) => {
          if (typeof item === "string") {
            return { display: item.trim(), speech: item.trim(), emotion: "christmas" };
          }
          return {
            display: String(item?.display || item?.speech || "").trim(),
            speech: String(item?.speech || item?.display || "").trim(),
            emotion: item?.emotion || "christmas",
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

      const finishAll = () => {
        if (sessionRef.current !== mySession) return;
        setIsSpeaking(false);
        setIsPaused(false);
        setActiveSegmentIndex(-1);
        if (triggerCompleteCallback && onCompleteRef.current) {
          onCompleteRef.current();
        }
      };

      const advanceTimedCaptions = (index) => {
        if (sessionRef.current !== mySession) return;
        const text = normalized[index].speech;
        const words = text.split(/\s+/).length;
        const durationMs = Math.max(2600, Math.round((words / Math.max(rate, 0.75)) * 450));

        fallbackTimerRef.current = setTimeout(() => {
          if (sessionRef.current !== mySession) return;
          if (index + 1 < normalized.length) {
            setActiveSegmentIndex(index + 1);
            advanceTimedCaptions(index + 1);
          } else {
            finishAll();
          }
        }, durationMs);
      };

      const speakWithBrowserFallback = (index, reasonMsg = "") => {
        if (sessionRef.current !== mySession) return;
        if (index >= normalized.length) {
          finishAll();
          return;
        }

        if (!isSpeechSupported || volume === 0) {
          setActiveAudioMode("captions-only");
          advanceTimedCaptions(index);
          return;
        }

        setActiveAudioMode("browser-fallback");
        if (reasonMsg) {
          setSpeechNoticeEn(reasonMsg);
        }

        setActiveSegmentIndex(index);
        const liveVoices = window.speechSynthesis.getVoices() || voices;
        const chosenVoice = pickSantaEnglishVoice(liveVoices);
        const spokenText = sanitizeEnglishSpeech(normalized[index].speech || normalized[index].display);

        const utterance = new window.SpeechSynthesisUtterance(spokenText);
        if (chosenVoice) {
          utterance.voice = chosenVoice;
          utterance.lang = chosenVoice.lang || "en-US";
        } else {
          utterance.lang = "en-US";
        }

        const effectiveRate = Math.min(1.45, Math.max(0.85, rate * activePreset.rateMultiplier));
        utterance.rate = effectiveRate;
        utterance.pitch = activePreset.pitch;
        utterance.volume = volume;

        let settled = false;
        const wordCount = spokenText.split(/\s+/).length;
        const watchdogMs = Math.max(5500, Math.round((wordCount / effectiveRate) * 900) + 3000);

        const moveNext = () => {
          if (settled || sessionRef.current !== mySession) return;
          settled = true;
          clearTimers();
          if (index + 1 < normalized.length) {
            speakWithBrowserFallback(index + 1);
          } else {
            finishAll();
          }
        };

        utterance.onend = moveNext;
        utterance.onerror = (event) => {
          if (settled || sessionRef.current !== mySession) return;
          settled = true;
          clearTimers();
          if (event?.error === "not-allowed") {
            setSpeechNoticeEn(
              "Browser blocked audio before user interaction. Click 'Replay' or 'Test Santa Voice' to hear Santa Aadhi!"
            );
          }
          advanceTimedCaptions(index);
        };

        fallbackTimerRef.current = setTimeout(moveNext, watchdogMs);

        try {
          window.speechSynthesis.speak(utterance);
        } catch {
          clearTimers();
          advanceTimedCaptions(index);
        }
      };

      const speakAtIndex = async (index) => {
        if (sessionRef.current !== mySession) return;
        if (index >= normalized.length) {
          finishAll();
          return;
        }

        setActiveSegmentIndex(index);

        if (volume === 0) {
          advanceTimedCaptions(index);
          return;
        }

        if (ttsStatus.configured) {
          try {
            const audioUrl = await fetchNeuralAudioUrl(normalized[index]);
            if (sessionRef.current !== mySession) return;

            if (index + 1 < normalized.length) {
              prewarmSegment(normalized[index + 1]);
            }

            const audio = new Audio(audioUrl);
            audio.volume = volume;
            audio.playbackRate = Math.min(1.45, Math.max(0.85, rate));
            neuralAudioRef.current = audio;
            setActiveAudioMode("neural");
            setSpeechNoticeEn("");

            let audioHandled = false;
            audio.onended = () => {
              if (audioHandled || sessionRef.current !== mySession) return;
              audioHandled = true;
              audio.onended = null;
              audio.onerror = null;
              if (index + 1 < normalized.length) {
                speakAtIndex(index + 1);
              } else {
                finishAll();
              }
            };

            audio.onerror = () => {
              if (audioHandled || sessionRef.current !== mySession) return;
              audioHandled = true;
              audio.onended = null;
              audio.onerror = null;
              speakWithBrowserFallback(
                index,
                "Neural audio playback failed; playing browser English Santa voice."
              );
            };

            await audio.play();
            return;
          } catch (err) {
            if (sessionRef.current !== mySession) return;
            speakWithBrowserFallback(
              index,
              err?.code === "NO_TTS_API_KEY"
                ? ""
                : `Neural TTS unavailable (${err?.message || "error"}); playing browser English Santa voice.`
            );
            return;
          }
        }

        speakWithBrowserFallback(index);
      };

      if (ttsStatus.configured) {
        speakAtIndex(0);
      } else {
        speakDelayTimerRef.current = setTimeout(() => {
          speakAtIndex(0);
        }, 25);
      }
    },
    [
      activePreset.pitch,
      activePreset.rateMultiplier,
      clearTimers,
      fetchNeuralAudioUrl,
      isSpeechSupported,
      pickSantaEnglishVoice,
      prewarmSegment,
      rate,
      stop,
      ttsStatus.configured,
      voices,
      volume,
    ]
  );

  const pause = useCallback(() => {
    if (!isSpeaking || isPaused) return;
    if (neuralAudioRef.current) {
      neuralAudioRef.current.pause();
      setIsPaused(true);
      return;
    }
    if (!isSpeechSupported) return;
    try {
      window.speechSynthesis.pause();
      setIsPaused(true);
    } catch {
      // Ignore unsupported pause
    }
  }, [isPaused, isSpeaking, isSpeechSupported]);

  const resume = useCallback(() => {
    if (!isSpeaking || !isPaused) return;
    if (neuralAudioRef.current) {
      neuralAudioRef.current.play().catch(() => {});
      setIsPaused(false);
      return;
    }
    if (!isSpeechSupported) return;
    try {
      window.speechSynthesis.resume();
      setIsPaused(false);
    } catch {
      // Ignore unsupported resume
    }
  }, [isPaused, isSpeaking, isSpeechSupported]);

  const replay = useCallback(() => {
    if (currentSegments.length > 0) {
      speakSegments(currentSegments);
    }
  }, [currentSegments, speakSegments]);

  const testVoice = useCallback(() => {
    speakSegments(
      [
        {
          display:
            "Ohh! Ohhh! Ohh! Naan dhaan Rajalakshmi Engineering College-oda AADHI pesuren! Happy Christmas!",
          speech:
            "Ohh! Ohhh! Ohh! நான் தான் ராஜலட்சுமி இன்ஜினியரிங் காலேஜ் ஓட ஆதி பேசுறேன்! ஹாப்பி கிறிஸ்துமஸ்!",
          emotion: "welcome",
        },
      ],
      { triggerCompleteCallback: false }
    );
  }, [speakSegments]);

  useEffect(() => {
    const cache = audioCacheRef.current;
    return () => {
      stop();
      cache.forEach((url) => URL.revokeObjectURL(url));
      cache.clear();
    };
  }, [stop]);

  return {
    presetId,
    setPresetId,
    activePreset,
    selectedVoiceURI,
    setSelectedVoiceURI,
    rate,
    setRate,
    volume,
    setVolume,
    englishVoices,
    allVoicesCount: voices.length,
    isSpeechSupported,
    isSpeaking,
    isPaused,
    activeSegmentIndex,
    currentSegments,
    speechNoticeEn,
    ttsStatus,
    activeAudioMode,
    refreshTtsStatus,
    prewarmSegment,
    speakSegments,
    pause,
    resume,
    stop,
    replay,
    testVoice,
  };
}
