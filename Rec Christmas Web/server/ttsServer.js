import crypto from "crypto";
import fs from "fs";
import path from "path";
import express from "express";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = Number(process.env.TTS_PORT || 3001);
const CACHE_DIR = path.resolve(process.cwd(), "server", ".tts-cache");

if (!fs.existsSync(CACHE_DIR)) {
  fs.mkdirSync(CACHE_DIR, { recursive: true });
}

app.use(express.json({ limit: "64kb" }));

const EMOTION_PROFILES = {
  welcome: {
    elevenLabs: { stability: 0.4, similarity_boost: 0.82, style: 0.6 },
    sarvam: { pitch: 0.08, pace: 1.04, loudness: 1.15 },
    azure: { pitch: "+4%", rate: "+12%" },
  },
  christmas: {
    elevenLabs: { stability: 0.48, similarity_boost: 0.82, style: 0.5 },
    sarvam: { pitch: -0.02, pace: 1.0, loudness: 1.08 },
    azure: { pitch: "-6%", rate: "+10%" },
  },
  motivation: {
    elevenLabs: { stability: 0.45, similarity_boost: 0.82, style: 0.54 },
    sarvam: { pitch: 0.04, pace: 1.03, loudness: 1.12 },
    azure: { pitch: "-4%", rate: "+12%" },
  },
  celebration: {
    elevenLabs: { stability: 0.38, similarity_boost: 0.8, style: 0.62 },
    sarvam: { pitch: 0.06, pace: 1.05, loudness: 1.14 },
    azure: { pitch: "-4%", rate: "+14%" },
  },
  humor: {
    elevenLabs: { stability: 0.36, similarity_boost: 0.8, style: 0.64 },
    sarvam: { pitch: 0.08, pace: 1.05, loudness: 1.12 },
    azure: { pitch: "-2%", rate: "+14%" },
  },
  festive: {
    elevenLabs: { stability: 0.42, similarity_boost: 0.82, style: 0.58 },
    sarvam: { pitch: 0.02, pace: 1.02, loudness: 1.14 },
    azure: { pitch: "-6%", rate: "+12%" },
  },
};

function detectActiveProvider() {
  const explicit = (process.env.TTS_PROVIDER || "").trim().toLowerCase();
  if (explicit === "elevenlabs" && process.env.ELEVENLABS_API_KEY) return "elevenlabs";
  if (explicit === "openai" && process.env.OPENAI_API_KEY) return "openai";
  if (explicit === "azure" && process.env.AZURE_SPEECH_KEY && process.env.AZURE_SPEECH_REGION) {
    return "azure";
  }
  if (explicit === "sarvam" && process.env.SARVAM_API_KEY) return "sarvam";

  if (process.env.ELEVENLABS_API_KEY) return "elevenlabs";
  if (process.env.OPENAI_API_KEY) return "openai";
  if (process.env.AZURE_SPEECH_KEY && process.env.AZURE_SPEECH_REGION) return "azure";
  if (process.env.SARVAM_API_KEY) return "sarvam";
  return null;
}

async function fetchWithRetry(url, options, retries = 1) {
  try {
    return await fetch(url, options);
  } catch (err) {
    if (retries > 0) {
      await new Promise((r) => setTimeout(r, 350));
      return fetchWithRetry(url, options, retries - 1);
    }
    throw err;
  }
}

async function synthesizeWithElevenLabs(text, emotionKey) {
  const apiKey = (process.env.ELEVENLABS_API_KEY || "").trim();
  const voiceId = (process.env.ELEVENLABS_VOICE_ID || "").trim();

  if (!apiKey || !voiceId) {
    const err = new Error("ElevenLabs credentials are missing in server .env.");
    err.statusCode = 503;
    err.code = "NO_TTS_API_KEY";
    throw err;
  }

  const profile = EMOTION_PROFILES[emotionKey] || EMOTION_PROFILES.christmas;
  const res = await fetchWithRetry(
    `https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voiceId)}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "xi-api-key": apiKey,
        Accept: "audio/mpeg",
      },
      body: JSON.stringify({
        text,
        model_id: "eleven_multilingual_v2",
        voice_settings: {
          stability: profile.elevenLabs.stability,
          similarity_boost: profile.elevenLabs.similarity_boost,
          style: profile.elevenLabs.style,
          use_speaker_boost: true,
        },
      }),
    },
    1
  );

  if (!res.ok) {
    let detail = "ElevenLabs request failed";
    try {
      const jsonErr = await res.json();
      detail = jsonErr?.detail?.message || jsonErr?.detail?.status || jsonErr?.message || detail;
    } catch {
      // Ignore parse failure
    }
    const err = new Error(
      res.status === 401
        ? "ElevenLabs API key was rejected (401 Unauthorized)."
        : res.status === 404
        ? "Configured ElevenLabs voice was not found (404)."
        : res.status === 429
        ? "ElevenLabs rate or quota limit reached (429)."
        : `ElevenLabs error (${res.status}): ${detail}`
    );
    err.statusCode = res.status;
    err.code = res.status === 401 ? "INVALID_CREDENTIALS" : "TTS_PROVIDER_ERROR";
    throw err;
  }

  const arr = await res.arrayBuffer();
  return {
    buffer: Buffer.from(arr),
    contentType: "audio/mpeg",
    ext: "mp3",
  };
}

app.get("/api/tts/status", (_req, res) => {
  const activeProvider = detectActiveProvider();
  res.json({
    configured: Boolean(activeProvider),
    activeProvider,
    supportedProviders: [
      { id: "elevenlabs", name: "ElevenLabs Custom Santa Voice", envVar: "ELEVENLABS_API_KEY" },
      { id: "openai", name: "OpenAI gpt-4o-mini-tts", envVar: "OPENAI_API_KEY" },
      { id: "azure", name: "Azure Neural Speech", envVar: "AZURE_SPEECH_KEY" },
      { id: "sarvam", name: "Sarvam AI Bulbul", envVar: "SARVAM_API_KEY" },
    ],
  });
});

app.get("/api/tts/verify", async (_req, res) => {
  const apiKey = (process.env.ELEVENLABS_API_KEY || "").trim();
  const voiceId = (process.env.ELEVENLABS_VOICE_ID || "").trim();

  if (!apiKey || !voiceId) {
    return res.status(503).json({
      ok: false,
      error: "NO_TTS_API_KEY",
      message: "ElevenLabs credentials are not configured in .env.",
    });
  }

  try {
    const response = await fetchWithRetry(
      `https://api.elevenlabs.io/v1/voices/${encodeURIComponent(voiceId)}`,
      {
        method: "GET",
        headers: {
          "xi-api-key": apiKey,
          Accept: "application/json",
        },
      },
      1
    );

    if (!response.ok) {
      let errJson = null;
      try {
        errJson = await response.json();
      } catch {
        // Ignore parse failure
      }
      if (response.status === 401 && errJson?.detail?.status === "missing_permissions") {
        return res.json({
          ok: true,
          provider: "elevenlabs",
          voiceName: "Santa (ElevenLabs TTS Ready)",
          category: "scoped-tts-key",
        });
      }
      return res.status(response.status).json({
        ok: false,
        error: response.status === 401 ? "INVALID_CREDENTIALS" : "VOICE_CHECK_FAILED",
        message: `ElevenLabs returned HTTP ${response.status} while verifying your voice.`,
      });
    }

    const voiceData = await response.json();
    return res.json({
      ok: true,
      provider: "elevenlabs",
      voiceName: voiceData?.name || "Custom Voice",
      category: voiceData?.category || "custom",
    });
  } catch (err) {
    return res.status(502).json({
      ok: false,
      error: "NETWORK_ERROR",
      message: err?.message || "Network failure connecting to ElevenLabs.",
    });
  }
});

app.post("/api/tts/speak", async (req, res) => {
  const activeProvider = detectActiveProvider();
  if (!activeProvider) {
    return res.status(503).json({
      error: "NO_TTS_API_KEY",
      message: "No Neural TTS credentials configured in backend .env.",
    });
  }

  const rawText = String(req.body?.text || "").trim();
  const displayText = String(req.body?.displayText || "").trim();
  const emotion = String(req.body?.emotion || "christmas").toLowerCase();

  if (!rawText || rawText.length > 900) {
    return res.status(400).json({ error: "INVALID_TEXT", message: "Text must be 1..900 characters." });
  }

  const inputText = rawText || displayText;
  const voiceScope = (process.env.ELEVENLABS_VOICE_ID || "").trim();

  const cacheKey = crypto
    .createHash("sha256")
    .update(`${activeProvider}|${voiceScope}|${emotion}|${inputText}`)
    .digest("hex");

  const mp3Path = path.join(CACHE_DIR, `${cacheKey}.mp3`);
  if (fs.existsSync(mp3Path)) {
    res.setHeader("Content-Type", "audio/mpeg");
    res.setHeader("X-TTS-Cache", "HIT");
    res.setHeader("X-TTS-Provider", activeProvider);
    return fs.createReadStream(mp3Path).pipe(res);
  }

  try {
    const result = await synthesizeWithElevenLabs(inputText, emotion);
    fs.writeFileSync(path.join(CACHE_DIR, `${cacheKey}.${result.ext}`), result.buffer);

    res.setHeader("Content-Type", result.contentType);
    res.setHeader("X-TTS-Cache", "MISS");
    res.setHeader("X-TTS-Provider", activeProvider);
    return res.send(result.buffer);
  } catch (err) {
    const status = err?.statusCode && err.statusCode >= 400 ? err.statusCode : 502;
    console.error("[ElevenLabs TTS Error]", err?.message || "Unknown error");
    return res.status(status).json({
      error: err?.code || "TTS_PROVIDER_ERROR",
      message: err?.message || "Failed to generate speech audio.",
    });
  }
});

app.listen(PORT, () => {
  const provider = detectActiveProvider();
  console.log(
    `[REC AIML TTS Server] Listening on http://localhost:${PORT} | Active Neural Provider: ${
      provider || "NONE"
    }`
  );
});
