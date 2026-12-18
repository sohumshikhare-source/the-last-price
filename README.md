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

## Deploy to Vercel (about 5 minutes, free)

1. Get a free Gemini API key: go to aistudio.google.com, sign in with Google, click **Get API key**, then **Create API key**, and copy it.
2. Push this folder to a GitHub repo.
3. In Vercel, click **Add New > Project**, import the repo, and leave the settings as they are.
4. Open **Environment Variables** on that same screen. Add the name `GEMINI_API_KEY` and paste your key as the value.
5. Click **Deploy**. Open the live link on your phone and play one round.

The game uses Google's `gemini-2.5-flash` on the free tier. Free use has per-minute and per-day limits, so testers should not all play at the same second. To use Claude instead, set `ANTHROPIC_API_KEY` and leave `GEMINI_API_KEY` empty. Never commit your API key: `.env` files are already in `.gitignore`.

## Run locally without a key (mock mode)

`MOCK=1 node dev-server.js` then open http://localhost:3000. Replies are canned, only for checking the screens.

## Optional settings

`GEMINI_MODEL`: another Gemini model ID, if Google changes the free models.

`GAME_SECRET`: any long random text, used to seal the hidden price. If you skip it, the AI key is used instead.

`SELLER_MODEL` (default `claude-haiku-5-5`) and `COACH_MODEL` (default `claude-sonnet-5-5`).

## Known weak points (useful for the Mid Term "two faults" section)

1. The AI seller can still be too easy or too stubborn some turns, because the model is not perfectly consistent. Code stops it breaking the floor, but not from being a poor negotiator. Fix: tune the prompt and add a "mood" value that code tracks.
2. Scores are only as good as the model's judgement of the player's tactics. The coach debrief can overpraise. Fix: have code detect simple tactics (advance offered, longer commitment, competing quote) and pass them to the coach as facts.
