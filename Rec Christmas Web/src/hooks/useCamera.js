import { useCallback, useEffect, useRef, useState } from "react";
import { FaceDetector, FilesetResolver } from "@mediapipe/tasks-vision";

const MEDIAPIPE_WASM_CDN =
  "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.21/wasm";
const MEDIAPIPE_FACE_MODEL_URL =
  "https://storage.googleapis.com/mediapipe-models/face_detector/blaze_face_short_range/float16/1/blaze_face_short_range.tflite";

function detectFacePresenceFromCanvas(video, canvas) {
  const w = 96;
  const h = 72;
  if (canvas.width !== w) canvas.width = w;
  if (canvas.height !== h) canvas.height = h;

  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return false;

  ctx.drawImage(video, 0, 0, w, h);
  const startX = Math.floor(w * 0.2);
  const endX = Math.floor(w * 0.8);
  const startY = Math.floor(h * 0.12);
  const endY = Math.floor(h * 0.82);

  const { data } = ctx.getImageData(startX, startY, endX - startX, endY - startY);
  const totalPixels = data.length / 4;
  let skinPixels = 0;
  let lumSum = 0;
  let lumSqSum = 0;

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];

    const y = 0.299 * r + 0.587 * g + 0.114 * b;
    const cb = 128 - 0.168736 * r - 0.331264 * g + 0.5 * b;
    const cr = 128 + 0.5 * r - 0.418688 * g - 0.081312 * b;

    lumSum += y;
    lumSqSum += y * y;

    if (y > 48 && cb >= 77 && cb <= 129 && cr >= 132 && cr <= 176) {
      skinPixels += 1;
    }
  }

  const meanLum = lumSum / totalPixels;
  const variance = lumSqSum / totalPixels - meanLum * meanLum;
  const skinRatio = skinPixels / totalPixels;

  return variance > 140 && skinRatio >= 0.055 && skinRatio <= 0.72;
}

export function useCamera() {
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const detectorIntervalRef = useRef(null);
  const scanCanvasRef = useRef(null);
  const mediaPipeDetectorRef = useRef(null);
  const lastVideoTimeRef = useRef(-1);
  const consecutiveHitsRef = useRef(0);
  const consecutiveMissesRef = useRef(0);

  const [isActive, setIsActive] = useState(false);
  const [isStarting, setIsStarting] = useState(false);
  const [facingMode, setFacingMode] = useState("user");
  const [errorMessage, setErrorMessage] = useState("");
  const [faceDetected, setFaceDetected] = useState(false);
  const [scanStatus, setScanStatus] = useState("idle"); // "idle" | "scanning" | "detected"
  const [detectorEngine, setDetectorEngine] = useState("initializing"); // "mediapipe" | "fallback" | "initializing"
  const [hasPermissionDenied, setHasPermissionDenied] = useState(false);

  const stopFaceWatch = useCallback(() => {
    if (detectorIntervalRef.current) {
      clearInterval(detectorIntervalRef.current);
      detectorIntervalRef.current = null;
    }
    consecutiveHitsRef.current = 0;
    consecutiveMissesRef.current = 0;
    lastVideoTimeRef.current = -1;
    setScanStatus("idle");
  }, []);

  const stopCamera = useCallback(() => {
    stopFaceWatch();
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setIsActive(false);
    setFaceDetected(false);
  }, [stopFaceWatch]);

  const initMediaPipeIfNeeded = useCallback(async () => {
    if (mediaPipeDetectorRef.current) return mediaPipeDetectorRef.current;

    try {
      const vision = await FilesetResolver.forVisionTasks(MEDIAPIPE_WASM_CDN);
      const detector = await FaceDetector.createFromOptions(vision, {
        baseOptions: {
          modelAssetPath: MEDIAPIPE_FACE_MODEL_URL,
          delegate: "GPU",
        },
        runningMode: "VIDEO",
        minDetectionConfidence: 0.55,
      });
      mediaPipeDetectorRef.current = detector;
      setDetectorEngine("mediapipe");
      return detector;
    } catch {
      try {
        const vision = await FilesetResolver.forVisionTasks(MEDIAPIPE_WASM_CDN);
        const detector = await FaceDetector.createFromOptions(vision, {
          baseOptions: {
            modelAssetPath: MEDIAPIPE_FACE_MODEL_URL,
            delegate: "CPU",
          },
          runningMode: "VIDEO",
          minDetectionConfidence: 0.55,
        });
        mediaPipeDetectorRef.current = detector;
        setDetectorEngine("mediapipe");
        return detector;
      } catch {
        setDetectorEngine("fallback");
        return null;
      }
    }
  }, []);

  const startFaceWatch = useCallback(async () => {
    stopFaceWatch();
    setScanStatus("scanning");

    if (!scanCanvasRef.current && typeof document !== "undefined") {
      scanCanvasRef.current = document.createElement("canvas");
    }

    const mpDetector = await initMediaPipeIfNeeded();

    const nativeFaceDetector =
      !mpDetector && typeof window !== "undefined" && "FaceDetector" in window
        ? (() => {
            try {
              return new window.FaceDetector({ fastMode: true, maxDetectedFaces: 1 });
            } catch {
              return null;
            }
          })()
        : null;

    detectorIntervalRef.current = setInterval(async () => {
      const video = videoRef.current;
      if (!video || video.readyState < 2 || video.videoWidth === 0) return;

      let detectedNow = false;

      if (mpDetector) {
        try {
          if (video.currentTime !== lastVideoTimeRef.current) {
            lastVideoTimeRef.current = video.currentTime;
            const result = mpDetector.detectForVideo(video, performance.now());
            detectedNow = Boolean(result?.detections && result.detections.length > 0);
          } else {
            return;
          }
        } catch {
          if (scanCanvasRef.current) {
            detectedNow = detectFacePresenceFromCanvas(video, scanCanvasRef.current);
          }
        }
      } else if (nativeFaceDetector) {
        try {
          const faces = await nativeFaceDetector.detect(video);
          detectedNow = faces.length > 0;
        } catch {
          detectedNow = scanCanvasRef.current
            ? detectFacePresenceFromCanvas(video, scanCanvasRef.current)
            : false;
        }
      } else if (scanCanvasRef.current) {
        detectedNow = detectFacePresenceFromCanvas(video, scanCanvasRef.current);
      }

      if (detectedNow) {
        consecutiveHitsRef.current += 1;
        consecutiveMissesRef.current = 0;
        if (consecutiveHitsRef.current >= 2) {
          setFaceDetected(true);
          setScanStatus("detected");
        }
      } else {
        consecutiveHitsRef.current = 0;
        consecutiveMissesRef.current += 1;
        if (consecutiveMissesRef.current >= 10) {
          // Person stepped away from camera for ~3.5s -> ready to detect next person
          setFaceDetected(false);
          setScanStatus("scanning");
        }
      }
    }, 350);
  }, [initMediaPipeIfNeeded, stopFaceWatch]);

  const startCamera = useCallback(
    async (requestedFacing) => {
      const targetFacing =
        typeof requestedFacing === "string" && (requestedFacing === "user" || requestedFacing === "environment")
          ? requestedFacing
          : facingMode;
      if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
        setErrorMessage(
          "Camera is not supported in this browser. Click 'Start Greeting Manually' below to start Aadhi Santa!"
        );
        return false;
      }

      setIsStarting(true);
      setErrorMessage("");
      setHasPermissionDenied(false);
      setFaceDetected(false);

      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
      }

      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: targetFacing,
            width: { ideal: 1280 },
            height: { ideal: 720 },
          },
          audio: false,
        });

        streamRef.current = stream;
        setFacingMode(targetFacing);
        setIsActive(true);

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play().catch(() => {});
        }

        startFaceWatch();
        setIsStarting(false);
        return true;
      } catch (err) {
        setIsStarting(false);
        setIsActive(false);
        const name = err?.name || "";
        if (name === "NotAllowedError" || name === "PermissionDeniedError") {
          setHasPermissionDenied(true);
          setErrorMessage(
            "Camera permission was denied. No worries—click 'Start Greeting Manually' below to hear Aadhi Santa's Christmas greetings!"
          );
        } else if (name === "NotFoundError" || name === "DevicesNotFoundError") {
          setErrorMessage(
            "No camera device was detected on this device. Click 'Start Greeting Manually' below to start Aadhi Santa!"
          );
        } else if (name === "NotReadableError" || name === "TrackStartError") {
          setErrorMessage(
            "Your camera is currently in use by another app. Close it and retry, or click 'Start Greeting Manually' below."
          );
        } else {
          setErrorMessage(
            "Unable to start the camera right now. Click 'Start Greeting Manually' below to hear Aadhi Santa!"
          );
        }
        return false;
      }
    },
    [facingMode, startFaceWatch]
  );

  const toggleFacingMode = useCallback(async () => {
    const nextMode = facingMode === "user" ? "environment" : "user";
    return startCamera(nextMode);
  }, [facingMode, startCamera]);

  // If camera permission was previously granted, start automatically; otherwise wait for user click
  useEffect(() => {
    let mounted = true;
    if (typeof navigator !== "undefined" && navigator.permissions?.query) {
      navigator.permissions
        .query({ name: "camera" })
        .then((status) => {
          if (mounted && status.state === "granted") {
            startCamera();
          }
        })
        .catch(() => {});
    }
    return () => {
      mounted = false;
    };
  }, [startCamera]);

  useEffect(() => {
    if (isActive && videoRef.current && streamRef.current && !videoRef.current.srcObject) {
      videoRef.current.srcObject = streamRef.current;
      videoRef.current.play().catch(() => {});
    }
  }, [isActive]);

  useEffect(() => {
    return () => {
      stopCamera();
      if (mediaPipeDetectorRef.current?.close) {
        try {
          mediaPipeDetectorRef.current.close();
        } catch {
          // Ignore close errors
        }
      }
    };
  }, [stopCamera]);

  return {
    videoRef,
    isActive,
    isStarting,
    facingMode,
    errorMessage,
    faceDetected,
    scanStatus,
    detectorEngine,
    hasPermissionDenied,
    startCamera,
    stopCamera,
    toggleFacingMode,
    markFaceDetectedManually: () => {
      setFaceDetected(true);
      setScanStatus("detected");
    },
    clearError: () => setErrorMessage(""),
  };
}
