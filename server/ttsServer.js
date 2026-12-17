import crypto from "crypto";
import fs from "fs";
import path from "path";
import express from "express";
import dotenv from "dotenv";
import {
  getElevenLabsConfig,
  synthesizeWithElevenLabs,
  verifyElevenLabsVoice,
} from "./elevenLabsService.js";

dotenv.config();

const app = express();
const PORT = Number(process.env.TTS_PORT || 3001);
const CACHE_DIR = path.resolve(process.cwd(), "server", ".tts-cache");

if (!fs.existsSync(CACHE_DIR)) {
  fs.mkdirSync(CACHE_DIR, { recursive: true });
}

app.use(express.json({ limit: "64kb" }));

app.get("/api/tts/status", (_req, res) => {
  const { configured } = getElevenLabsConfig();
  res.json({
    configured,
    activeProvider: configured ? "elevenlabs" : null,
    supportedProviders: [
      { id: "elevenlabs", name: "ElevenLabs Custom Santa Voice", envVar: "ELEVENLABS_API_KEY" },
    ],
  });
});

app.get("/api/tts/verify", async (_req, res) => {
  const result = await verifyElevenLabsVoice();
  return res.status(result.status).json(result.body);
});

app.post("/api/tts/speak", async (req, res) => {
  const { configured, voiceId } = getElevenLabsConfig();
  if (!configured) {
    return res.status(503).json({
      error: "NO_TTS_API_KEY",
      message: "ElevenLabs credentials are not configured in backend .env.",
    });
  }

  const rawText = String(req.body?.text || "").trim();
  const displayText = String(req.body?.displayText || "").trim();
  const emotion = String(req.body?.emotion || "josiyam").toLowerCase();

  const inputText = rawText || displayText;
  if (!inputText || inputText.length > 900) {
    return res.status(400).json({ error: "INVALID_TEXT", message: "Text must be 1..900 characters." });
  }

  const cacheKey = crypto
    .createHash("sha256")
    .update(`elevenlabs|${voiceId}|${emotion}|${inputText}`)
    .digest("hex");

  const mp3Path = path.join(CACHE_DIR, `${cacheKey}.mp3`);
  if (fs.existsSync(mp3Path)) {
    res.setHeader("Content-Type", "audio/mpeg");
    res.setHeader("X-TTS-Cache", "HIT");
    res.setHeader("X-TTS-Provider", "elevenlabs");
    return fs.createReadStream(mp3Path).pipe(res);
  }

  try {
    const result = await synthesizeWithElevenLabs(inputText, emotion);
    fs.writeFileSync(mp3Path, result.buffer);

    res.setHeader("Content-Type", result.contentType);
    res.setHeader("X-TTS-Cache", "MISS");
    res.setHeader("X-TTS-Provider", "elevenlabs");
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
  const { configured } = getElevenLabsConfig();
  console.log(
    `[AADHI JOSIYAM TTS Server] Listening on http://localhost:${PORT} | ElevenLabs Configured: ${configured}`
  );
});
