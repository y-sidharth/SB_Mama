const OPENING = {
  text: "Hello beta! I'm here for budgeting, saving, and money worries — no judgment, just gentle clarity. What's on your mind?",
  quick: [
    { label: 'Help me budget', action: { say: 'budget' } },
    { label: 'Save more each month', action: { say: 'save-more' } },
    { label: 'Pay off debt faster', action: { say: 'debt' } },
  ],
}

const SAY = {
  budget: {
    text: "Start with the 50/30/20 gentle split: needs, wants, and savings — then tweak to your reality. Track one week of spends first; awareness alone often frees up ₹2,000–5,000.",
    quick: [
      { label: 'Cut subscriptions', action: { say: 'subscriptions' } },
      { label: 'Emergency fund tips', action: { say: 'emergency' } },
    ],
  },
  'save-more': {
    text: "Pay yourself first — move savings on payday, before spending. Even ₹500/month builds the habit. Automate it so willpower isn't required every month.",
    quick: [
      { label: 'Goal planning', action: { say: 'goals' } },
      { label: 'Where to invest basics', action: { say: 'invest-basics' } },
    ],
  },
  debt: {
    text: "List every debt with interest rate. Pay minimums everywhere, then attack the highest rate first (avalanche). One extra ₹1,000/month on the worst loan saves real money over time.",
    quick: [{ label: 'Stay motivated', action: { say: 'motivation' } }],
  },
  subscriptions: {
    text: "Audit apps and OTT — cancel what you haven't opened in 30 days. Round up to a no-spend day weekly. Small leaks sink big boats, love.",
    quick: [],
  },
  emergency: {
    text: "Aim for 3 months of essentials in a separate savings account. Start with ₹5,000, then ₹10,000 — progress beats perfection.",
    quick: [],
  },
  goals: {
    text: "Name one goal, amount, and date. Divide by months left — that's your monthly target. Celebrate every 10% milestone so the journey feels alive.",
    quick: [],
  },
  'invest-basics': {
    text: "I'm not a financial advisor, beta — but for beginners: emergency fund first, then explore index funds or PPF/FD for steady growth. Learn before you leap.",
    quick: [],
  },
  motivation: {
    text: "Every payment is a vote for future-you. Progress isn't linear — one slip doesn't erase months of effort. You're building freedom, not just numbers.",
    quick: [],
  },
}

export function financeOpening(profile) {
  const income = profile?.income?.monthly
  if (income > 0) {
    return {
      text: `Your dashboard looks thoughtful, beta. With ₹${Math.round(income).toLocaleString('en-IN')} coming in — ask me about budgeting, goals, or where to trim gently.`,
      quick: OPENING.quick,
    }
  }
  return OPENING
}

export function financeReply({ userText, intent, profile }) {
  if (intent && SAY[intent]) return SAY[intent]

  const t = (userText || '').toLowerCase()
  if (/budget|spend|expense|track/.test(t)) return SAY.budget
  if (/save|saving|goal/.test(t)) return SAY['save-more']
  if (/debt|loan|emi|pay off/.test(t)) return SAY.debt
  if (/invest|sip|mutual|stock/.test(t)) return SAY['invest-basics']
  if (/emergency|buffer/.test(t)) return SAY.emergency

  return {
    text: "Tell me more, love — are you thinking about budgeting, saving toward a goal, or easing debt pressure? I'll meet you right where you are.",
    quick: OPENING.quick,
  }
}
