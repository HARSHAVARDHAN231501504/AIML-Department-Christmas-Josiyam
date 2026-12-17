import React, { forwardRef, useImperativeHandle, useRef, useState } from "react";
import { Camera, Download, RefreshCw, Share2, Sparkles } from "lucide-react";
import { MASCOT_IMAGE_SRC } from "./AdhiMascot";

function drawRoundedRectPath(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

const SelfieBooth = forwardRef(function SelfieBooth({ videoRef, isCameraActive, facingMode, onStartCamera }, ref) {
  const [countdown, setCountdown] = useState(0);
  const [capturedUrl, setCapturedUrl] = useState("");
  const [statusMsg, setStatusMsg] = useState("");
  const canvasRef = useRef(null);

  const drawSnapshotNow = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const width = 1080;
    const height = 810;
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");

    const video = videoRef?.current;
    if (isCameraActive && video && video.readyState >= 2) {
      ctx.save();
      if (facingMode === "user") {
        ctx.translate(width, 0);
        ctx.scale(-1, 1);
      }
      ctx.drawImage(video, 0, 0, width, height);
      ctx.restore();
    } else {
      const grad = ctx.createLinearGradient(0, 0, width, height);
      grad.addColorStop(0, "#042318");
      grad.addColorStop(0.5, "#0d3b2b");
      grad.addColorStop(1, "#3b0a14");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);
    }

    ctx.fillStyle = "rgba(255,255,255,0.65)";
    for (let i = 0; i < 45; i += 1) {
      const x = ((i * 197) % (width - 40)) + 20;
      const y = ((i * 131) % (height - 40)) + 20;
      const r = (i % 3) + 2;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.strokeStyle = "#fbbf24";
    ctx.lineWidth = 14;
    ctx.strokeRect(14, 14, width - 28, height - 28);
    ctx.strokeStyle = "#dc2626";
    ctx.lineWidth = 5;
    ctx.strokeRect(28, 28, width - 56, height - 56);

    const mascotImg = new Image();
    mascotImg.onload = () => {
      const size = isCameraActive ? 290 : 380;
      const mx = isCameraActive ? width - size - 44 : (width - size) / 2;
      const my = isCameraActive ? height - size - 96 : 150;

      ctx.save();
      ctx.fillStyle = "#000000";
      ctx.strokeStyle = "#fbbf24";
      ctx.lineWidth = 6;
      drawRoundedRectPath(ctx, mx, my, size, size, 28);
      ctx.fill();
      ctx.stroke();
      ctx.clip();
      ctx.drawImage(mascotImg, mx, my, size, size);
      ctx.restore();

      ctx.fillStyle = "rgba(6, 26, 19, 0.86)";
      ctx.fillRect(36, height - 86, width - 72, 54);
      ctx.fillStyle = "#fde047";
      ctx.font = "bold 24px 'Outfit', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(
        "🎄 Rajalakshmi Engineering College – AIML Christmas 2026 | Aadhi Santa 🎅",
        width / 2,
        height - 50
      );

      setCapturedUrl(canvas.toDataURL("image/png"));
      setStatusMsg("Your Christmas selfie is ready! You can save or share it below.");
    };
    mascotImg.src = MASCOT_IMAGE_SRC;
  };

  const triggerCountdownCapture = () => {
    if (countdown > 0) return;
    setStatusMsg("");
    let step = 3;
    setCountdown(step);

    const timer = setInterval(() => {
      step -= 1;
      if (step > 0) {
        setCountdown(step);
      } else {
        clearInterval(timer);
        setCountdown(0);
        drawSnapshotNow();
      }
    }, 850);
  };

  const retakePhoto = () => {
    setCapturedUrl("");
    setStatusMsg("");
  };

  useImperativeHandle(ref, () => ({
    triggerCapture: triggerCountdownCapture,
    retake: retakePhoto,
    hasCaptured: Boolean(capturedUrl),
  }));

  const handleDownload = () => {
    if (!capturedUrl) return;
    const link = document.createElement("a");
    link.href = capturedUrl;
    link.download = `rec-aiml-christmas-selfie-${Date.now()}.png`;
    link.click();
  };

  const handleShare = async () => {
    if (!capturedUrl) return;
    try {
      const res = await fetch(capturedUrl);
      const blob = await res.blob();
      const file = new File([blob], "rec-aiml-christmas-selfie.png", { type: "image/png" });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          title: "REC AIML Christmas Selfie",
          text: "Rajalakshmi Engineering College AIML Christmas Celebration with Aadhi Santa!",
          files: [file],
        });
        return;
      }
      setStatusMsg("Direct sharing is not supported in this browser; please download and share the image.");
    } catch {
      setStatusMsg("Share was cancelled or is unavailable on this device.");
    }
  };

  return (
    <section id="selfie-booth" className="festive-glass rounded-3xl p-5 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="flex items-center gap-2 text-lg font-extrabold text-amber-300 sm:text-xl">
            <Camera className="h-5 w-5 text-red-400" />
            <span>📸 Christmas Selfie Booth</span>
          </h2>
          <p className="text-xs text-amber-100/80 sm:text-sm">
            Snap a festive memory with Aadhi Santa! Nothing is saved or uploaded unless you click Save Photo.
          </p>
        </div>

        {!isCameraActive && !capturedUrl && (
          <button
            type="button"
            onClick={() => onStartCamera()}
            className="rounded-xl border border-emerald-300/45 bg-emerald-700/85 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-emerald-600"
          >
            Start Camera
          </button>
        )}
      </div>

      <div className="relative mx-auto aspect-[4/3] max-w-2xl overflow-hidden rounded-3xl border-[4px] border-amber-400 bg-gradient-to-br from-[#042318] via-[#0a3325] to-[#2e0911] shadow-[0_18px_45px_rgba(0,0,0,0.6)]">
        {capturedUrl ? (
          <img
            src={capturedUrl}
            alt="Your Christmas Selfie with Aadhi Santa"
            className="h-full w-full bg-black object-contain"
          />
        ) : (
          <>
            {isCameraActive ? (
              <video
                ref={(el) => {
                  if (el && videoRef?.current?.srcObject && el.srcObject !== videoRef.current.srcObject) {
                    el.srcObject = videoRef.current.srcObject;
                    el.play().catch(() => {});
                  }
                }}
                autoPlay
                playsInline
                muted
                className={`h-full w-full object-cover ${facingMode === "user" ? "-scale-x-100" : ""}`}
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                <Sparkles className="mb-2 h-8 w-8 text-amber-300" />
                <p className="text-sm font-semibold text-amber-100">
                  Take a studio Christmas portrait with Aadhi even without a webcam!
                </p>
              </div>
            )}

            <div
              className={`pointer-events-none absolute overflow-hidden rounded-2xl border-2 border-amber-400 bg-black shadow-2xl ${
                isCameraActive
                  ? "bottom-12 right-4 h-28 w-28 sm:h-40 sm:w-40"
                  : "left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 sm:h-52 sm:w-52"
              }`}
            >
              <img src={MASCOT_IMAGE_SRC} alt="Aadhi Mascot Overlay" className="adhi-exact-img" />
            </div>

            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-black/75 px-3 py-2 text-center text-xs font-bold text-amber-300">
              🎄 Rajalakshmi Engineering College – AIML Christmas 2026 🎅
            </div>
          </>
        )}

        {countdown > 0 && (
          <div className="absolute inset-0 z-30 flex items-center justify-center bg-black/55 backdrop-blur-sm">
            <span className="animate-ping text-7xl font-black text-amber-300 drop-shadow-[0_0_25px_rgba(251,191,36,0.9)]">
              {countdown}
            </span>
          </div>
        )}
      </div>

      {statusMsg && (
        <p className="mt-3 text-center text-xs font-semibold text-emerald-200 sm:text-sm">
          {statusMsg}
        </p>
      )}

      <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
        {!capturedUrl ? (
          <button
            type="button"
            onClick={triggerCountdownCapture}
            disabled={countdown > 0}
            className="inline-flex items-center gap-2 rounded-2xl border border-amber-300 bg-gradient-to-r from-red-700 to-amber-600 px-6 py-3 text-sm font-extrabold text-white shadow-lg transition hover:brightness-110 disabled:opacity-50"
          >
            <Camera className="h-4 w-4" />
            <span>{countdown > 0 ? `Get ready (${countdown})...` : "Capture Photo"}</span>
          </button>
        ) : (
          <>
            <button
              type="button"
              onClick={retakePhoto}
              className="inline-flex items-center gap-2 rounded-2xl border border-purple-300/45 bg-purple-800/80 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-purple-700"
            >
              <RefreshCw className="h-4 w-4" />
              <span>Retake Photo</span>
            </button>
            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex items-center gap-2 rounded-2xl border border-emerald-300/50 bg-emerald-700/90 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-emerald-600"
            >
              <Download className="h-4 w-4" />
              <span>Save Photo</span>
            </button>
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-2 rounded-2xl border border-amber-300/50 bg-amber-600/85 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-amber-500"
            >
              <Share2 className="h-4 w-4" />
              <span>Share</span>
            </button>
          </>
        )}
      </div>

      <canvas ref={canvasRef} className="hidden" />
    </section>
  );
});

export default SelfieBooth;
