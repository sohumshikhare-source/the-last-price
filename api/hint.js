// Coach Agent, hint mode: picks the hint card that fits the moment.
const { getScene } = require("../lib/scenes");
const { callClaude, parseJSON, COACH_MODEL } = require("../lib/llm");
const { mockHint } = require("../lib/mock");

module.exports = async (req, res) => {
  try {
    const { sceneId, history, used } = req.body || {};
    const scene = getScene(sceneId);
    if (!scene) return res.status(400).json({ error: "bad request" });
    const usedIdx = Array.isArray(used) ? used.map(Number) : [];
    const available = scene.hints.map((h, i) => ({ i, h })).filter(x => !usedIdx.includes(x.i));
    if (!available.length) return res.status(200).json({ none: true, text: "You have used all the hints for this scene." });

    let pick;
    if (process.env.MOCK === "1") {
      const m = mockHint(scene, usedIdx.length);
      pick = { index: available[m.index % available.length].i, nudge: m.nudge };
    } else {
      const transcript = (history || []).slice(-10).map(h => (h.role === "player" ? "Player: " : "Seller: ") + h.text).join("\n");
      const system = `You are a friendly negotiation coach inside a haggling game. The player is negotiating for ${scene.item}. Choose the ONE hint card that would help most right now, given the conversation. Then write a one-sentence nudge (max 20 words) that ties the card to what just happened. Never reveal the seller's lowest price or any number the seller has not said.
Reply with ONLY JSON: {"index": <card number from the list>, "nudge": "<one sentence>"}`;
      const cards = available.map(x => `${x.i}: ${x.h}`).join("\n");
      const text = await callClaude({ model: COACH_MODEL, system, maxTokens: 200, temperature: 0.5,
        messages: [{ role: "user", content: `Hint cards:\n${cards}\n\nConversation so far:\n${transcript || "(just started)"}` }] });
      pick = parseJSON(text);
      if (!available.some(x => x.i === Number(pick.index))) pick.index = available[0].i;
    }
    res.status(200).json({ index: Number(pick.index), text: scene.hints[Number(pick.index)], nudge: String(pick.nudge || "") });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "The coach is busy. Please try again." });
  }
};
