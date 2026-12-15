/**
 * Contact form handler (Vercel Node serverless function).
 *
 * Env vars:
 *   CONTACT_WEBHOOK_URL   where sanitized submissions are forwarded (JSON POST). Required.
 *   TURNSTILE_SECRET_KEY  Cloudflare Turnstile secret. Required in production;
 *                         verification is skipped only outside production when unset.
 */

const ROLES = ['local-government', 'special-district', 'resident', 'business', 'nonprofit', 'press', 'other'];
const LIMITS = { name: 120, email: 254, organization: 160, message: 5000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

async function readBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  let raw = typeof req.body === 'string' ? req.body : '';
  if (!raw && req.readable) {
    const chunks = [];
    let size = 0;
    for await (const chunk of req) {
      size += chunk.length;
      if (size > 64 * 1024) throw new Error('too_large');
      chunks.push(chunk);
    }
    raw = Buffer.concat(chunks).toString('utf8');
  }
  if (!raw) return {};
  const type = String(req.headers['content-type'] || '');
  if (type.includes('application/json')) return JSON.parse(raw);
  return Object.fromEntries(new URLSearchParams(raw));
}

function clean(value, max) {
  if (typeof value !== 'string') return '';
  // Strip control characters except newline and tab, trim, cap length.
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, max + 1);
}

async function verifyTurnstile(token, ip) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return process.env.VERCEL_ENV !== 'production';
  if (!token) return false;
  const form = new URLSearchParams({ secret, response: token });
  if (ip) form.set('remoteip', ip);
  try {
    const r = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body: form });
    const data = await r.json();
    return data.success === true;
  } catch {
    return false;
  }
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'method_not_allowed' });
  }

  const isFormPost = !String(req.headers['content-type'] || '').includes('application/json');
  const reply = (status, payload) => {
    if (isFormPost) {
      const q = status < 300 ? 'sent=1' : payload.error === 'not_configured' ? 'error=not_configured' : 'error=1';
      res.setHeader('Location', `/contact?${q}`);
      return res.status(303).end();
    }
    return res.status(status).json(payload);
  };

  let body;
  try {
    body = await readBody(req);
  } catch {
    return reply(400, { error: 'invalid_body' });
  }

  // Honeypot: pretend success, drop silently.
  if (typeof body.company_website === 'string' && body.company_website.trim() !== '') {
    return reply(200, { ok: true });
  }

  const data = {
    name: clean(body.name, LIMITS.name),
    email: clean(body.email, LIMITS.email),
    organization: clean(body.organization, LIMITS.organization),
    role: clean(body.role, 40),
    message: clean(body.message, LIMITS.message),
  };
  const consent = body.consent === true || body.consent === 'true' || body.consent === 'on';

  const errors = [];
  if (!data.name) errors.push('name');
  if (!data.email || !EMAIL_RE.test(data.email)) errors.push('email');
  if (!ROLES.includes(data.role)) errors.push('role');
  if (!data.message) errors.push('message');
  if (!consent) errors.push('consent');
  for (const [k, max] of Object.entries(LIMITS)) if (data[k].length > max) errors.push(k);
  if (errors.length) return reply(400, { error: 'invalid', fields: [...new Set(errors)] });

  if (!process.env.TURNSTILE_SECRET_KEY && process.env.VERCEL_ENV === 'production') {
    return reply(503, { error: 'not_configured' });
  }
  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || undefined;
  if (!(await verifyTurnstile(clean(body['cf-turnstile-response'], 2048), ip))) {
    return reply(400, { error: 'verification_failed' });
  }

  const webhook = process.env.CONTACT_WEBHOOK_URL;
  if (!webhook) return reply(503, { error: 'not_configured' });

  try {
    const r = await fetch(webhook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...data, consent: true, source: 'townoracle.ai/contact', submittedAt: new Date().toISOString() }),
    });
    if (!r.ok) return reply(502, { error: 'delivery_failed' });
  } catch {
    return reply(502, { error: 'delivery_failed' });
  }

  return reply(200, { ok: true });
}
