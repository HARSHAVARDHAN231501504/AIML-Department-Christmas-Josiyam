import {
  getElevenLabsConfig,
  synthesizeWithElevenLabs,
  verifyElevenLabsVoice,
} from "../../server/elevenLabsService.js";

function jsonResponse(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
    },
  });
}

export default async (req) => {
  const url = new URL(req.url);
  const pathname = url.pathname.replace(/\/+$/, "");

  if (req.method === "GET" && pathname.endsWith("/status")) {
    const { configured } = getElevenLabsConfig();
    return jsonResponse({
      configured,
      activeProvider: configured ? "elevenlabs" : null,
      supportedProviders: [
        { id: "elevenlabs", name: "ElevenLabs Custom Santa Voice", envVar: "ELEVENLABS_API_KEY" },
      ],
    });
  }

  if (req.method === "GET" && pathname.endsWith("/verify")) {
    const result = await verifyElevenLabsVoice();
    return jsonResponse(result.body, result.status);
  }

  if (req.method === "POST" && pathname.endsWith("/speak")) {
    const { configured } = getElevenLabsConfig();
    if (!configured) {
      return jsonResponse(
        {
          error: "NO_TTS_API_KEY",
          message: "ElevenLabs credentials are not configured in Netlify environment variables.",
        },
        503
      );
    }

    let body = {};
    try {
      body = await req.json();
    } catch {
      return jsonResponse({ error: "INVALID_JSON", message: "Invalid JSON request body." }, 400);
    }

    const rawText = String(body?.text || "").trim();
    const displayText = String(body?.displayText || "").trim();
    const emotion = String(body?.emotion || "josiyam").toLowerCase();
    const inputText = rawText || displayText;

    if (!inputText || inputText.length > 900) {
      return jsonResponse(
        { error: "INVALID_TEXT", message: "Text must be 1..900 characters." },
        400
      );
    }

    try {
      const result = await synthesizeWithElevenLabs(inputText, emotion);
      return new Response(result.arrayBuffer, {
        status: 200,
        headers: {
          "Content-Type": result.contentType,
          "Cache-Control": "public, max-age=86400",
          "X-TTS-Provider": "elevenlabs",
        },
      });
    } catch (err) {
      const status = err?.statusCode && err.statusCode >= 400 ? err.statusCode : 502;
      return jsonResponse(
        {
          error: err?.code || "TTS_PROVIDER_ERROR",
          message: err?.message || "Failed to generate speech audio.",
        },
        status
      );
    }
  }

  return jsonResponse({ error: "NOT_FOUND", message: "Unknown TTS route." }, 404);
};
