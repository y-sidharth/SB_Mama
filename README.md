# Stress Buster Mama 💛

A warm, **tap-first** companion for stressed students and young adults. Meet *Mama* — a soft,
living, breathing orb that meets you wherever the stress is.

> Design direction: **Golden Hour Sanctuary** — warm cream + peach glow, Fraunces serif + Figtree
> sans, terracotta accents. No purple gradients, no chatbot box, no system fonts.

## Run it

```bash
npm install
npm run dev      # → http://localhost:5173
```

Build for deploy:

```bash
npm run build    # outputs ./dist  (drag to Netlify / `vercel` / any static host)
```

**It runs fully offline-first** — zero API keys needed. Mama, the videos, the verses and the
quizzes all work out of the box so the demo never breaks.

## Optional: go live with real APIs

Copy `.env.example` → `.env` and add either key. Each one upgrades that feature; missing keys
fall back to curated content automatically.

| Key | Powers | Free at |
|-----|--------|---------|
| `VITE_GEMINI_API_KEY` | Mama's live LLM brain | https://ai.google.dev |
| `VITE_YOUTUBE_API_KEY` | Live study-video search | YouTube Data API v3 |

> ⚠️ `VITE_` vars ship to the browser — fine for a hackathon demo. For production, proxy these
> through a serverless function (the `lib/*.js` adapters are the seam to do that).

## What's built

| Screen | Notes |
|--------|-------|
| **Hero / mood select** | The 2-second hook — breathing orb, cascade-in mood chips |
| **Conversation** | Mama + quick-reply pills; mic/keyboard fallback for typing |
| **Focus session** | Tap setup (subject·duration·language), timer ring, real video, mood music, verse-on-tap |
| **Breathe** | Full-screen orb leads paced 4-2-6 breathing (1/3/5 min) |
| **Home / tiles** | Study · Calm · Talk · Habit · Career · Money |
| **Finance** | Steppers + slider, live 50/30/20-style snapshot — no typed fields |
| **Summary** | One shareable card bundling the session |

**Module depth:** Study + Stress (incl. Breathe) are full flows. Habit / Career / Money are
real, routed tiles with genuine responses (stub depth) — never demo a half-broken module.

## Architecture

- **React + Vite + Tailwind + framer-motion + lucide-react**, mobile-first (440px stage).
- `src/data/` — moods, curated content, the local Mama brain (`mamaScript.js`).
- `src/lib/` — `ai` / `youtube` / `scripture` adapters: try live, fall back to local.
- `src/components/MamaOrb.jsx` — the signature breathing, hue-shifting orb.
- `src/App.jsx` — a small, transparent screen state machine (no router needed).

## Responsible AI

Mama says plainly she's a companion, *not* a doctor/therapist/financial advisor; signposts
trusted people / helplines on serious distress; harm-reducing on habits; faith-neutral scripture.
