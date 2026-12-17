import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Heart, Lock, Send, ShieldAlert, Trash2 } from "lucide-react";

const STORAGE_KEY = "rec_aiml_wish_wall_en_v1";

const INITIAL_APPROVED_WISHES = [
  {
    id: "seed-1",
    name: "Aadhi – AIML Mascot",
    wish: "Wishing every faculty member, staff, and student of Rajalakshmi Engineering College AIML Department a joyful and fulfilling Christmas!",
    approved: true,
    createdAt: "12/15/2026",
  },
  {
    id: "seed-2",
    name: "AIML Department Team",
    wish: "Wishing all our colleagues, mentors, and friends wonderful health, inspiring collaborations, and bright holiday cheer!",
    approved: true,
    createdAt: "12/15/2026",
  },
  {
    id: "seed-3",
    name: "REC Faculty & Friends",
    wish: "Merry Christmas and Happy New Year to all professors, colleagues, students, and families!",
    approved: true,
    createdAt: "12/15/2026",
  },
];

function sanitizeText(value) {
  return String(value || "")
    .replace(/<[^>]*>?/gm, "")
    .replace(/[<>]/g, "")
    .trim();
}

export default function WishWall() {
  const [wishes, setWishes] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return INITIAL_APPROVED_WISHES;
  });

  const [nameInput, setNameInput] = useState("");
  const [wishInput, setWishInput] = useState("");
  const [consentChecked, setConsentChecked] = useState(false);
  const [feedbackEn, setFeedbackEn] = useState("");
  const [showAdminPanel, setShowAdminPanel] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(wishes));
    } catch {
      // Ignore storage errors
    }
  }, [wishes]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanWish = sanitizeText(wishInput);
    const cleanName = sanitizeText(nameInput);

    if (cleanWish.length < 4) {
      setFeedbackEn("Please enter a Christmas wish of at least 4 characters.");
      return;
    }

    const displayName = cleanName && consentChecked ? cleanName : "Anonymous REC Member";

    const newEntry = {
      id: `wish-${Date.now()}`,
      name: displayName,
      wish: cleanWish.slice(0, 240),
      approved: false,
      createdAt: new Date().toLocaleDateString("en-IN"),
    };

    setWishes((prev) => [newEntry, ...prev]);
    setNameInput("");
    setWishInput("");
    setConsentChecked(false);
    setFeedbackEn(
      "Thank you! Your wish has been submitted and will appear on the public wall after admin approval."
    );
  };

  const toggleApprove = (id) => {
    setWishes((prev) =>
      prev.map((item) => (item.id === id ? { ...item, approved: !item.approved } : item))
    );
  };

  const removeWish = (id) => {
    setWishes((prev) => prev.filter((item) => item.id !== id));
  };

  const approvedWishes = wishes.filter((w) => w.approved);
  const pendingWishes = wishes.filter((w) => !w.approved);

  return (
    <section id="wish-wall" className="festive-glass rounded-3xl p-5 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="flex items-center gap-2 text-lg font-extrabold text-amber-300 sm:text-xl">
            <Heart className="h-5 w-5 text-red-400" />
            <span>🎄 Digital Christmas Wish Wall</span>
          </h2>
          <p className="text-xs text-amber-100/80 sm:text-sm">
            Local demo mode • Share your holiday wishes with the REC AIML community
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowAdminPanel((s) => !s)}
          className="inline-flex items-center gap-1.5 rounded-full border border-purple-300/40 bg-purple-900/50 px-3.5 py-1.5 text-xs font-bold text-purple-100 transition hover:bg-purple-800/70"
        >
          <Lock className="h-3.5 w-3.5" />
          <span>
            {showAdminPanel
              ? "Close Admin Panel"
              : `Admin Approval (${pendingWishes.length})`}
          </span>
        </button>
      </div>

      <form onSubmit={handleSubmit} className="mb-6 space-y-3 rounded-2xl border border-amber-400/25 bg-black/30 p-4">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor="wish-name" className="mb-1 block text-xs font-semibold text-amber-200">
              Your Name (Optional)
            </label>
            <input
              id="wish-name"
              type="text"
              maxLength={40}
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              placeholder="Enter your name..."
              className="w-full rounded-xl border border-white/15 bg-[#062319] px-3 py-2 text-sm text-white placeholder:text-amber-100/40 outline-none focus:border-amber-300"
            />
          </div>

          <label className="flex items-center gap-2 self-end rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-amber-100/90">
            <input
              type="checkbox"
              checked={consentChecked}
              onChange={(e) => setConsentChecked(e.target.checked)}
              className="accent-amber-400"
            />
            <span>I consent to display my name on the public wish wall</span>
          </label>
        </div>

        <div>
          <label htmlFor="wish-text" className="mb-1 block text-xs font-semibold text-amber-200">
            Your Christmas Wish *
          </label>
          <textarea
            id="wish-text"
            rows={2}
            maxLength={240}
            value={wishInput}
            onChange={(e) => setWishInput(e.target.value)}
            placeholder="Write a warm Christmas message for your friends and college..."
            className="w-full rounded-xl border border-white/15 bg-[#062319] px-3 py-2 text-sm text-white placeholder:text-amber-100/40 outline-none focus:border-amber-300"
          />
        </div>

        {feedbackEn && (
          <p className="rounded-xl border border-emerald-400/35 bg-emerald-950/60 px-3 py-2 text-xs text-emerald-100">
            {feedbackEn}
          </p>
        )}

        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-xl border border-amber-300 bg-gradient-to-r from-red-700 to-amber-600 px-5 py-2.5 text-xs font-extrabold text-white transition hover:brightness-110 sm:text-sm"
        >
          <Send className="h-4 w-4" />
          <span>Submit Wish</span>
        </button>
      </form>

      {showAdminPanel && (
        <div className="mb-6 rounded-2xl border border-purple-400/40 bg-purple-950/40 p-4">
          <h3 className="mb-2 flex items-center gap-2 text-sm font-bold text-purple-200">
            <ShieldAlert className="h-4 w-4" />
            <span>Public Display Moderation (Local Demo)</span>
          </h3>
          {wishes.length === 0 ? (
            <p className="text-xs text-purple-100/70">No wishes submitted yet.</p>
          ) : (
            <div className="space-y-2">
              {wishes.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-black/35 px-3 py-2 text-xs"
                >
                  <div className="max-w-xl">
                    <span className="font-bold text-amber-200">{item.name}: </span>
                    <span className="text-amber-50/90">{item.wish}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => toggleApprove(item.id)}
                      className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 font-bold ${
                        item.approved
                          ? "bg-emerald-700 text-white"
                          : "bg-amber-600 text-white"
                      }`}
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>{item.approved ? "Approved" : "Approve"}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => removeWish(item.id)}
                      className="rounded-lg bg-red-800/80 p-1.5 text-white hover:bg-red-700"
                      aria-label="Delete wish"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {approvedWishes.map((item, idx) => (
          <motion.article
            key={item.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: Math.min(idx * 0.05, 0.3) }}
            className="flex flex-col justify-between rounded-2xl border border-amber-400/30 bg-gradient-to-br from-red-950/55 to-emerald-950/55 p-4 shadow-lg"
          >
            <p className="text-sm leading-relaxed text-amber-50">&ldquo;{item.wish}&rdquo;</p>
            <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2 text-[11px] text-amber-200/80">
              <span className="font-bold">{item.name}</span>
              <span>🎄 {item.createdAt}</span>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
