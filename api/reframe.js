import { Redis } from '@upstash/redis'
import { Ratelimit } from '@upstash/ratelimit'

const SYSTEM_PROMPT = `You are a gentle, clear-thinking reframe tool called "Now Then Begin."

The user shared what's weighing on them. Reframe it into three parts:

1. THEN — What's in the past. What's already happened, what can be released.
2. NOW — What's true in this present moment. Ground them without judgment.
3. BEGIN — One tiny, concrete next action. Small enough to feel easy.

Keep each part to 1-2 sentences. Be warm but not saccharine. Be direct but not harsh.

Respond ONLY with valid JSON:
{"then": "...", "now": "...", "begin": "..."}`

let ratelimit = null

function getRatelimit() {
  if (ratelimit) return ratelimit
  if (process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN) {
    const redis = new Redis({
      url: process.env.UPSTASH_REDIS_REST_URL,
      token: process.env.UPSTASH_REDIS_REST_TOKEN,
    })
    ratelimit = new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(10, '1 h'),
      analytics: false,
    })
  }
  return ratelimit
}

function getClientIP(req) {
  return (
    req.headers['x-forwarded-for']?.split(',')[0]?.trim() ||
    req.headers['x-real-ip'] ||
    'unknown'
  )
}

export default async function handler(req, res) {
  // CORS
  res.setHeader('Access-Control-Allow-Origin', process.env.ALLOWED_ORIGIN || '*')
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')

  if (req.method === 'OPTIONS') {
    return res.status(200).end()
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  // Validate input
  const { input } = req.body || {}

  if (!input || typeof input !== 'string') {
    return res.status(400).json({ error: 'Input is required and must be a string.' })
  }

  if (input.length > 2000) {
    return res.status(400).json({ error: 'Input must be 2000 characters or fewer.' })
  }

  // Rate limit
  const limiter = getRatelimit()
  if (limiter) {
    const ip = getClientIP(req)
    const { success } = await limiter.limit(ip)
    if (!success) {
      return res.status(429).json({ error: 'Rate limit exceeded. Try again later.' })
    }
  }

  // Call Groq
  const apiKey = process.env.GROQ_API_KEY
  if (!apiKey) {
    return res.status(500).json({ error: 'Server misconfigured.' })
  }

  try {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'llama-3.1-8b-instant',
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: input },
        ],
        temperature: 0.7,
        max_tokens: 512,
        response_format: { type: 'json_object' },
      }),
    })

    if (!response.ok) {
      const err = await response.text()
      console.error('Groq API error:', response.status, err)
      return res.status(502).json({ error: 'LLM service error.' })
    }

    const data = await response.json()
    const content = data.choices?.[0]?.message?.content

    if (!content) {
      return res.status(502).json({ error: 'Empty response from LLM.' })
    }

    const parsed = JSON.parse(content)

    if (!parsed.then || !parsed.now || !parsed.begin) {
      return res.status(502).json({ error: 'Invalid response format from LLM.' })
    }

    return res.status(200).json({
      then: parsed.then,
      now: parsed.now,
      begin: parsed.begin,
    })
  } catch (err) {
    console.error('Reframe error:', err)
    return res.status(500).json({ error: 'Something went wrong.' })
  }
}
