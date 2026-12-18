// Each game gets its own hidden lowest price ("floor"), shifted a little from the scene's base floor,
// so players cannot learn the number and replay for a perfect score.
// The floor is sealed in an encrypted token: the browser carries it but cannot read or change it.
const crypto = require("crypto");

function key() {
  return crypto.createHash("sha256").update(process.env.GAME_SECRET || process.env.GEMINI_API_KEY || process.env.ANTHROPIC_API_KEY || "local-dev-secret").digest();
}

function randomFloor(scene) {
  const range = scene.opening - scene.floor;
  const shift = (Math.random() * 0.4 - 0.2) * range;            // up to 20% of the bargaining range, either way
  let f = Math.round((scene.floor + shift) / scene.step) * scene.step;
  return Math.min(Math.max(f, scene.step), scene.opening - scene.step);
}

function makeToken(sceneId, floor) {
  const iv = crypto.randomBytes(12);
  const c = crypto.createCipheriv("aes-256-gcm", key(), iv);
  const ct = Buffer.concat([c.update(JSON.stringify({ s: sceneId, f: floor, t: Date.now() })), c.final()]);
  return Buffer.concat([iv, c.getAuthTag(), ct]).toString("base64url");
}

function readToken(token, sceneId) {
  const buf = Buffer.from(String(token || ""), "base64url");
  const d = crypto.createDecipheriv("aes-256-gcm", key(), buf.subarray(0, 12));
  d.setAuthTag(buf.subarray(12, 28));
  const data = JSON.parse(Buffer.concat([d.update(buf.subarray(28)), d.final()]).toString());
  if (data.s !== sceneId) throw new Error("scene mismatch");
  if (Date.now() - data.t > 6 * 3600 * 1000) throw new Error("expired");
  return data.f;
}

module.exports = { randomFloor, makeToken, readToken };
