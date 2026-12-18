// One small wrapper for the AI model. No SDK needed.
// Uses Google Gemini when GEMINI_API_KEY is set (free tier available), otherwise Anthropic Claude.
// Set MOCK=1 to run without any key (canned replies, for local UI testing only).
const SELLER_MODEL = process.env.SELLER_MODEL || "claude-haiku-5-5";
const COACH_MODEL = process.env.COACH_MODEL || "claude-sonnet-5-5";
const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-2.5-flash";

async function callGemini({ system, messages, maxTokens, temperature }) {
  const url = "https://generativelanguage.googleapis.com/v1beta/models/" + encodeURIComponent(GEMINI_MODEL) + ":generateContent";
  const body = {
    systemInstruction: { parts: [{ text: system }] },
    contents: messages.map(m => ({ role: m.role === "assistant" ? "model" : "user", parts: [{ text: String(m.content) }] })),
    generationConfig: { temperature, maxOutputTokens: Math.max(600, maxTokens), responseMimeType: "application/json" }
  };
  if (/2\.5-flash/.test(GEMINI_MODEL)) body.generationConfig.thinkingConfig = { thinkingBudget: 0 }; // faster replies
  const r = await fetch(url, { method: "POST", headers: { "content-type": "application/json", "x-goog-api-key": process.env.GEMINI_API_KEY }, body: JSON.stringify(body) });
  if (!r.ok) {
    const t = (await r.text()).slice(0, 300);
    if (r.status === 429) throw new Error("The free AI limit was hit for a moment. Wait a minute and try again.");
    throw new Error("LLM error " + r.status + ": " + t);
  }
  const data = await r.json();
  const parts = (((data.candidates || [])[0] || {}).content || {}).parts || [];
  const text = parts.filter(p => typeof p.text === "string" && !p.thought).map(p => p.text).join("");
  if (!text) throw new Error("The AI returned an empty reply");
  return text;
}

async function callAnthropic({ model, system, messages, maxTokens, temperature }) {
  const r = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "content-type": "application/json", "x-api-key": process.env.ANTHROPIC_API_KEY, "anthropic-version": "2023-06-01" },
    body: JSON.stringify({ model, system, messages, max_tokens: maxTokens, temperature })
  });
  if (!r.ok) throw new Error("LLM error " + r.status + ": " + (await r.text()).slice(0, 300));
  const data = await r.json();
  return (data.content || []).filter(b => b.type === "text").map(b => b.text).join("");
}

// Name kept as callClaude so the rest of the code does not change.
async function callClaude({ model, system, messages, maxTokens = 500, temperature = 0.8 }) {
  if (process.env.GEMINI_API_KEY) return callGemini({ system, messages, maxTokens, temperature });
  if (process.env.ANTHROPIC_API_KEY) return callAnthropic({ model, system, messages, maxTokens, temperature });
  throw new Error("No AI key set. Add GEMINI_API_KEY in Vercel settings.");
}

// Pull the first {...} JSON object out of a model reply.
function parseJSON(text) {
  const a = text.indexOf("{"), b = text.lastIndexOf("}");
  if (a === -1 || b === -1) throw new Error("No JSON in reply");
  return JSON.parse(text.slice(a, b + 1));
}

module.exports = { callClaude, parseJSON, SELLER_MODEL, COACH_MODEL };
