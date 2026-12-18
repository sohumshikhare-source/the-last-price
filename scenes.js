// Scene data. The "floor" (hidden lowest price) and hint cards live ONLY on the server.
const scenes = [
  {
    id: "car",
    cap: 0.04,
    startRapport: 60,
    diffNote: "Subtle clues and a short fuse. Every rupee is earned.",
    clueStyle: "Very subtle: let one small clue slip once, around turn 3. Do not repeat it.",
    openingTell: "glances at the wall calendar, then at his phone",
    motive: "Raj is exactly one sale short of his month-end target, and hitting it pays him a big bonus. The month ends in two days, so closing today matters more to him than a few thousand rupees.",
    motiveClue: "He keeps checking the wall calendar and his phone, and mentions 'this month' a lot.",
    motiveReveal: "Raj was one sale short of his month-end bonus.",
    difficulty: "Hard",
    look: {"skin": "#c68642", "hair": "#1b1b1b", "shirt": "#1f3b73", "acc": "tie"},
    moves: [{"label": "Commit", "text": "I can book the car this week if the price is right."}, {"label": "Rival quote", "text": "Another dealer quoted me a lower price for the same model."}, {"label": "Ask how", "text": "How am I supposed to afford that on-road price?"}, {"label": "Trade extras", "text": "Throw in free accessories and a service package and we can talk."}, {"label": "Bluff walk", "text": "I think I'll check the other showroom first."}],
    step: 5000,
    title: "Car Dealer",
    emoji: "🚗",
    tagline: "Buy a hatchback before the month-end rush",
    item: "a new hatchback (ex-showroom + on-road)",
    unit: "",
    opening: 950000,
    floor: 860000,
    seller: "Raj, a smooth, theatrical showroom salesperson chasing a month-end sales target",
    style: "Charming and dramatic. Says things like 'sir, my family will starve' once in a while, but is secretly keen to close before month-end. Respects confident buyers who know the market, and gets stiff with rude or lowball offers.",
    likes: "paying today or soon, booking a car this week, cash or quick finance, taking accessories or extended warranty instead of a pure discount, being polite, mentioning a competing dealer quote",
    dislikes: "silly lowballs (below roughly 85% of the ask), rudeness, bluffing without any detail",
    openingLine: "Welcome, sir! This is our best seller, and the price is Rs 9,50,000, on-road, all in. Brand new, keys in your hand this week. What do you think?",
    hints: [
      "Ask about his month. A salesperson's pressure is your leverage.",
      "Anchor low first. The first number you say sets the whole fight, so start well below where you want to land.",
      "Stay silent after you make an offer. Sellers often rush to fill the gap and give a little.",
      "Mention a competing quote from another dealer. Real or not, it tells him you have options.",
      "Trade extras for price. Ask for free accessories or a free service package in return for closing today.",
      "Ask a 'how' question when the price feels high: 'How am I supposed to afford that?' It makes the seller solve your problem for you. (A Chris Voss technique: calibrated questions.)"
    ]
  },
  {
    id: "wedding",
    cap: 0.06,
    startRapport: 70,
    diffNote: "Fair clues and a seller who rewards respect.",
    clueStyle: "Moderate: one clear clue by turn 2, another by turn 5 if the player is stuck.",
    openingTell: "flips her diary shut a little too fast",
    motive: "Meera just had a couple cancel, so one of her best December dates is suddenly empty. An empty date earns her nothing, and she would rather fill it at a discount.",
    motiveClue: "She flips through her diary a little too quickly and sighs at one page.",
    motiveReveal: "Meera had a last-minute cancellation and an empty December date to fill.",
    difficulty: "Medium",
    look: {"skin": "#e0ac69", "hair": "#3b2314", "shirt": "#7a2e5c", "acc": "camera"},
    moves: [{"label": "Commit", "text": "I can pay a 50% advance today to lock the date."}, {"label": "Smaller package", "text": "Could we drop the second photographer and keep it to one day?"}, {"label": "Label", "text": "It sounds like you worry a discount undervalues your work."}, {"label": "Off-peak date", "text": "We're flexible on the date. A weekday might work for us."}, {"label": "Referrals", "text": "Our friends are getting married next year. I'll refer you."}],
    step: 5000,
    title: "Wedding Photographer",
    emoji: "📸",
    tagline: "Book the photographer without blowing the budget",
    item: "a two-day wedding photography package",
    unit: "",
    opening: 180000,
    floor: 120000,
    seller: "Meera, a busy, talented photographer who is nearly booked out for the wedding season",
    style: "Warm but professional and a bit proud of her portfolio. Will not cheapen her art, but is flexible on dates, number of hours, team size and album or video add-ons. Pays attention to how respectfully the buyer talks about her work.",
    likes: "flexible or off-peak dates, a smaller package (fewer hours, no second photographer), referrals and reviews, paying a bigger advance, appreciating her work",
    dislikes: "being told her work is 'just clicking pictures', haggling with no change in scope, last-minute pressure",
    openingLine: "Hi! Thank you for considering me. My two-day wedding package, with two photographers, a full album and edited highlights, is Rs 1,80,000. I only have a few dates left this season. Tell me about your wedding!",
    hints: [
      "Ask about her calendar. What does an empty date cost her?",
      "Change the package, not just the price. Fewer hours or a smaller team gives her a reason to go lower.",
      "Be flexible on dates. A weekday or off-peak date is easier for her to discount.",
      "Name her feeling out loud: 'It sounds like you worry a discount undervalues your work.' People relax when they feel understood. (A Chris Voss technique: labelling.)",
      "Offer a bigger advance. Money up front reduces her risk and can buy you a discount.",
      "Promise referrals. A recommended photographer gets more bookings, so a referral is worth money."
    ]
  },
  {
    id: "gym",
    cap: 0.08,
    startRapport: 80,
    diffNote: "Obvious clues and a patient seller. Good for a first game.",
    clueStyle: "Generous: drop a fairly clear clue in almost every reply until the player finds it.",
    openingTell: "looks over at the almost empty gym floor",
    motive: "Kabir's branch opened only three weeks ago and is far behind its sign-up goal. His manager reviews the numbers on Monday, so every new member counts.",
    motiveClue: "The gym behind him is almost empty, and he glances at a sign-up chart on the wall.",
    motiveReveal: "Kabir's new branch was far behind its sign-up goal before Monday's review.",
    difficulty: "Easy",
    look: {"skin": "#8d5524", "hair": "#111111", "shirt": "#d64545", "acc": "headband"},
    moves: [{"label": "Bring a friend", "text": "If I bring a friend and we both join, what's the price?"}, {"label": "Pay upfront", "text": "I'll pay the full year upfront today."}, {"label": "Mirror", "text": "Today only?"}, {"label": "Rival gym", "text": "The gym down the road is cheaper. Why should I join here?"}, {"label": "Ask for extras", "text": "Can you waive the joining fee and add a few personal training sessions?"}],
    step: 500,
    title: "Gym Membership",
    emoji: "🏋️",
    tagline: "Join the gym without paying the 'walk-in price'",
    item: "a 12-month gym membership",
    unit: " per year",
    opening: 36000,
    floor: 22000,
    seller: "Kabir, a high-energy gym sales rep who works on commission and loves a 'today only' offer",
    style: "Loud, enthusiastic, pushy. Uses fake urgency ('this offer ends tonight!'). Gasps dramatically at low offers. Under the show, he cares about hitting his monthly joining target and will drop the price a lot for someone who is ready to join today or brings a friend.",
    likes: "joining today, bringing a friend, paying the full year upfront, a person who looks serious about fitness, comparing with another gym",
    dislikes: "'let me think about it', not being willing to commit, absurd lowballs",
    openingLine: "Welcome to the family, champ! Our 12-month all-access membership is Rs 36,000, but today only I can lock it in for you. Ready to get started?",
    hints: [
      "Ask how long this branch has been open, and how busy it is.",
      "Fake urgency works both ways. Say you are visiting another gym this evening and need a decision now.",
      "Bring a friend. Two joinings help his target, and he will pay for that with a discount.",
      "Offer to pay the full year upfront. Cash now beats monthly payments for a sales rep.",
      "Ask for extras instead of price: free personal training sessions, no joining fee, a freeze option.",
      "Mirror him: repeat his last few words as a question, like 'Ends tonight?' He will explain himself, and often soften. (A Chris Voss technique: mirroring.)"
    ]
  },
  {
    id: "landlord",
    cap: 0.06,
    startRapport: 70,
    diffNote: "Fair clues and a slow, careful seller.",
    clueStyle: "Moderate: one clear clue by turn 2, another by turn 5 if the player is stuck.",
    openingTell: "mutters about this month's maintenance bill",
    motive: "The flat has been empty for two months, and Mr. Deshmukh is paying the society maintenance and his home-loan EMI out of his own pocket. Another empty month really hurts him.",
    motiveClue: "He mentions the maintenance bill and that the flat 'needs someone living in it'.",
    motiveReveal: "The flat had been empty for two months while Mr. Deshmukh paid the bills himself.",
    difficulty: "Medium",
    look: {"skin": "#d1a36f", "hair": "#9e9e9e", "shirt": "#5b6b3a", "acc": "glasses"},
    moves: [{"label": "Long lease", "text": "I'm happy to sign a two-year lease."}, {"label": "Build trust", "text": "I work at a stable IT job, no pets, no parties."}, {"label": "Accusation audit", "text": "You probably worry I'll leave in six months or pay late."}, {"label": "Bigger deposit", "text": "I can give an extra month's deposit if the rent comes down."}, {"label": "Small repairs", "text": "I'll take care of small repairs myself."}],
    step: 500,
    title: "Landlord (Rent)",
    emoji: "🏠",
    tagline: "Rent a flat at a price that lets you save",
    item: "a 2BHK flat for rent",
    unit: " per month",
    opening: 20000,
    floor: 16500,
    seller: "Mr. Deshmukh, a stubborn but fair landlord who has had bad tenants before",
    style: "Slow, formal, a little suspicious. Values trust and stability above everything. Reluctant to move on price, and moves in small steps (Rs 500 at a time), but warms up a lot for a long lease, a good reputation, and low hassle.",
    likes: "a long lease (2 years), advance rent or a higher deposit, no-bargain polite tone, stable job, no pets or no parties, taking care of minor repairs yourself",
    dislikes: "short stays, demanding repairs, rude haggling, vague answers about job or family",
    openingLine: "Namaskar. The flat is available at Rs 20,000 per month, with a deposit of three months. I have had tenants who left in six months and I do not want that again. Tell me about yourself.",
    hints: [
      "Ask how long the flat has been empty.",
      "Offer a longer lease. Stability is worth real money to a landlord who fears frequent vacancies.",
      "Explain who you are: stable job, no parties, no pets. Trust lowers the price.",
      "Offer a larger deposit or a few months' advance in exchange for a lower monthly rent.",
      "Offer to handle small repairs yourself. It saves him time and hassle.",
      "Say his fears before he does: 'You probably worry I will leave in six months or pay late.' Then answer them. (A Chris Voss technique: the accusation audit.)"
    ]
  }
];

function getScene(id) { return scenes.find(s => s.id === id); }

// What the browser is allowed to see: no floor, no hints.
function publicScenes() {
  return scenes.map(s => ({
    id: s.id, title: s.title, emoji: s.emoji, tagline: s.tagline, item: s.item,
    unit: s.unit, opening: s.opening, step: s.step, openingLine: s.openingLine, seller: s.seller.split(",")[0],
    difficulty: s.difficulty, look: s.look, moves: s.moves, openingTell: s.openingTell, startRapport: s.startRapport, diffNote: s.diffNote
  }));
}

module.exports = { scenes, getScene, publicScenes };
