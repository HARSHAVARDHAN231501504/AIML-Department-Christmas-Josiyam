import React, { useEffect, useState } from "react";
import { Clock } from "lucide-react";

function getKolkataParts(now = new Date()) {
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });

  const parts = {};
  formatter.formatToParts(now).forEach(({ type, value }) => {
    parts[type] = Number(value);
  });
  return parts;
}

function computeCountdown() {
  const ist = getKolkataParts(new Date());
  const currentIstUtcMs = Date.UTC(
    ist.year,
    ist.month - 1,
    ist.day,
    ist.hour,
    ist.minute,
    ist.second
  );
  const christmasIstUtcMs = Date.UTC(ist.year, 11, 25, 0, 0, 0);
  const diffMs = christmasIstUtcMs - currentIstUtcMs;

  if (ist.month === 12 && ist.day === 25) {
    return { status: "today", days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  if (diffMs <= 0) {
    return { status: "passed", days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { status: "counting", days, hours, minutes, seconds };
}

export default function ChristmasCountdown() {
  const [countdown, setCountdown] = useState(() => computeCountdown());

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(computeCountdown());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const units = [
    { label: "Days", value: countdown.days },
    { label: "Hours", value: countdown.hours },
    { label: "Minutes", value: countdown.minutes },
    { label: "Seconds", value: countdown.seconds },
  ];

  return (
    <div className="festive-glass rounded-3xl p-4 text-center sm:p-5">
      <div className="mb-3 flex items-center justify-center gap-2 text-sm font-bold text-amber-300 sm:text-base">
        <Clock className="h-4 w-4 text-red-400" />
        <span>Countdown to Christmas (IST)</span>
      </div>

      {countdown.status === "counting" ? (
        <div className="grid grid-cols-4 gap-2 sm:gap-3">
          {units.map((unit) => (
            <div
              key={unit.label}
              className="rounded-2xl border border-amber-400/35 bg-gradient-to-b from-red-950/75 to-black/55 px-2 py-3 shadow-inner"
            >
              <div className="text-xl font-black text-amber-300 sm:text-3xl">
                {String(unit.value).padStart(2, "0")}
              </div>
              <div className="mt-0.5 text-[11px] font-semibold text-amber-100/85 sm:text-xs">
                {unit.label}
              </div>
            </div>
          ))}
        </div>
      ) : countdown.status === "today" ? (
        <div className="rounded-2xl border border-amber-300 bg-gradient-to-r from-red-800/80 to-amber-700/75 px-4 py-4 text-base font-extrabold text-white">
          🎄 Today is Christmas Day! Merry Christmas from REC AIML! 🎅
        </div>
      ) : (
        <div className="rounded-2xl border border-emerald-300/40 bg-emerald-950/70 px-4 py-4 text-sm font-bold text-emerald-100 sm:text-base">
          🎉 Christmas celebrations shone bright! Wishing you a fantastic New Year ahead! ✨
        </div>
      )}
    </div>
  );
}
