# The Last Price

A text haggling game. The player picks a scene (car dealer, wedding photographer, gym membership, landlord), chats with an AI seller who has a hidden lowest price, and gets a score plus coaching.

## How the AI is wired (for the Loom)

| Part | File | What it does |
|---|---|---|
| Seller Agent (LLM) | `api/chat.js` | Plays the character each turn. Gets the persona, hidden floor and rules in the system prompt. Returns JSON: `reply`, `offer`, `status`. |
| Guardrails (plain code) | `enforce()` in `api/chat.js` | Clamps the offer to never go below the floor or above the previous price, catches floor leaks, retries once. The AI cannot override this. |
| Coach Agent, hint mode (LLM) | `api/hint.js` | Reads the chat and picks the most relevant hint card. Each hint costs 5 points. |
| Scoring (plain code) | `api/debrief.js` | closeness (0-90) + speed bonus (0-10) - hint penalty. No AI involved. |
| Coach Agent, debrief mode (LLM) | `api/debrief.js` | Reads the finished chat and says what worked, what backfired, what to try next. |
| Deal start (plain code) | `api/start.js`, `lib/deal.js` | Picks this game's hidden lowest price (it shifts a little every game, so players cannot memorise it) and seals it in an encrypted token the browser cannot read or change. |
| Patience and offer reading (plain code) | `lib/rules.js` | Tracks the seller's patience: every round costs 5, an insulting lowball costs 20, rudeness costs 35, offering something the seller values earns 12. At zero the seller walks away, whatever the AI says. |
| Hidden motive and price cap (plain code) | `lib/rules.js`, `api/chat.js` | Each seller has a secret motive. Until the player uncovers it, code limits each price drop to 6% of that seller's bargaining range, so pleading gets nowhere fast. The Seller Agent flags when the player has hit the motive; code then lifts the cap, drops the price at least a third of the way to the floor, and adds 20 patience. Eight messages per deal. |
| Scene data | `lib/scenes.js` | Personas, floors and hint cards. Stays on the server, so players cannot see the floor. |
| UI | `public/index.html` | Mobile-first single page. |

## Deploy to Vercel (about 5 minutes)

1. Push this folder to a GitHub repo (this also covers the GitHub push for Milestone 3).
2. Go to vercel.com, click **Add New > Project**, import the repo, leave all settings as default, and click **Deploy**.
3. In the project, open **Settings > Environment Variables** and add `ANTHROPIC_API_KEY` with your Anthropic API key (get one at console.anthropic.com). Apply to Production, Preview and Development.
4. Go to **Deployments**, open the latest one, click the three dots and choose **Redeploy** so the key takes effect.
5. Open the live link on your phone and play one full round.

Never commit your API key. `.env` files are already in `.gitignore`.

## Run locally without a key (mock mode)

`MOCK=1 node dev-server.js` then open http://localhost:3000. Replies are canned, only for checking the screens.

## Optional settings

`GAME_SECRET`: any long random text, used to seal the hidden price. If you skip it, the API key is used instead.

`SELLER_MODEL` (default `claude-haiku-5-5`) and `COACH_MODEL` (default `claude-sonnet-5-5`).

## Known weak points (useful for the Mid Term "two faults" section)

1. The AI seller can still be too easy or too stubborn some turns, because the model is not perfectly consistent. Code stops it breaking the floor, but not from being a poor negotiator. Fix: tune the prompt and add a "mood" value that code tracks.
2. Scores are only as good as the model's judgement of the player's tactics. The coach debrief can overpraise. Fix: have code detect simple tactics (advance offered, longer commitment, competing quote) and pass them to the coach as facts.
