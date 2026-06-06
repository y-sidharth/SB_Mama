// AI adapter — proxy-first with timeout, retry, optional streaming, and explicit errors.
import { mamaOpening, mamaReply, classifyReply } from '../data/mamaScript'
import { stressOpening, stressReply } from './stressBrain'
import { breakFreeOpening, breakFreeReply } from './breakFreeBrain'
import { careerOpening, careerReply } from './careerBrain'
import { financeOpening, financeReply } from './financeBrain'
import {
  buildPlanConfirmation,
  normalizePlanUpdate,
  parseStudyPlanUpdate,
} from './studyPlan'

const AI_PROXY_URL = (import.meta.env.VITE_AI_PROXY_URL || '/api/mama').replace(/\/$/, '')
const ALLOW_OFFLINE = import.meta.env.VITE_ALLOW_OFFLINE_BRAIN === 'true'
const STREAM_ENABLED = import.meta.env.VITE_AI_STREAM === 'true'
const TIMEOUT_MS = Number(import.meta.env.VITE_AI_TIMEOUT_MS) || 35000

export const MAMA_CONNECTION_ERROR =
  "Mama can't connect right now — try again in a moment."

export const MAMA_RATE_LIMIT_ERROR =
  "Mama's a little overwhelmed right now — wait a moment and try again."

const STUDY_OPENING = {
  text:
    "Ready when you are, beta. Pick a subject or tell me what's on your plate — I'll shape a gentle study plan around it. No pressure, just one step.",
  quick: [
    { label: '25-min focus block', action: { say: 'start-25' } },
    { label: 'I have an exam soon', action: { say: 'exam-plan' } },
    { label: 'Help me concentrate', action: { say: 'study-tip' } },
  ],
}

const STUDY_SAY = {
  'start-25': {
    text:
      "Lovely — let's do a 25-minute window. Pick your subject chip above, or tell me what you're studying and I'll tune it for you.",
    quick: [
      { label: 'Make it 45 minutes', action: { say: '45-min' } },
      { label: 'Add breaks every 20 min', action: { say: 'breaks-20' } },
      { label: 'Start session now', action: { go: 'session' } },
    ],
  },
  'exam-plan': {
    text:
      "Exam pressure is real, love. Tell me the subject and how many days you have — I'll help you chunk it into small, doable blocks.",
    quick: [
      { label: 'Physics exam in 3 days', action: { say: 'physics-3d' } },
      { label: '45-min sessions', action: { say: '45-min' } },
      { label: 'Start a session', action: { go: 'session' } },
    ],
  },
  'physics-3d': {
    text:
      "Three days for Physics — we can do two 45-minute blocks today with a break every 20 minutes. You've got this, beta.",
    quick: [
      { label: 'Switch to Hindi', action: { say: 'hindi' } },
      { label: 'Make it 45 minutes', action: { say: '45-min' } },
      { label: 'Start session', action: { go: 'session' } },
    ],
    planUpdate: { subject: 'Physics', minutes: 45, breakEveryMinutes: 20 },
  },
  '45-min': {
    text: "45 minutes it is — long enough to settle in, short enough to stay kind to yourself. I've updated your plan.",
    quick: [
      { label: 'Add breaks every 20 min', action: { say: 'breaks-20' } },
      { label: 'Switch to Hindi', action: { say: 'hindi' } },
      { label: 'Start session', action: { go: 'session' } },
    ],
    planUpdate: { minutes: 45 },
  },
  'breaks-20': {
    text: "Smart — a break every 20 minutes keeps your mind fresh. Plan updated, love.",
    quick: [
      { label: 'Start session', action: { go: 'session' } },
      { label: 'Change subject', action: { say: 'pick-subject' } },
    ],
    planUpdate: { breakEveryMinutes: 20 },
  },
  hindi: {
    text: "Hindi it is, beta — I'll keep my replies in Hindi when you need. Plan updated.",
    quick: [
      { label: 'Start session', action: { go: 'session' } },
      { label: '45-minute session', action: { say: '45-min' } },
    ],
    planUpdate: { language: 'hi' },
  },
  'pick-subject': {
    text: "Tap a subject chip above, or type something like 'switch to Chemistry' — I'll adjust right away.",
    quick: [
      { label: 'Coding session', action: { say: 'coding' } },
      { label: 'Physics session', action: { say: 'physics' } },
    ],
  },
  coding: {
    text: "Coding session locked in — let's build something beautiful, one line at a time.",
    quick: [{ label: 'Start session', action: { go: 'session' } }],
    planUpdate: { subject: 'Coding' },
  },
  physics: {
    text: "Physics it is — formulas feel lighter when we take them one problem at a time.",
    quick: [{ label: 'Start session', action: { go: 'session' } }],
    planUpdate: { subject: 'Physics' },
  },
}

function isRetryable(status) {
  return !status || status === 408 || status === 429 || status >= 500
}

function normalizeResponse(parsed) {
  const reply = parsed.reply || parsed.message
  if (typeof reply !== 'string') throw new Error('bad_shape')

  const route = ['focus', 'breathe', 'finance', 'session'].includes(parsed.route)
    ? parsed.route
    : null

  return {
    text: reply,
    route,
    planUpdate: normalizePlanUpdate(parsed.plan_update),
    suggestions: parsed.suggestions || null,
    quick: (parsed.quick_replies || []).slice(0, 4).map((label) => ({
      label,
      action: mapQuickAction(label, route),
    })),
    offline: false,
    error: false,
  }
}

async function fetchMamaJson(payload, { signal } = {}) {
  const res = await fetch(AI_PROXY_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    signal,
  })

  if (!res.ok) {
    let detail = ''
    try {
      const body = await res.json()
      detail = body?.error || ''
    } catch {
      /* ignore */
    }
    const err = new Error(detail || `proxy ${res.status}`)
    err.status = res.status
    throw err
  }

  const parsed = await res.json()
  if (parsed.error) {
    const err = new Error(parsed.error)
    err.status = parsed.status || 502
    throw err
  }

  return normalizeResponse(parsed)
}

async function fetchMamaStream(payload, { signal, onChunk } = {}) {
  const streamUrl = AI_PROXY_URL.endsWith('/mama')
    ? `${AI_PROXY_URL}/stream`
    : `${AI_PROXY_URL}/stream`

  const res = await fetch(streamUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'text/event-stream' },
    body: JSON.stringify(payload),
    signal,
  })

  if (!res.ok) {
    let detail = ''
    try {
      const body = await res.json()
      detail = body?.error || ''
    } catch {
      /* ignore */
    }
    const err = new Error(detail || `proxy ${res.status}`)
    err.status = res.status
    throw err
  }

  const reader = res.body?.getReader()
  if (!reader) throw new Error('no_stream')

  const decoder = new TextDecoder()
  let buffer = ''
  let finalPayload = null

  while (true) {
    const { done, value } = await reader.read()
    if (done) break
    buffer += decoder.decode(value, { stream: true })
    const lines = buffer.split('\n')
    buffer = lines.pop() || ''

    for (const line of lines) {
      if (!line.startsWith('data: ')) continue
      const data = line.slice(6).trim()
      if (!data || data === '[DONE]') continue
      try {
        const evt = JSON.parse(data)
        if (evt.type === 'chunk' && evt.text && onChunk) onChunk(evt.text)
        if (evt.type === 'done') finalPayload = evt.payload
        if (evt.type === 'error') throw new Error(evt.error || 'stream_error')
      } catch (e) {
        if (e.message === 'stream_error' || e.message?.startsWith('proxy')) throw e
      }
    }
  }

  if (!finalPayload) throw new Error('stream_incomplete')
  return normalizeResponse(finalPayload)
}

async function callProxy(payload, { signal, onChunk } = {}) {
  if (STREAM_ENABLED && onChunk) {
    return fetchMamaStream(payload, { signal, onChunk })
  }
  return fetchMamaJson(payload, { signal })
}

function offlineReply(params) {
  const local = localReply(params)
  return {
    ...local,
    offline: true,
    error: false,
    text: `[Offline mode] ${local.text}`,
  }
}

function connectionError(status) {
  const rateLimited = status === 429
  return {
    text: rateLimited ? MAMA_RATE_LIMIT_ERROR : MAMA_CONNECTION_ERROR,
    route: null,
    planUpdate: null,
    suggestions: null,
    quick: [{ label: 'Try again', action: { say: '__retry__' } }],
    offline: false,
    error: true,
    rateLimited,
  }
}

/** Local scripted opening — no API call (used on chat mount). */
export function getMamaOpening({ mode = 'default', plan, stressType, seed } = {}) {
  const local = localReply({
    mode,
    plan,
    stressType,
    seed,
    history: [],
    userText: null,
    intent: null,
  })
  return {
    ...local,
    planUpdate: local.planUpdate || null,
    offline: false,
    error: false,
    rateLimited: false,
  }
}

export async function askMama({
  intent,
  seed,
  history = [],
  userText,
  context,
  plan,
  mode = 'default',
  stressType,
  onChunk,
}) {
  const payload = { intent, seed, history, userText, context, plan, mode, stressType }

  for (let attempt = 0; attempt < 2; attempt++) {
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), TIMEOUT_MS)

    try {
      const result = await callProxy(payload, { signal: controller.signal, onChunk })
      clearTimeout(timeout)
      return result
    } catch (e) {
      clearTimeout(timeout)
      const retryable = e.name === 'AbortError' || isRetryable(e.status)
      if (attempt === 0 && retryable) {
        if (import.meta.env.DEV) console.warn('[Mama] retrying after:', e.message)
        continue
      }

      if (import.meta.env.DEV) console.warn('[Mama] request failed:', e.message)

      if (ALLOW_OFFLINE) return offlineReply({ intent, seed, userText, plan, mode, stressType, history })
      return connectionError(e.status)
    }
  }

  if (ALLOW_OFFLINE) return offlineReply({ intent, seed, userText, plan, mode, stressType, history })
  return connectionError()
}

export async function checkMamaHealth() {
  try {
    const healthUrl = AI_PROXY_URL.startsWith('http')
      ? AI_PROXY_URL.replace(/\/mama\/?$/, '/health')
      : '/api/health'
    const res = await fetch(healthUrl, { signal: AbortSignal.timeout(5000) })
    if (!res.ok) return { ok: false }
    return res.json()
  } catch {
    return { ok: false }
  }
}

function mapQuickAction(label, route) {
  if (/breathe|breath|calm/i.test(label)) return { go: 'breathe' }
  if (/relief|help|option|show/i.test(label)) return { say: 'show-relief' }
  if (/better|good/i.test(label)) return { say: 'better' }
  if (/budget|money|finance|save/i.test(label)) return { go: 'finance' }
  if (route === 'session' && isSessionLabel(label)) return { go: 'session' }
  if (route && isRouteyLabel(label)) return { go: route }
  return { say: label }
}

function localReply({ intent, seed, userText, plan, mode, stressType, history }) {
  if (mode === 'stress') {
    if (userText && !intent) {
      return stressReply({ userText, stressType: stressType || 'other', history })
    }
    if (intent) {
      return stressReply({ intent, stressType: stressType || 'other', history })
    }
    return stressOpening(stressType || 'other')
  }

  if (mode === 'study') {
    if (userText && !intent) {
      const parsed = parseStudyPlanUpdate(userText, plan)
      if (parsed) {
        const confirm = buildPlanConfirmation(parsed.patch, parsed.merged)
        return {
          text:
            confirm ||
            `Got it, beta — I've tuned your plan. ${parsed.merged.subject}, ${parsed.merged.minutes} min.`,
          planUpdate: parsed.patch,
          quick: [
            { label: 'Start session', action: { go: 'session' } },
            { label: 'Add breaks every 20 min', action: { say: 'breaks-20' } },
            { label: 'Another change', action: { say: 'pick-subject' } },
          ],
        }
      }
      const classified = classifyReply(userText)
      return { ...classified, planUpdate: null }
    }

    if (intent && STUDY_SAY[intent]) {
      const s = STUDY_SAY[intent]
      return {
        text: s.text,
        quick: s.quick,
        planUpdate: s.planUpdate || null,
      }
    }

    if (intent) {
      const r = mamaReply(intent, seed)
      return { ...r, planUpdate: null }
    }

    return { ...STUDY_OPENING, planUpdate: null }
  }

  if (mode === 'break-free') {
    if (userText && !intent) {
      return breakFreeReply({ userText, profile: plan })
    }
    if (intent) {
      return breakFreeReply({ intent, profile: plan })
    }
    return breakFreeOpening(plan)
  }

  if (mode === 'career') {
    if (userText && !intent) {
      return careerReply({ userText, profile: plan })
    }
    if (intent) {
      return careerReply({ intent, profile: plan })
    }
    return careerOpening(plan)
  }

  if (mode === 'finance') {
    if (userText && !intent) {
      return financeReply({ userText, profile: plan })
    }
    if (intent) {
      return financeReply({ intent, profile: plan })
    }
    return financeOpening(plan)
  }

  if (userText && !intent) return { ...classifyReply(userText), planUpdate: null }
  const r = intent ? mamaReply(intent, seed) : mamaOpening(seed)
  return { ...r, planUpdate: null }
}

function isRouteyLabel(label) {
  return /start|begin|focus|breathe|breath|show|open|budget|money|session/i.test(label)
}

function isSessionLabel(label) {
  return /start|begin|session|focus/i.test(label)
}

export function studyOpening() {
  return { ...STUDY_OPENING, planUpdate: null, offline: false, error: false }
}

export function stressHomeOpening() {
  return { ...stressOpening('other'), offline: false, error: false }
}

export function breakFreeHomeOpening(profile) {
  return { ...breakFreeOpening(profile), offline: false, error: false }
}

export function financeHomeOpening(profile) {
  return { ...financeOpening(profile), offline: false, error: false }
}
