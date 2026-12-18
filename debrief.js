// Scoring (pure code) + Coach Agent, debrief mode.
const { getScene } = require("../lib/scenes");
const { callClaude, parseJSON, COACH_MODEL } = require("../lib/llm");
const { mockDebrief } = require("../lib/mock");
const { readToken } = require("../lib/deal");

const HINT_COST = 5;
const MAX_TURNS = 8;

function computeScore(scene, outcome, finalPrice, turns, hintsUsed, extra) {
  extra = extra || {};
  const hintPenalty = hintsUsed * HINT_COST;
  const c = extra.craft || {};
  const cl = v => Math.max(0, Math.min(10, Math.round(Number(v) || 0)));
  const craft = { creativity: cl(c.creativity), curiosity: cl(c.curiosity), persuasion: cl(c.persuasion) };
  const craftTotal = craft.creativity + craft.curiosity + craft.persuasion;
  const motive = extra.motiveFound ? 10 : 0;
  let price = 0, rapport = 0;
  if (outcome === "deal") {
    const p = Math.min(Math.max(finalPrice, scene.floor), scene.opening);
    price = Math.round(((scene.opening - p) / (scene.opening - scene.floor)) * 50);
    rapport = Math.round(Math.max(0, Math.min(100, Number(extra.rapport) || 0)) / 10);
  }
  const score = Math.max(0, Math.min(100, price + motive + rapport + craftTotal - hintPenalty));
  return { score, price, motive, rapport, craft, craftTotal, hintPenalty };
}

module.exports = async (req, res) => {
  try {
    const { sceneId, history, outcome, finalPrice, turns, hintsUsed, token, motiveFound, rapport } = req.body || {};
    const base = getScene(sceneId);
    if (!base) return res.status(400).json({ error: "bad request" });
    let floor;
    try { floor = readToken(token, sceneId); } catch (e) { return res.status(400).json({ error: "This deal has expired. Please start the scene again." }); }
    const scene = { ...base, floor };
    const saved = outcome === "deal" ? scene.opening - Number(finalPrice) : 0;

    let coach;
    if (process.env.MOCK === "1") coach = mockDebrief();
    else {
      const transcript = (history || []).map(h => (h.role === "player" ? "Player: " : "Seller: ") + h.text).join("\n");
      const system = `You are a warm, sharp negotiation coach. A player just finished a haggling game. Read the conversation and give a short debrief. Be specific to what they actually said. Do not invent things they did not do. Do not reveal the seller's secret lowest price. If the player missed the hidden motive, say which question would have uncovered it.
Also judge their negotiation craft, strictly, from 0 to 10 each (0-3 weak, 4-6 decent, 7-8 strong, 9-10 exceptional):
- creativity: did they propose trades, packages, terms or alternatives beyond just asking for a lower number?
- curiosity: did they ask questions that uncovered the seller's needs or hidden motive?
- persuasion: did they frame things well, give reasons, show empathy and stay respectful?
Reply with ONLY JSON: {"worked": ["<tactic that worked>", "<another>"], "backfired": "<one tactic that hurt them, or 'Nothing major backfired.'>", "next": "<one concrete thing to try next time>", "creativity": <0-10>, "curiosity": <0-10>, "persuasion": <0-10>}`;
      const text = await callClaude({ model: COACH_MODEL, system, maxTokens: 500, temperature: 0.5,
        messages: [{ role: "user", content: `Scene: ${scene.title} (${scene.item}). Opening price ${scene.opening}. The seller's hidden motive was: ${scene.motive} The player ${motiveFound ? 'DID' : 'did NOT'} uncover it. Outcome: ${outcome}${outcome === "deal" ? " at " + finalPrice : ""}.\n\nConversation:\n${transcript}` }] });
      coach = parseJSON(text);
    }
    const breakdown = computeScore(scene, outcome, Number(finalPrice), Number(turns) || 1, Number(hintsUsed) || 0, { motiveFound: motiveFound === true, rapport: Number(rapport), craft: coach });
    // The floor is only revealed AFTER the game, as a reveal.
    res.status(200).json({ ...breakdown, saved, floorReveal: scene.floor, motiveReveal: scene.motiveReveal, coach });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "The coach is busy. Please try again." });
  }
};

module.exports.computeScore = computeScore;
