const { publicScenes } = require("../lib/scenes");
module.exports = (req, res) => res.status(200).json({ scenes: publicScenes() });
