// Plain-code game rules (no AI). Each function is self-contained so the test page can reuse it.

// Read a price out of what the player typed: "8,80,000", "880000", "8.8 lakh", "22k".
function parseOffer(text) {
  const t = String(text || "").toLowerCase().replace(/,/g, "");
  let m = t.match(/(\d+(?:\.\d+)?)\s*(?:lakh|lac)/);
  if (m) return Math.round(parseFloat(m[1]) * 100000);
  m = t.match(/(\d+(?:\.\d+)?)\s*k\b/);
  if (m) return Math.round(parseFloat(m[1]) * 1000);
  const nums = (t.match(/\d{3,}/g) || []).map(Number);
  return nums.length ? Math.max.apply(null, nums) : null;
}

function moodOf(p) {
  return p >= 70 ? "happy" : p >= 40 ? "neutral" : p >= 15 ? "annoyed" : "furious";
}

// The seller's patience, tracked by code so it is fair and consistent.
// Every round costs a little; insulting lowballs and rudeness cost a lot; giving something back earns patience.
function patienceUpdate(scene, prev, patience, offer, out) {
  let p = patience - 5;
  const notes = [];
  if (offer && offer < prev) {
    if (offer < scene.floor * 0.85) { p -= 20; notes.push("lowball"); }
    else if (offer < scene.floor) { p -= 6; }
  }
  if (out && out.rude === true) { p -= 35; notes.push("rude"); }
  if (out && out.player_gave === true) { p += 12; notes.push("gave"); }
  if (out && out.motive_new === true) { p += 20; notes.push("motive"); }
  if (out && out.good_question === true) { p += 5; notes.push("curious"); }
  p = Math.max(0, Math.min(100, Math.round(p)));
  return { patience: p, notes: notes };
}

// Until the player finds the seller's hidden motive, the price can only drop a little each round.
// The cap is a share of this seller's own bargaining range, so every seller is equally hard.
function capConcession(scene, prev, offer, motiveFound) {
  if (motiveFound) return offer;
  const range = scene.opening - scene.floor;
  const unit = scene.step / 5;
  const cap = Math.max(unit, Math.round((range * (scene.cap || 0.06)) / unit) * unit);
  return Math.max(offer, prev - cap, scene.floor);
}

// Finding the motive pays off at once: the price falls at least a third of the way to the floor.
function motiveJump(scene, prev, offer) {
  const unit = scene.step / 5;
  const target = Math.round((prev - (prev - scene.floor) * 0.35) / unit) * unit;
  return Math.max(scene.floor, Math.min(offer, target));
}

module.exports = { parseOffer, moodOf, patienceUpdate, capConcession, motiveJump };
