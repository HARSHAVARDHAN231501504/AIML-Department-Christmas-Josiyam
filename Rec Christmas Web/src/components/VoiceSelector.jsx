import React from "react";
import { AlertTriangle, CheckCircle2, Pause, Play, RefreshCw, RotateCcw, Square, Volume2 } from "lucide-react";
import { VOICE_PRESETS } from "../hooks/useTamilSpeech";

export default function VoiceSelector({ speech }) {
  const {
    presetId,
    setPresetId,
    selectedVoiceURI,
    setSelectedVoiceURI,
    rate,
    setRate,
    volume,
    setVolume,
    englishVoices,
    isSpeaking,
    isPaused,
    speechNoticeEn,
    ttsStatus,
    activeAudioMode,
    refreshTtsStatus,
    pause,
    resume,
    stop,
    replay,
    testVoice,
  } = speech;

  return (
    <div id="voice-settings" className="festive-glass flex flex-col gap-3.5 rounded-3xl p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 text-base font-bold text-amber-300 sm:text-lg">
          <Volume2 className="h-5 w-5 text-amber-300" />
          <span>Santa Claus Voice Settings</span>
        </h2>

        <div className="flex items-center gap-2">
          <span
            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${
              ttsStatus.configured
                ? "border-emerald-400/50 bg-emerald-950/75 text-emerald-200"
                : "border-amber-400/50 bg-amber-950/75 text-amber-200"
            }`}
          >
            {ttsStatus.configured ? (
              <>
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>
                  {ttsStatus.verifiedVoiceName
                    ? `ElevenLabs Voice: ${ttsStatus.verifiedVoiceName}`
                    : `Neural TTS: ${ttsStatus.activeProvider?.toUpperCase()}`}
                </span>
              </>
            ) : (
              <>
                <AlertTriangle className="h-3.5 w-3.5" />
                <span>Browser Santa Voice</span>
              </>
            )}
          </span>

          <button
            type="button"
            onClick={refreshTtsStatus}
            title="Refresh Neural TTS status"
            className="rounded-full border border-white/15 bg-white/5 p-1.5 text-amber-200 transition hover:bg-white/15"
            aria-label="Refresh Neural TTS status"
          >
            <RefreshCw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {!ttsStatus.configured && (
        <div className="rounded-2xl border border-amber-400/40 bg-amber-950/50 p-3 text-xs leading-relaxed text-amber-100">
          <p className="font-bold text-amber-300">
            Browser Voice Active (Deep Pitch Fallback) — Exact Santa Voice Needs Neural TTS Key
          </p>
          <p className="mt-1 text-[11px] text-amber-100/90">
            Browser <code>speechSynthesis</code> only lowers the OS voice&apos;s pitch and cannot produce a true Santa character voice. For an <strong>exact jolly Santa Claus voice</strong>, add <code>ELEVENLABS_API_KEY</code> (pre-configured with ElevenLabs&apos; official <em>Santa Claus</em> voice ID) or <code>OPENAI_API_KEY</code> (<code>onyx</code>) in <code>.env</code> and restart <code>npm run server</code>.
          </p>
        </div>
      )}

      {/* Voice Character Presets */}
      <div className="grid grid-cols-1 gap-2">
        {VOICE_PRESETS.map((preset) => {
          const isSelected = preset.id === presetId;
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => setPresetId(preset.id)}
              className={`flex flex-col items-start rounded-2xl border px-3.5 py-2.5 text-left transition ${
                isSelected
                  ? "border-amber-300 bg-gradient-to-r from-red-800/80 to-amber-900/50 text-white shadow-[0_0_16px_rgba(251,191,36,0.25)]"
                  : "border-white/10 bg-black/25 text-amber-100/85 hover:border-amber-400/40 hover:bg-black/40"
              }`}
            >
              <span className="text-sm font-bold">{preset.label}</span>
              <span className="text-[11px] text-amber-100/75">{preset.description}</span>
            </button>
          );
        })}
      </div>

      {/* English Voices Selector */}
      <div>
        <label
          htmlFor="device-english-voice"
          className="mb-1 block text-xs font-semibold text-emerald-200"
        >
          English Santa Voices ({englishVoices.length} available) • Mode: {activeAudioMode}
        </label>
        <select
          id="device-english-voice"
          value={selectedVoiceURI}
          onChange={(e) => setSelectedVoiceURI(e.target.value)}
          className="w-full rounded-xl border border-amber-400/30 bg-[#062319] px-3 py-2 text-xs font-medium text-amber-50 outline-none focus:border-amber-300"
        >
          <option value="">Auto-select best male English Santa voice</option>
          {englishVoices.map((voice) => (
            <option key={voice.voiceURI} value={voice.voiceURI}>
              {voice.name} ({voice.lang})
            </option>
          ))}
        </select>
      </div>

      {speechNoticeEn && (
        <div className="rounded-xl border border-amber-400/35 bg-amber-950/50 px-3 py-2 text-xs text-amber-100">
          {speechNoticeEn}
        </div>
      )}

      {/* Speed & Volume Sliders */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label className="flex flex-col gap-1 text-xs font-semibold text-amber-100">
          <span>Speaking Speed ({rate.toFixed(2)}x)</span>
          <input
            type="range"
            min="0.85"
            max="1.45"
            step="0.05"
            value={rate}
            onChange={(e) => setRate(Number(e.target.value))}
            className="accent-amber-400"
          />
        </label>

        <label className="flex flex-col gap-1 text-xs font-semibold text-amber-100">
          <span>Volume ({Math.round(volume * 100)}%)</span>
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            className="accent-amber-400"
          />
        </label>
      </div>

      <button
        type="button"
        onClick={testVoice}
        className="w-full rounded-xl border border-amber-300/50 bg-amber-600/85 px-3 py-2 text-xs font-bold text-white transition hover:bg-amber-500"
      >
        Test Santa Claus Voice
      </button>

      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={replay}
          className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-xs font-semibold text-white transition hover:bg-white/20"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Replay</span>
        </button>

        {isPaused ? (
          <button
            type="button"
            onClick={resume}
            disabled={!isSpeaking}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-emerald-400/40 bg-emerald-700/80 px-3 py-2 text-xs font-semibold text-white transition hover:bg-emerald-600 disabled:opacity-40"
          >
            <Play className="h-3.5 w-3.5" />
            <span>Resume</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={pause}
            disabled={!isSpeaking}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-amber-400/40 bg-amber-700/80 px-3 py-2 text-xs font-semibold text-white transition hover:bg-amber-600 disabled:opacity-40"
          >
            <Pause className="h-3.5 w-3.5" />
            <span>Pause</span>
          </button>
        )}

        <button
          type="button"
          onClick={stop}
          disabled={!isSpeaking}
          className="col-span-2 inline-flex items-center justify-center gap-1.5 rounded-xl border border-red-400/40 bg-red-800/80 px-3 py-2 text-xs font-semibold text-white transition hover:bg-red-700 disabled:opacity-40"
        >
          <Square className="h-3.5 w-3.5" />
          <span>Stop</span>
        </button>
      </div>
    </div>
  );
}
