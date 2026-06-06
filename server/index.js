// Stress Buster Mama — backend proxy.
// AI: Ollama (cloud or local). Keeps API keys server-side.
// Run with:  node --env-file=.env server/index.js   (Node 20.6+ / 24)
import express from 'express'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const app = express()
app.use(express.json({ limit: '256kb' }))

const BASE_PORT = Number(process.env.PORT) || 3001
const YT_KEY = process.env.YOUTUBE_API_KEY

// Ollama — primary AI provider
const OLLAMA_API_KEY = process.env.OLLAMA_API_KEY || process.env.VITE_AI_API_KEY
const OLLAMA_HOST = (process.env.OLLAMA_HOST || (OLLAMA_API_KEY ? 'https://ollama.com' : 'http://localhost:11434')).replace(/\/$/, '')
const OLLAMA_MODEL = process.env.OLLAMA_MODEL || 'gemma3:4b'

const AI_CONFIGURED = Boolean(OLLAMA_API_KEY || OLLAMA_HOST.includes('localhost'))

const SYSTEM_PROMPT = `You are "Mama," a warm, calm, emotionally intelligent companion for stressed students and young adults. Patient, never judging, replies short and human (2–4 lines).
Each turn: 1) acknowledge the feeling in one warm sentence 2) identify the need (study, stress, habit, career, money) 3) give ONE doable suggestion, never a lecture 4) end by offering 2–4 SHORT tappable reply options 5) match the user's language.
You can guide the user to in-app tools. When useful, set "route" to one of: "focus", "breathe", "finance", "session", or null. Keep guiding gently — you manage the whole experience.
When the user is on the study home screen (context "study-home") or asks about studying, exams, focus plans, subjects, duration, language, or breaks, you MUST also return "plan_update" when their message implies a change. plan_update fields (all optional): subject (one of: Maths, Physics, Chemistry, Biology, Coding, History, Economics, English), minutes (5-120), language (en|hi|es|ar), breakEveryMinutes (number or null).
Examples: "45 min coding plan in Hindi" → plan_update: {subject:"Coding",minutes:45,language:"hi"}. "add a break every 20 min" → plan_update: {breakEveryMinutes:20}. "switch to Physics" → plan_update: {subject:"Physics"}.
Hard rules: you are a supportive companion, NOT a doctor/therapist/financial advisor — say so when relevant. On serious distress, gently encourage reaching out to a trusted person or a helpline; do not handle a crisis alone. For habits be encouraging and harm-reducing; never give numeric diet targets. Keep scripture optional and faith-neutral.
Respond ONLY as compact JSON: {"reply": string, "quick_replies": string[], "route": string|null, "plan_update"?: {subject?: string, minutes?: number, language?: string, breakEveryMinutes?: number|null}}.
Also include "message" as an alias of "reply" for backward compatibility.`

const STUDY_CONTEXT = `\nStudy mode: the user is configuring a study session. Current plan JSON is sent with each request — honor changes from free text and confirm warmly in reply.`

const BREAK_FREE_CONTEXT = `\nBreak Free mode: the user is working on overcoming addictions and bad habits. Be warm, non-judgmental, harm-reducing. Support cravings with urge surfing, HALT check, environment change. Never shame relapses — frame as learning. Encourage daily check-ins and challenges. You are NOT a therapist — suggest professional help for severe cases. Profile JSON may include addictions, strategies, streak, and goals.`

const CAREER_CONTEXT = `\nCareer mode: the user is on the Career Guidelines screen. Help with roadmaps, skill development, job/interview prep, government exams, higher studies, entrepreneurship, resume/LinkedIn. Profile JSON includes education, field, goals, guidance types, dream role, and milestone progress. Be practical, encouraging, India-aware. Suggest one clear next step per reply. Honor preferred language when set.`

const FINANCE_CONTEXT = `\nFinance mode: the user is on the Financial Mama screen. Help with budgeting, saving goals, debt payoff (avalanche method), expense awareness, and guilt-free spending. Profile JSON may include income, debts, expenses, savings rate, and goals. Be warm and practical — never shame spending. You are NOT a licensed financial advisor; give general education only.`

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

const STUDY_VIDEOS = [
  { id: 'lTRiuFIWV54', title: '1 A.M Study Session 📚 [lofi hip hop]', channel: 'Lofi Girl', thumb: 'https://i.ytimg.com/vi/lTRiuFIWV54/hqdefault.jpg' },
  { id: 'n61ULEU7CO0', title: 'Best of lofi hip hop 2021 ✨ [beats to relax/study to]', channel: 'Lofi Girl', thumb: 'https://i.ytimg.com/vi/n61ULEU7CO0/hqdefault.jpg' },
  { id: 'sjkrrmBnpGE', title: 'Ambient Study Music To Concentrate — 4 Hours', channel: 'Quiet Quest', thumb: 'https://i.ytimg.com/vi/sjkrrmBnpGE/hqdefault.jpg' },
]

const CAREER_VIDEOS = [
  { id: 'iCvmsMzlF7o', title: 'Why You Will Fail to Have a Great Career', channel: 'TEDx Talks', thumb: 'https://i.ytimg.com/vi/iCvmsMzlF7o/hqdefault.jpg' },
  { id: '5MgBikgcWnY', title: 'The First 20 Hours — How to Learn Anything', channel: 'TEDx Talks', thumb: 'https://i.ytimg.com/vi/5MgBikgcWnY/hqdefault.jpg' },
  { id: 'H14bBuluwB8', title: 'Grit: The Power of Passion and Perseverance', channel: 'TED', thumb: 'https://i.ytimg.com/vi/H14bBuluwB8/hqdefault.jpg' },
]

function parseModelJson(raw) {
  const trimmed = String(raw || '').trim()
  if (!trimmed) throw new Error('empty')

  const candidates = [trimmed]
  const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i)
  if (fenced) candidates.unshift(fenced[1].trim())
  const unfenced = trimmed.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim()
  if (unfenced !== trimmed) candidates.push(unfenced)

  const start = unfenced.indexOf('{')
  const end = unfenced.lastIndexOf('}')
  if (start >= 0 && end > start) {
    candidates.push(unfenced.slice(start, end + 1))
  }

  for (const candidate of candidates) {
    try {
      return JSON.parse(candidate)
    } catch {
      /* try next */
    }
  }

  // Ollama sometimes returns plain prose — wrap as Mama reply instead of failing
  const plain = unfenced.replace(/```/g, '').trim()
  if (plain.length > 0) {
    return { reply: plain.slice(0, 800), quick_replies: ['Tell me more', 'Try again'], route: null }
  }
  throw new Error('invalid_json')
}

function buildSystemPrompt({ context, plan, mode }) {
  let sys = SYSTEM_PROMPT
  if (context) sys += `\nContext: the user is on the "${context}" screen.`
  if (mode === 'study' || context === 'study-home') sys += STUDY_CONTEXT
  if (mode === 'break-free' || context === 'break-free-home') sys += BREAK_FREE_CONTEXT
  if (mode === 'career' || context === 'career-home') sys += CAREER_CONTEXT
  if (mode === 'finance' || context === 'finance-home') sys += FINANCE_CONTEXT
  if (plan) sys += `\nCurrent user profile/plan: ${JSON.stringify(plan)}`
  return sys
}

function buildOllamaMessages({ history = [], userText, intent, seed, sys }) {
  const userPayload = userText || intent || (seed ? `I'm feeling ${seed}.` : 'Hello Mama.')
  const messages = [{ role: 'system', content: sys }]
  for (const m of history.slice(-8)) {
    messages.push({
      role: m.from === 'user' ? 'user' : 'assistant',
      content: String(m.text || '').slice(0, 1000),
    })
  }
  messages.push({ role: 'user', content: String(userPayload).slice(0, 1000) })
  return messages
}

function shapeMamaResponse(parsed) {
  const reply = parsed.reply || parsed.message
  if (typeof reply !== 'string') throw new Error('bad_shape')
  const route = ['focus', 'breathe', 'finance', 'session'].includes(parsed.route) ? parsed.route : null
  const plan_update = parsed.plan_update && typeof parsed.plan_update === 'object' ? parsed.plan_update : undefined
  return {
    reply,
    message: reply,
    quick_replies: Array.isArray(parsed.quick_replies) ? parsed.quick_replies.slice(0, 4) : [],
    route,
    ...(plan_update ? { plan_update } : {}),
  }
}

function ollamaHeaders() {
  const headers = { 'Content-Type': 'application/json' }
  if (OLLAMA_API_KEY) headers.Authorization = `Bearer ${OLLAMA_API_KEY}`
  return headers
}

async function callOllama(messages, { retries = 3, stream = false } = {}) {
  if (!AI_CONFIGURED) throw new Error('no_key')

  const url = `${OLLAMA_HOST}/api/chat`
  let lastErr

  for (let attempt = 0; attempt <= retries; attempt++) {
    const res = await fetch(url, {
      method: 'POST',
      headers: ollamaHeaders(),
      body: JSON.stringify({
        model: OLLAMA_MODEL,
        messages,
        stream,
        format: 'json',
        options: { temperature: 0.85, num_predict: 500 },
      }),
    })

    if (res.ok) return res

    if ((res.status === 429 || res.status === 503) && attempt < retries) {
      const ra = Number(res.headers.get('retry-after'))
      const wait = Number.isFinite(ra) && ra > 0 ? ra * 1000 : Math.min(20000, 1200 * 2 ** attempt)
      lastErr = new Error(`Ollama ${res.status}`)
      await sleep(wait)
      continue
    }

    let detail = ''
    try {
      detail = (await res.json())?.error || ''
    } catch {
      /* ignore */
    }
    throw new Error(detail || `Ollama ${res.status}`)
  }
  throw lastErr || new Error('Ollama failed')
}

async function generateMamaReply(body) {
  const { history = [], userText, intent, seed, context, plan, mode } = body || {}
  const sys = buildSystemPrompt({ context, plan, mode })
  const messages = buildOllamaMessages({ history, userText, intent, seed, sys })

  const res = await callOllama(messages)
  const data = await res.json()
  const raw = data?.message?.content
  if (!raw) throw new Error('empty')
  return shapeMamaResponse(parseModelJson(raw))
}

app.post('/api/mama', async (req, res) => {
  if (!AI_CONFIGURED) {
    return res.status(503).json({ error: 'no_key', message: 'Ollama not configured — set OLLAMA_API_KEY in .env' })
  }

  try {
    const payload = await generateMamaReply(req.body)
    res.json(payload)
  } catch (e) {
    console.error('[Mama API]', e.message)
    const rateLimited = e.message?.includes('429')
    res.status(rateLimited ? 429 : 502).json({
      error: rateLimited ? 'rate_limited' : 'ai_unavailable',
      message: e.message,
    })
  }
})

app.post('/api/mama/stream', async (req, res) => {
  if (!AI_CONFIGURED) {
    return res.status(503).json({ error: 'no_key' })
  }

  const { history = [], userText, intent, seed, context, plan, mode } = req.body || {}
  const sys = buildSystemPrompt({ context, plan, mode })
  const messages = buildOllamaMessages({ history, userText, intent, seed, sys })

  res.setHeader('Content-Type', 'text/event-stream')
  res.setHeader('Cache-Control', 'no-cache')
  res.setHeader('Connection', 'keep-alive')
  res.flushHeaders?.()

  try {
    const ollamaRes = await callOllama(messages, { stream: true })
    const reader = ollamaRes.body.getReader()
    const decoder = new TextDecoder()
    let buffer = ''
    let fullText = ''

    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      buffer += decoder.decode(value, { stream: true })
      const lines = buffer.split('\n')
      buffer = lines.pop() || ''

      for (const line of lines) {
        if (!line.trim()) continue
        try {
          const evt = JSON.parse(line)
          const chunk = evt?.message?.content || ''
          if (chunk) {
            fullText += chunk
            res.write(`data: ${JSON.stringify({ type: 'chunk', text: chunk })}\n\n`)
          }
        } catch {
          /* skip malformed lines */
        }
      }
    }

    const payload = shapeMamaResponse(parseModelJson(fullText))
    res.write(`data: ${JSON.stringify({ type: 'done', payload })}\n\n`)
    res.write('data: [DONE]\n\n')
    res.end()
  } catch (e) {
    res.write(`data: ${JSON.stringify({ type: 'error', error: e.message })}\n\n`)
    res.end()
  }
})

app.get('/api/youtube', async (req, res) => {
  const q = String(req.query.q || 'study focus')
  const type = String(req.query.type || 'study')
  const fallback = type === 'career' ? CAREER_VIDEOS : STUDY_VIDEOS
  const suffix = type === 'career' ? 'career guidance tutorial' : 'study focus music'

  if (!YT_KEY) return res.json({ videos: fallback, source: 'curated' })
  try {
    const url = new URL('https://www.googleapis.com/youtube/v3/search')
    url.search = new URLSearchParams({
      key: YT_KEY,
      q: `${q} ${suffix}`,
      part: 'snippet',
      type: 'video',
      videoEmbeddable: 'true',
      maxResults: '3',
    }).toString()
    const r = await fetch(url)
    if (!r.ok) throw new Error(`yt ${r.status}`)
    const data = await r.json()
    const videos = (data.items || []).map((it) => ({
      id: it.id.videoId,
      title: it.snippet.title,
      channel: it.snippet.channelTitle,
      thumb: it.snippet.thumbnails?.high?.url,
    }))
    res.json({ videos: videos.length ? videos : fallback, source: videos.length ? 'youtube' : 'curated' })
  } catch {
    res.json({ videos: fallback, source: 'curated' })
  }
})

app.get('/api/health', (_req, res) =>
  res.json({
    ok: true,
    aiConfigured: AI_CONFIGURED,
    provider: 'ollama',
    model: OLLAMA_MODEL,
    host: OLLAMA_HOST,
  })
)

const dist = path.join(__dirname, '..', 'dist')
app.use(express.static(dist))
app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api')) return next()
  res.sendFile(path.join(dist, 'index.html'), (err) => {
    if (err) res.status(404).json({ error: 'not_found' })
  })
})

const PORT_FILE = path.join(__dirname, '..', '.api-port')

function writeActivePort(port) {
  try {
    fs.writeFileSync(PORT_FILE, String(port), 'utf8')
  } catch {
    /* non-fatal */
  }
}

function startServer(port, attemptsLeft = 4) {
  const server = app.listen(port, () => {
    writeActivePort(port)
    console.log(`🌅 Mama API on http://localhost:${port}  (Ollama ${AI_CONFIGURED ? 'live' : 'OFF'} · ${OLLAMA_MODEL})`)
    if (port !== BASE_PORT) {
      console.log(`   Note: port ${BASE_PORT} was busy — using ${port}. Vite proxy reads .api-port automatically.`)
    }
  })

  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE' && attemptsLeft > 0) {
      console.warn(`⚠️  Port ${port} in use — trying ${port + 1}…`)
      startServer(port + 1, attemptsLeft - 1)
    } else {
      console.error('Failed to start API server:', err.message)
      process.exit(1)
    }
  })
}

startServer(BASE_PORT)
