export const EMOTION_PROFILES = {
  welcome: { stability: 0.4, similarity_boost: 0.82, style: 0.6 },
  christmas: { stability: 0.48, similarity_boost: 0.82, style: 0.5 },
  motivation: { stability: 0.45, similarity_boost: 0.82, style: 0.54 },
  celebration: { stability: 0.38, similarity_boost: 0.8, style: 0.62 },
  humor: { stability: 0.36, similarity_boost: 0.8, style: 0.64 },
  festive: { stability: 0.42, similarity_boost: 0.82, style: 0.58 },
  scanning: { stability: 0.44, similarity_boost: 0.82, style: 0.56 },
  josiyam: { stability: 0.42, similarity_boost: 0.82, style: 0.58 },
};

export function getElevenLabsConfig() {
  const apiKey = (process.env.ELEVENLABS_API_KEY || "").trim();
  const voiceId = (process.env.ELEVENLABS_VOICE_ID || "").trim();
  return {
    apiKey,
    voiceId,
    configured: Boolean(apiKey && voiceId),
  };
}

export async function fetchWithRetry(url, options, retries = 1) {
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

export async function verifyElevenLabsVoice() {
  const { apiKey, voiceId, configured } = getElevenLabsConfig();

  if (!configured) {
    return {
      status: 503,
      body: {
        ok: false,
        error: "NO_TTS_API_KEY",
        message: "ElevenLabs credentials are not configured in environment variables.",
      },
    };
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
        return {
          status: 200,
          body: {
            ok: true,
            provider: "elevenlabs",
            voiceName: "Santa (ElevenLabs TTS Ready)",
            category: "scoped-tts-key",
          },
        };
      }
      return {
        status: response.status,
        body: {
          ok: false,
          error: response.status === 401 ? "INVALID_CREDENTIALS" : "VOICE_CHECK_FAILED",
          message: `ElevenLabs returned HTTP ${response.status} while verifying your voice.`,
        },
      };
    }

    const voiceData = await response.json();
    return {
      status: 200,
      body: {
        ok: true,
        provider: "elevenlabs",
        voiceName: voiceData?.name || "Custom Santa Voice",
        category: voiceData?.category || "custom",
      },
    };
  } catch (err) {
    return {
      status: 502,
      body: {
        ok: false,
        error: "NETWORK_ERROR",
        message: err?.message || "Network failure connecting to ElevenLabs.",
      },
    };
  }
}

export async function synthesizeWithElevenLabs(text, emotionKey = "josiyam") {
  const { apiKey, voiceId, configured } = getElevenLabsConfig();

  if (!configured) {
    const err = new Error("ElevenLabs credentials are missing in server environment variables.");
    err.statusCode = 503;
    err.code = "NO_TTS_API_KEY";
    throw err;
  }

  const profile = EMOTION_PROFILES[emotionKey] || EMOTION_PROFILES.josiyam;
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
          stability: profile.stability,
          similarity_boost: profile.similarity_boost,
          style: profile.style,
          use_speaker_boost: true,
        },
      }),
    },
    1
  );

  if (!res.ok) {
    let detail = "ElevenLabs request failed";
    let errCode = "";
    try {
      const jsonErr = await res.json();
      errCode = jsonErr?.detail?.code || jsonErr?.detail?.status || "";
      detail = jsonErr?.detail?.message || jsonErr?.detail?.status || jsonErr?.message || detail;
    } catch {
      // Ignore parse failure
    }
    const isQuotaExceeded = res.status === 429 || errCode === "quota_exceeded";
    const err = new Error(
      isQuotaExceeded
        ? `ElevenLabs quota/credit limit reached: ${detail}`
        : res.status === 401
        ? `ElevenLabs API key was rejected (401 Unauthorized): ${detail}`
        : res.status === 404
        ? "Configured ElevenLabs voice was not found (404)."
        : `ElevenLabs error (${res.status}): ${detail}`
    );
    err.statusCode = isQuotaExceeded ? 429 : res.status;
    err.code = isQuotaExceeded
      ? "QUOTA_EXCEEDED"
      : res.status === 401
      ? "INVALID_CREDENTIALS"
      : "TTS_PROVIDER_ERROR";
    throw err;
  }

  const arr = await res.arrayBuffer();
  return {
    buffer: Buffer.from(arr),
    arrayBuffer: arr,
    contentType: "audio/mpeg",
    ext: "mp3",
  };
}
