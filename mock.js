// Offline stand-ins so the UI can be tested without an API key. Never used in production.
function mockSeller({ scene, prevOffer, playerMsg }) {
  const motive_hit = /target|month end|bonus|cancel|empty|new branch|opened|how long/i.test(playerMsg);
  const good_question = /\?/.test(playerMsg) && /you|your/i.test(playerMsg);
  const opportunity = /busy|how/i.test(playerMsg) && !motive_hit ? "He keeps checking the calendar" : "";
  const gave = /today|lease|advance|friend|refer|book/i.test(playerMsg);
  const step = Math.round((scene.opening - scene.floor) * 0.3 / 500) * 500 || 500;
  const m = playerMsg.toLowerCase();
  if (/rude|stupid|idiot/.test(m)) return { reply: "Now that is no way to talk.", tell: "folds arms", offer: prevOffer, status: "negotiating", rude: true };
  const nums = (m.replace(/,/g, "").match(/\d{4,}/g) || []).map(Number);
  const ask = nums.length ? Math.max(...nums) : null;
  if (ask && ask >= prevOffer - step) return { reply: "Fine, you drive a hard bargain. Deal at " + ask + ".", tell: "shakes your hand", offer: ask, status: "deal", player_gave: gave };
  const offer = Math.max(scene.floor, prevOffer - step);
  return { reply: gave ? "For a serious buyer, I can do " + offer + ". You will pay today, yes?" : "Hmm. " + offer + ", and that is already generous.", tell: gave ? "leans in, smiling" : "drums fingers on the counter", offer, status: "negotiating", player_gave: gave, motive_hit, good_question, opportunity };
}
function mockHint(scene, count) { return { index: count % scene.hints.length, nudge: "Try this in your next message." }; }
function mockDebrief() {
  return { worked: ["You stayed polite.", "You made a concrete offer."], backfired: "You moved up quickly after the first counter.", next: "Next time, trade something (time, advance, commitment) for each rupee you ask for.", creativity: 6, curiosity: 7, persuasion: 5 };
}
module.exports = { mockSeller, mockHint, mockDebrief };
