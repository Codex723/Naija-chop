// Direct Google Gemini API client shared by all edge functions.
// Set the key with:  supabase secrets set GEMINI_API_KEY=your_key

export const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const API_BASE = "https://generativelanguage.googleapis.com/v1beta/models";

export const TEXT_MODEL = Deno.env.get("GEMINI_TEXT_MODEL") ?? "gemini-3.5-flash-lite";
export const IMAGE_MODEL = Deno.env.get("GEMINI_IMAGE_MODEL") ?? "gemini-3.1-flash-image";

export class GeminiError extends Error {
  status: number;
  constructor(message: string, status = 500) {
    super(message);
    this.status = status;
  }
}

const getKey = (): string => {
  const key = Deno.env.get("GEMINI_API_KEY");
  if (!key) throw new GeminiError("GEMINI_API_KEY is not configured", 500);
  return key;
};

const callGemini = async (model: string, body: unknown) => {
  const send = (name: string) => fetch(`${API_BASE}/${name}:generateContent`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": getKey() },
    body: JSON.stringify(body),
  });

  // Overloaded (500/503)? Wait and retry, then switch to a backup text model.
  const backup = Deno.env.get("GEMINI_FALLBACK_MODEL") ?? "gemini-3.1-flash-lite";
  const attempts = model === TEXT_MODEL ? [model, model, backup, backup] : [model, model];
  let response!: Response;
  for (let i = 0; i < attempts.length; i++) {
    if (i > 0) await new Promise((resolve) => setTimeout(resolve, i * 2000));
    response = await send(attempts[i]);
    if (response.status !== 500 && response.status !== 503) break;
  }

  if (!response.ok) {
    const detail = await response.text();
    console.error(`Gemini error (${model}):`, response.status, detail);
    if (response.status === 429) {
      throw new GeminiError("Rate limit exceeded. Please try again later.", 429);
    }
    if (response.status === 400 || response.status === 403) {
      throw new GeminiError("Gemini rejected the request. Check GEMINI_API_KEY and quota.", response.status);
    }
    throw new GeminiError(`Gemini request failed (${response.status})`, 502);
  }
  return response.json();
};

interface TextOptions {
  search?: boolean;
  system?: string;
  prompt: string;
  temperature?: number;
  json?: boolean;
  maxOutputTokens?: number;
}

/** Only signed-in users may spend Gemini quota. Returns an error response, or null if allowed. */
export const requireUser = async (req: Request): Promise<Response | null> => {
  const authorization = req.headers.get("Authorization");
  const apikey = req.headers.get("apikey");
  if (authorization && apikey) {
    const res = await fetch(`${Deno.env.get("SUPABASE_URL")}/auth/v1/user`, {
      headers: { Authorization: authorization, apikey },
    });
    if (res.ok) return null;
  }
  return jsonResponse({ error: "Please sign in to use this feature." }, 401);
};

/** Generate text (or JSON text when `json` is true). */
export const generateText = async ({
  system,
  prompt,
  temperature = 0.7,
  json = false,
  search = false,
  maxOutputTokens = 65536,
}: TextOptions): Promise<string> => {
  const generationConfig: Record<string, unknown> = { temperature, maxOutputTokens };
  if (json) generationConfig.responseMimeType = "application/json";

  const data = await callGemini(TEXT_MODEL, {
    ...(system ? { systemInstruction: { parts: [{ text: system }] } } : {}),
    contents: [{ role: "user", parts: [{ text: prompt }] }],
    generationConfig,
    ...(search ? { tools: [{ google_search: {} }] } : {}),
  });

  const parts = data.candidates?.[0]?.content?.parts ?? [];
  const text = parts.map((p: { text?: string }) => p.text ?? "").join("");
  if (!text) throw new GeminiError("Gemini returned an empty response", 502);
  return text;
};

/** Generate one image and return it as a data: URI, or null if none came back. */
export const generateImageDataUri = async (prompt: string): Promise<string | null> => {
  const data = await callGemini(IMAGE_MODEL, {
    contents: [{ role: "user", parts: [{ text: prompt }] }],
    generationConfig: { responseModalities: ["TEXT", "IMAGE"] },
  });

  const parts = data.candidates?.[0]?.content?.parts ?? [];
  for (const part of parts) {
    const inline = part.inlineData ?? part.inline_data;
    if (inline?.data) {
      return `data:${inline.mimeType ?? inline.mime_type ?? "image/png"};base64,${inline.data}`;
    }
  }
  return null;
};

/** Pull JSON out of a model reply, tolerating code fences and stray prose. */
export const extractJson = (raw: string, shape: "object" | "array" = "object"): string => {
  let text = raw;
  const fenced = text.match(/```(?:json)?\s*([\s\S]*?)```/);
  if (fenced) text = fenced[1];
  const found = text.match(shape === "array" ? /\[[\s\S]*\]/ : /\{[\s\S]*\}/);
  return found ? found[0] : text;
};

export const jsonResponse = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });

export const errorResponse = (error: unknown, fallback: string, extra: Record<string, unknown> = {}) => {
  const status = error instanceof GeminiError ? error.status : 500;
  const message = error instanceof Error ? error.message : fallback;
  return jsonResponse({ error: message, ...extra }, status);
};
