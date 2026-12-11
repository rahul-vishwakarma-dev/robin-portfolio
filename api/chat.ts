import type { VercelRequest, VercelResponse } from '@vercel/node';

// Proxy for the portfolio assistant. The browser builds the prompt and tools
// (src/lib/assistant.ts); this function only adds the Groq key, which must
// never ship in the client bundle. Set GROQ_API_KEY in the Vercel project.

const GROQ_URL = 'https://api.groq.com/openai/v1/chat/completions';
const MODEL = process.env.GROQ_MODEL || 'openai/gpt-oss-120b';
const MAX_MESSAGES = 30;
const MAX_TOKENS = 800;

// This site's Vercel URLs, localhost, plus any custom domains in ALLOWED_ORIGINS (comma-separated).
const extra = (process.env.ALLOWED_ORIGINS || '').split(',').map((s) => s.trim()).filter(Boolean);
const isAllowed = (origin: string) =>
  /^https:\/\/robin[a-z0-9-]*\.vercel\.app$/.test(origin) || /^http:\/\/localhost(:\d+)?$/.test(origin) || extra.includes(origin);

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const origin = req.headers.origin;
  if (origin && !isAllowed(origin)) return res.status(403).json({ error: 'Origin not allowed' });
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) return res.status(503).json({ error: 'GROQ_API_KEY not configured' });

  const { messages, tools, tool_choice, temperature } = req.body ?? {};
  if (!Array.isArray(messages) || messages.length === 0) return res.status(400).json({ error: 'messages array is required' });

  const body: Record<string, unknown> = {
    model: MODEL,
    messages: messages.slice(-MAX_MESSAGES),
    temperature: typeof temperature === 'number' ? temperature : 0.5,
    max_tokens: MAX_TOKENS,
  };
  if (Array.isArray(tools)) {
    body.tools = tools;
    if (tool_choice) body.tool_choice = tool_choice;
  }

  try {
    const r = await fetch(GROQ_URL, {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const text = await r.text();
    if (!r.ok) console.error('Groq error', r.status, text.slice(0, 300));
    res.status(r.status).setHeader('Content-Type', 'application/json');
    return res.send(text);
  } catch (e) {
    console.error('Chat proxy error', e instanceof Error ? e.message : e);
    return res.status(502).json({ error: 'AI service unreachable' });
  }
}
