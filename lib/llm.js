// Thin wrapper around the Anthropic Messages API (no SDK needed).
// Set MOCK=1 to run without an API key (canned replies, for local UI testing only).
const SELLER_MODEL = process.env.SELLER_MODEL || "claude-haiku-5-5";
const COACH_MODEL = process.env.COACH_MODEL || "claude-sonnet-5-5";

async function callClaude({ model, system, messages, maxTokens = 500, temperature = 0.8 }) {
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) throw new Error("ANTHROPIC_API_KEY is not set");
  const r = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "content-type": "application/json", "x-api-key": key, "anthropic-version": "2023-06-01" },
    body: JSON.stringify({ model, system, messages, max_tokens: maxTokens, temperature })
  });
  if (!r.ok) throw new Error("LLM error " + r.status + ": " + (await r.text()).slice(0, 300));
  const data = await r.json();
  return (data.content || []).filter(b => b.type === "text").map(b => b.text).join("");
}

// Pull the first {...} JSON object out of a model reply.
function parseJSON(text) {
  const a = text.indexOf("{"), b = text.lastIndexOf("}");
  if (a === -1 || b === -1) throw new Error("No JSON in reply");
  return JSON.parse(text.slice(a, b + 1));
}

module.exports = { callClaude, parseJSON, SELLER_MODEL, COACH_MODEL };
