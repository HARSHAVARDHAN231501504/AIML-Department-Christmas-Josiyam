import React, { useEffect, useRef } from "react";

const HAND_CONNECTIONS = [
  [0, 1], [1, 2], [2, 3], [3, 4],
  [0, 5], [5, 6], [6, 7], [7, 8],
  [5, 9], [9, 10], [10, 11], [11, 12],
  [9, 13], [13, 14], [14, 15], [15, 16],
  [13, 17], [0, 17], [17, 18], [18, 19], [19, 20],
];

const FINGERTIP_INDICES = new Set([4, 8, 12, 16, 20]);

export default function HandDetection({
  landmarks = null,
  videoRef,
  facingMode = "user",
  isScanning = false,
  handState = "searching",
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const video = videoRef?.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = video?.clientWidth || 640;
    const height = video?.clientHeight || 480;
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }

    ctx.clearRect(0, 0, width, height);
    if (!landmarks || landmarks.length < 21) return;

    const toPixel = (pt) => ({
      x: (facingMode === "user" ? 1 - pt.x : pt.x) * width,
      y: pt.y * height,
    });

    const pts = landmarks.map(toPixel);

    // Subtle palm center glow & mystical ring
    const palmIndices = [0, 5, 9, 13, 17];
    const palmCenter = palmIndices.reduce(
      (acc, idx) => ({
        x: acc.x + pts[idx].x / palmIndices.length,
        y: acc.y + pts[idx].y / palmIndices.length,
      }),
      { x: 0, y: 0 }
    );

    const palmSpan = Math.hypot(pts[9].x - pts[0].x, pts[9].y - pts[0].y);
    const radial = ctx.createRadialGradient(
      palmCenter.x,
      palmCenter.y,
      4,
      palmCenter.x,
      palmCenter.y,
      Math.max(30, palmSpan * 0.65)
    );
    radial.addColorStop(0, isScanning ? "rgba(253, 224, 71, 0.42)" : "rgba(16, 185, 129, 0.28)");
    radial.addColorStop(0.6, "rgba(192, 132, 252, 0.14)");
    radial.addColorStop(1, "rgba(0, 0, 0, 0)");

    ctx.fillStyle = radial;
    ctx.beginPath();
    ctx.arc(palmCenter.x, palmCenter.y, Math.max(30, palmSpan * 0.65), 0, Math.PI * 2);
    ctx.fill();

    // Draw festive glowing skeleton lines
    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.shadowBlur = isScanning ? 14 : 8;
    ctx.shadowColor = isScanning ? "#fde047" : "#34d399";
    ctx.strokeStyle = isScanning ? "rgba(253, 224, 71, 0.92)" : "rgba(52, 211, 153, 0.85)";
    ctx.lineWidth = isScanning ? 3 : 2.2;

    HAND_CONNECTIONS.forEach(([startIdx, endIdx]) => {
      const a = pts[startIdx];
      const b = pts[endIdx];
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    });

    // Draw decorative palm-reading arcs across palm interior
    if (handState === "ready" || isScanning) {
      ctx.strokeStyle = "rgba(251, 191, 36, 0.72)";
      ctx.lineWidth = 1.8;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(pts[1].x, pts[1].y);
      ctx.quadraticCurveTo(palmCenter.x, palmCenter.y, pts[17].x, pts[17].y);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(pts[5].x, pts[5].y);
      ctx.quadraticCurveTo(palmCenter.x, pts[0].y * 0.35 + palmCenter.y * 0.65, pts[13].x, pts[13].y);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    ctx.restore();

    // Draw 21 landmark nodes
    pts.forEach((p, idx) => {
      const isTip = FINGERTIP_INDICES.has(idx);
      ctx.beginPath();
      ctx.arc(p.x, p.y, isTip ? 5.5 : 3.6, 0, Math.PI * 2);
      ctx.fillStyle = isTip ? "#fde047" : isScanning ? "#f59e0b" : "#34d399";
      ctx.fill();
      ctx.lineWidth = 1.4;
      ctx.strokeStyle = "#ffffff";
      ctx.stroke();
    });
  }, [facingMode, handState, isScanning, landmarks, videoRef]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 z-10 h-full w-full"
      aria-hidden="true"
    />
  );
}
