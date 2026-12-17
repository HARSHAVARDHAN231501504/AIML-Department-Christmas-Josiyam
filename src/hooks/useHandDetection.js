import { useCallback, useEffect, useRef, useState } from "react";
import { FilesetResolver, HandLandmarker } from "@mediapipe/tasks-vision";

const LOCAL_WASM_PATH = "/mediapipe/wasm";
const CDN_WASM_PATH = "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.21/wasm";
const HAND_MODEL_CDN_URL =
  "https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task";
const HAND_MODEL_LOCAL_URL = "/mediapipe/hand_landmarker.task";

export const HAND_INSTRUCTIONS = {
  SHOW_HAND: "Show your open palm in front of the camera!",
  HOLD_STRAIGHT: "Hold your palm straight and steady!",
  CLEAR_VISIBLE: "Awesome! Your palm is clearly visible!",
  SCANNING_START: "Now I am going to read your palm!",
};

function dist2D(a, b) {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  return Math.hypot(dx, dy);
}

function evaluatePalmQuality(landmarks) {
  if (!landmarks || landmarks.length < 21) {
    return { visible: false, wellPositioned: false };
  }

  let minX = 1;
  let maxX = 0;
  let minY = 1;
  let maxY = 0;
  for (const pt of landmarks) {
    if (pt.x < minX) minX = pt.x;
    if (pt.x > maxX) maxX = pt.x;
    if (pt.y < minY) minY = pt.y;
    if (pt.y > maxY) maxY = pt.y;
  }

  const width = maxX - minX;
  const height = maxY - minY;
  const centerX = (minX + maxX) / 2;
  const centerY = (minY + maxY) / 2;

  const isReasonablySized = width >= 0.1 && height >= 0.14 && width <= 0.96 && height <= 0.98;
  const isCentered = centerX >= 0.08 && centerX <= 0.92 && centerY >= 0.08 && centerY <= 0.92;

  const wrist = landmarks[0];
  const fingerPairs = [
    [8, 6],
    [12, 10],
    [16, 14],
    [20, 18],
  ];
  let openFingers = 0;
  for (const [tipIdx, pipIdx] of fingerPairs) {
    if (dist2D(wrist, landmarks[tipIdx]) > dist2D(wrist, landmarks[pipIdx]) * 1.04) {
      openFingers += 1;
    }
  }

  const wellPositioned = isReasonablySized && isCentered && openFingers >= 2;
  return { visible: true, wellPositioned, center: { x: centerX, y: centerY } };
}

export function useHandDetection() {
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const handLandmarkerRef = useRef(null);
  const rafRef = useRef(null);
  const lastVideoTimeRef = useRef(-1);
  const stableFramesRef = useRef(0);
  const prevCenterRef = useRef(null);
  const detectionActiveRef = useRef(false);

  const [isActive, setIsActive] = useState(false);
  const [isStarting, setIsStarting] = useState(false);
  const [isModelLoading, setIsModelLoading] = useState(false);
  const [facingMode, setFacingMode] = useState("user");
  const [errorMessage, setErrorMessage] = useState("");
  const [hasPermissionDenied, setHasPermissionDenied] = useState(false);

  const [landmarks, setLandmarks] = useState(null);
  const [handedness, setHandedness] = useState("");
  const [handState, setHandState] = useState("idle"); // idle | searching | adjust | ready
  const [instructionText, setInstructionText] = useState(HAND_INSTRUCTIONS.SHOW_HAND);
  const [stabilityProgress, setStabilityProgress] = useState(0);
  const [engineReady, setEngineReady] = useState(false);

  const stopDetectionLoop = useCallback(() => {
    detectionActiveRef.current = false;
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    stableFramesRef.current = 0;
    prevCenterRef.current = null;
    lastVideoTimeRef.current = -1;
  }, []);

  const stopCamera = useCallback(() => {
    stopDetectionLoop();
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setIsActive(false);
    setLandmarks(null);
    setHandedness("");
    setStabilityProgress(0);
    setHandState("idle");
  }, [stopDetectionLoop]);

  const initHandLandmarker = useCallback(async () => {
    if (handLandmarkerRef.current) {
      setEngineReady(true);
      return handLandmarkerRef.current;
    }

    setIsModelLoading(true);
    try {
      let vision;
      try {
        vision = await FilesetResolver.forVisionTasks(LOCAL_WASM_PATH);
      } catch {
        vision = await FilesetResolver.forVisionTasks(CDN_WASM_PATH);
      }

      const modelSources = [HAND_MODEL_LOCAL_URL, HAND_MODEL_CDN_URL];
      const delegates = ["GPU", "CPU"];

      for (const modelAssetPath of modelSources) {
        for (const delegate of delegates) {
          try {
            const landmarker = await HandLandmarker.createFromOptions(vision, {
              baseOptions: { modelAssetPath, delegate },
              runningMode: "VIDEO",
              numHands: 1,
              minHandDetectionConfidence: 0.5,
              minHandPresenceConfidence: 0.5,
              minTrackingConfidence: 0.5,
            });
            handLandmarkerRef.current = landmarker;
            setEngineReady(true);
            setIsModelLoading(false);
            return landmarker;
          } catch {
            // Try next model source or delegate
          }
        }
      }

      throw new Error("Hand Landmarker model failed to initialize.");
    } catch {
      setIsModelLoading(false);
      setEngineReady(false);
      setErrorMessage(
        "Could not load the hand detection model. Please check your browser settings or use 'Start Reading Without Camera' below."
      );
      return null;
    }
  }, []);

  const startDetectionLoop = useCallback(async () => {
    stopDetectionLoop();
    const landmarker = await initHandLandmarker();
    if (!landmarker) return;

    detectionActiveRef.current = true;
    setHandState("searching");
    setInstructionText(HAND_INSTRUCTIONS.SHOW_HAND);

    const detectFrame = () => {
      if (!detectionActiveRef.current) return;
      const video = videoRef.current;

      if (video && video.readyState >= 2 && video.videoWidth > 0) {
        if (video.currentTime !== lastVideoTimeRef.current) {
          lastVideoTimeRef.current = video.currentTime;
          try {
            const result = landmarker.detectForVideo(video, performance.now());
            const detected = result?.landmarks?.[0] || null;
            const label = result?.handednesses?.[0]?.[0]?.categoryName || "";

            if (detected) {
              setLandmarks(detected);
              setHandedness(label);

              const quality = evaluatePalmQuality(detected);
              if (!quality.wellPositioned) {
                stableFramesRef.current = Math.max(0, stableFramesRef.current - 1);
                setStabilityProgress(Math.round((stableFramesRef.current / 15) * 100));
                setHandState("adjust");
                setInstructionText(HAND_INSTRUCTIONS.HOLD_STRAIGHT);
                prevCenterRef.current = quality.center || null;
              } else {
                const prev = prevCenterRef.current;
                const moveDist = prev
                  ? Math.hypot(quality.center.x - prev.x, quality.center.y - prev.y)
                  : 0;
                prevCenterRef.current = quality.center;

                if (moveDist < 0.07) {
                  stableFramesRef.current = Math.min(15, stableFramesRef.current + 1);
                } else {
                  stableFramesRef.current = Math.max(0, stableFramesRef.current - 1);
                }

                const pct = Math.min(100, Math.round((stableFramesRef.current / 15) * 100));
                setStabilityProgress(pct);

                if (pct >= 100) {
                  setHandState("ready");
                  setInstructionText(HAND_INSTRUCTIONS.SCANNING_START);
                } else {
                  setHandState("ready");
                  setInstructionText(HAND_INSTRUCTIONS.CLEAR_VISIBLE);
                }
              }
            } else {
              setLandmarks(null);
              setHandedness("");
              stableFramesRef.current = 0;
              prevCenterRef.current = null;
              setStabilityProgress(0);
              setHandState("searching");
              setInstructionText(HAND_INSTRUCTIONS.SHOW_HAND);
            }
          } catch {
            // Skip transient frame errors
          }
        }
      }

      if (detectionActiveRef.current) {
        rafRef.current = requestAnimationFrame(detectFrame);
      }
    };

    rafRef.current = requestAnimationFrame(detectFrame);
  }, [initHandLandmarker, stopDetectionLoop]);

  const startCamera = useCallback(
    async (requestedFacing) => {
      const targetFacing =
        requestedFacing === "user" || requestedFacing === "environment"
          ? requestedFacing
          : facingMode;

      if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
        setErrorMessage(
          "Camera is not supported in this browser. Click 'Start Reading Without Camera' below to hear Aadhi!"
        );
        return false;
      }

      setIsStarting(true);
      setErrorMessage("");
      setHasPermissionDenied(false);
      setStabilityProgress(0);
      stableFramesRef.current = 0;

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

        await startDetectionLoop();
        setIsStarting(false);
        return true;
      } catch (err) {
        setIsStarting(false);
        setIsActive(false);
        const name = err?.name || "";
        if (name === "NotAllowedError" || name === "PermissionDeniedError") {
          setHasPermissionDenied(true);
          setErrorMessage(
            "Camera permission was denied. Allow camera access in your browser and click 'Retry Camera', or click 'Start Reading Without Camera' below!"
          );
        } else if (name === "NotFoundError" || name === "DevicesNotFoundError") {
          setErrorMessage(
            "No camera device was found. Click 'Start Reading Without Camera' below to hear Aadhi!"
          );
        } else if (name === "NotReadableError" || name === "TrackStartError") {
          setErrorMessage(
            "Your camera is currently in use by another app. Close it and retry, or click 'Start Reading Without Camera' below."
          );
        } else {
          setErrorMessage(
            "Unable to start the camera right now. You can retry or click 'Start Reading Without Camera' below."
          );
        }
        return false;
      }
    },
    [facingMode, startDetectionLoop]
  );

  const toggleFacingMode = useCallback(async () => {
    const nextMode = facingMode === "user" ? "environment" : "user";
    return startCamera(nextMode);
  }, [facingMode, startCamera]);

  const resetStability = useCallback(() => {
    stableFramesRef.current = 0;
    prevCenterRef.current = null;
    setStabilityProgress(0);
  }, []);

  useEffect(() => {
    if (isActive && videoRef.current && streamRef.current && !videoRef.current.srcObject) {
      videoRef.current.srcObject = streamRef.current;
      videoRef.current.play().catch(() => {});
    }
  }, [isActive]);

  useEffect(() => {
    return () => {
      stopCamera();
      if (handLandmarkerRef.current?.close) {
        try {
          handLandmarkerRef.current.close();
        } catch {
          // Ignore close error
        }
        handLandmarkerRef.current = null;
      }
    };
  }, [stopCamera]);

  return {
    videoRef,
    isActive,
    isStarting,
    isModelLoading,
    engineReady,
    facingMode,
    errorMessage,
    hasPermissionDenied,
    landmarks,
    handedness,
    handState,
    instructionText,
    stabilityProgress,
    startCamera,
    stopCamera,
    toggleFacingMode,
    resetStability,
  };
}
