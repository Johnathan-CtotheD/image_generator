// Sends the writing and drawing requests for the new page, and passes the answer
// back as it arrives so that long assets are not cut off part-way.
// The rules themselves stay in generate-assets.js and draw.js.

import { buildPrompt } from "../functions/generate-assets.js";
import { drawPrompt } from "../functions/draw.js";

const problem = (text, status) =>
  new Response(JSON.stringify({ error: text }), { status, headers: { "content-type": "application/json" } });

export default async (request) => {
  if (request.method !== "POST") return problem("Method not allowed.", 405);
  const key = Netlify.env.get("ANTHROPIC_API_KEY");
  if (!key) return problem("No key set on the server.", 500);

  const drawing = new URL(request.url).pathname === "/api/draw-stream";
  let prompt;
  try {
    const body = await request.json();
    if (drawing && !String(body.content || "").trim()) throw new Error("Nothing to draw.");
    prompt = drawing ? drawPrompt(body.stillKind || "still asset", body.content) : buildPrompt(body);
  } catch (e) {
    return problem(e instanceof SyntaxError ? "Bad request." : String(e.message), 400);
  }

  let res;
  try {
    res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "content-type": "application/json", "x-api-key": key, "anthropic-version": "2023-06-01" },
      body: JSON.stringify({
        model: Netlify.env.get(drawing ? "DRAWING_MODEL" : "WRITING_MODEL") || "claude-sonnet-4-6",
        max_tokens: drawing ? 12000 : 6000,
        stream: true,
        messages: [{ role: "user", content: prompt }]
      })
    });
  } catch (e) {
    return problem("Could not reach the model.", 502);
  }
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    return problem((data.error && data.error.message) || "The model refused the request.", 502);
  }
  return new Response(res.body, {
    headers: { "content-type": "text/event-stream; charset=utf-8", "cache-control": "no-store" }
  });
};

export const config = { path: ["/api/write-stream", "/api/draw-stream"] };
