import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders, errorResponse, generateImageDataUri, generateText, jsonResponse, requireUser } from "../_shared/gemini.ts";

// One accurate picture per dish: generated once, then reused from storage.
Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });
  const denied = await requireUser(req);
  if (denied) return denied;
  try {
    const { name, country } = await req.json();
    const dish = String(name).slice(0, 120).trim();
    const place = String(country).slice(0, 60).trim();
    const hash = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`${place}|${dish}`.toLowerCase()));
    const file = Array.from(new Uint8Array(hash), (b) => b.toString(16).padStart(2, "0")).join("");
    const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ??
      JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") ?? "{}").default;
    const bucket = createClient(Deno.env.get("SUPABASE_URL")!, key).storage.from("meal-images");
    const url = bucket.getPublicUrl(file).data.publicUrl;
    if ((await fetch(url, { method: "HEAD" })).ok) return jsonResponse({ url });

    const look = await generateText({
      prompt: `Describe in English exactly how the dish "${dish}" from ${place} looks when served: every component, colours, textures. Include all accompaniments named. Under 70 words.`,
    });
    const image = await generateImageDataUri(`Realistic food photo of "${dish}" (${place}). ${look} Show only these foods. No text.`);
    if (!image) return jsonResponse({ url: null });
    const [meta, data] = image.split(",");
    const { error } = await bucket.upload(file, Uint8Array.from(atob(data), (c) => c.charCodeAt(0)), {
      contentType: meta.slice(5).split(";")[0], upsert: true,
    });
    if (error) throw error;
    return jsonResponse({ url });
  } catch (error) {
    console.error("meal-image:", error);
    return errorResponse(error, "Could not create image");
  }
});
