// Starts a deal: picks this game's hidden floor and returns it sealed in a token.
const { getScene } = require("../lib/scenes");
const { randomFloor, makeToken } = require("../lib/deal");
module.exports = (req, res) => {
  const scene = getScene((req.body || {}).sceneId);
  if (!scene) return res.status(400).json({ error: "bad request" });
  res.status(200).json({ token: makeToken(scene.id, randomFloor(scene)) });
};
