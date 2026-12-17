import React from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

const MAGIC_SPARKLES = [
  { left: "22%", top: "24%", delay: 0 },
  { left: "74%", top: "28%", delay: 0.35 },
  { left: "34%", top: "64%", delay: 0.7 },
  { left: "66%", top: "68%", delay: 1.05 },
  { left: "50%", top: "42%", delay: 0.2 },
];

export default function PalmScanning({ isScanning, scanProgress = 0 }) {
  if (!isScanning) return null;

  return (
    <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-purple-900/20 via-transparent to-amber-500/20" />

      <div className="palm-scan-beam absolute left-4 right-4 h-1.5 rounded-full bg-gradient-to-r from-transparent via-amber-300 to-transparent shadow-[0_0_24px_rgba(253,224,71,0.95)]" />

      {MAGIC_SPARKLES.map((item, idx) => (
        <motion.span
          key={idx}
          initial={{ opacity: 0.2, scale: 0.7 }}
          animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.35, 0.8], y: [0, -10, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, delay: item.delay }}
          style={{ left: item.left, top: item.top }}
          className="absolute text-lg text-amber-300 drop-shadow-[0_0_10px_rgba(253,224,71,0.9)]"
        >
          ✦
        </motion.span>
      ))}

      <div className="absolute inset-x-3 bottom-3 rounded-2xl border border-amber-300/60 bg-black/75 p-2.5 backdrop-blur-md">
        <div className="mb-1.5 flex items-center justify-between text-xs font-bold text-amber-200">
          <span className="inline-flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 animate-spin text-amber-300" />
            <span>Magical Palm Scanning in Progress...</span>
          </span>
          <span>{Math.min(100, Math.round(scanProgress))}%</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-emerald-950">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-red-500 via-amber-400 to-emerald-400"
            animate={{ width: `${Math.min(100, Math.max(8, scanProgress))}%` }}
            transition={{ duration: 0.35 }}
          />
        </div>
      </div>
    </div>
  );
}
