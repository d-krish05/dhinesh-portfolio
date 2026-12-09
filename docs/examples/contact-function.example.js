// REFERENCE ONLY. This file is documentation. It is NOT part of the site build and is NOT deployed.
//
// A minimal serverless endpoint for the portfolio contact form, written for a Vercel-style Node function
// (copy it to `api/contact.js` in the project root if you choose this route, then adapt it to your host).
// It sends the message with the Resend email API. Check the provider's current API documentation before relying
// on it; the provider, field names and limits can change.
//
// Secrets live ONLY in the host's server-side environment variables, never in a VITE_* variable:
//   RESEND_API_KEY        your email provider's API key
//   CONTACT_TO_EMAIL      where messages are delivered
//   CONTACT_FROM_EMAIL    a sender address verified with your provider
//   CONTACT_ALLOWED_ORIGIN  your site's origin, e.g. https://your-site.example (no trailing slash)

const LIMITS = { name: 80, email: 254, subject: 120, message: 2000 };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const clean = (value) => (typeof value === 'string' ? value.trim() : '');

export default async function handler(req, res) {
  const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL, CONTACT_ALLOWED_ORIGIN } = process.env;

  // Answer the browser's CORS preflight. Without a configured origin the browser blocks the request, and the site
  // shows "Could not reach the server", which is the honest outcome for a half-configured backend.
  if (CONTACT_ALLOWED_ORIGIN) {
    res.setHeader('Access-Control-Allow-Origin', CONTACT_ALLOWED_ORIGIN);
    res.setHeader('Vary', 'Origin');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept');
  }
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed.' });

  if (!RESEND_API_KEY || !CONTACT_TO_EMAIL || !CONTACT_FROM_EMAIL || !CONTACT_ALLOWED_ORIGIN) {
    return res.status(503).json({ error: 'The contact service is not configured.' });
  }
  if (req.headers.origin !== CONTACT_ALLOWED_ORIGIN) return res.status(403).json({ error: 'Origin not allowed.' });

  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch { body = null; }
  }
  if (!body || typeof body !== 'object') return res.status(400).json({ error: 'Invalid request.' });

  // Honeypot: the site never sends a value here, so a filled field means an automated submission.
  if (clean(body._gotcha)) return res.status(400).json({ error: 'Rejected.' });

  const name = clean(body.name);
  const email = clean(body.email);
  const subject = clean(body.subject).replace(/[\r\n]+/g, ' ');
  const message = clean(body.message);
  const valid =
    name.length >= 2 && name.length <= LIMITS.name &&
    EMAIL.test(email) && email.length <= LIMITS.email &&
    subject.length >= 3 && subject.length <= LIMITS.subject &&
    message.length >= 10 && message.length <= LIMITS.message;
  if (!valid) return res.status(400).json({ error: 'Please check the form fields.' });

  let response;
  try {
    response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: CONTACT_FROM_EMAIL,
        to: [CONTACT_TO_EMAIL],
        reply_to: email,
        subject: `[Portfolio] ${subject}`,
        text: `From: ${name} <${email}>\n\n${message}`,
      }),
    });
  } catch {
    return res.status(502).json({ error: 'The email provider could not be reached.' });
  }
  if (!response.ok) return res.status(502).json({ error: 'The email provider rejected the message.' });

  // Add your own rate limiting (per IP) and de-duplication here. Browsers can retry a POST after a connection reset.
  return res.status(200).json({ ok: true });
}
