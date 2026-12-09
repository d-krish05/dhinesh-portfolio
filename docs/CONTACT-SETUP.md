# Contact form setup

The contact form is configured to submit to the Formspree endpoint for this portfolio. It only shows "Message sent" after Formspree returns a successful response. A real inbox delivery test is still required before launch.

## 1. What you have to provide

| Setting | Where | Purpose |
|---|---|---|
| `VITE_CONTACT_ENDPOINT` | `.env.local` (local) or Vercel environment settings | `https://formspree.io/f/xjyrgkrb` |
| `email` | `src/data/contact.js` | Optional public address. The email row appears only when this is set |
| LinkedIn / Instagram URLs | `src/data/socialLinks.js` | Optional. Each link appears only when it has a URL |

`VITE_*` values are **embedded in the public website**. The endpoint URL is not a secret, but an API key, token or
password must never go in a `VITE_*` variable. Secrets belong in a server-side function (section 4).

Vite reads environment variables at build time. After changing `VITE_CONTACT_ENDPOINT` on Vercel or Netlify, redeploy.

## 2. What the site sends and expects

**Request** (`POST`, `Content-Type: application/json`, `Accept: application/json`, no cookies):

```json
{ "name": "Ada Lovelace", "email": "ada@example.com", "subject": "Hello", "message": "…", "_gotcha": "" }
```

Values are trimmed. `_gotcha` is the honeypot and is always empty for real visitors.

**Response**: success means a **2xx** status (200 and 204 both count). Everything else is a failure:

| What happened | What the visitor sees |
|---|---|
| 2xx | "Message sent" (the only way to see it) |
| 429 | "Too many attempts. Please wait a moment and try again." |
| other 3xx / 4xx / 5xx | "The server could not accept your message (error NNN)…" |
| no answer within `form.timeoutMs` (15 s) | "The request took too long…" |
| network, DNS or CORS failure | "Could not reach the server…" |

The form keeps what the visitor typed after any failure, and re-enables the button so they can retry.

**CORS**: because the page and the endpoint are on different origins, the endpoint must answer the browser's preflight
(`OPTIONS`) and send `Access-Control-Allow-Origin` for your site, plus `Access-Control-Allow-Headers: Content-Type, Accept`.
A missing CORS header looks like a network failure to the site.

## 3. Built-in spam and duplicate protection

- **Honeypot**: a hidden field named `_gotcha`. If anything is typed into it the message is not sent.
- **Minimum fill time** (`form.minFillMs`, 2 s): a message submitted sooner after the form appeared gets a friendly "review and press send again" notice.
- **In-flight lock**: while a request is running, clicks, Enter and repeated submits are ignored. The tests confirm a flood of attempts produces one request.
- **Field limits**: name 80, email 254, subject 120, message 2000 characters, enforced in the inputs and validated.

Add server-side protection as well. The browser cannot be trusted on its own:

- Check the `Origin` header, rate-limit per IP, and reject a non-empty `_gotcha`.
- Make the handler tolerant of duplicates. In testing, Chrome **retried a POST by itself** after the connection was reset, so a server can see the same message twice.
- If spam becomes a problem, add a CAPTCHA such as Cloudflare Turnstile (needs a small change to the form).

## 4. Option A: a hosted form service (quickest)

This portfolio is configured for Formspree at `https://formspree.io/f/xjyrgkrb`. The request includes `name`, `email`, `subject`, `message`, `_gotcha`, `_replyto` and `_subject`. Formspree should be configured to notify `dineshsuresh1002@gmail.com`. Verify the recipient address in Formspree, then submit a real test from the deployed site and confirm receipt.

## 5. Option B: your own serverless function (most control)

`docs/examples/contact-function.example.js` is a complete reference handler: CORS, origin check, honeypot, validation
mirroring the form, and sending through an email API, with every secret read from server-side environment variables.
It is **not** part of the build and not deployed. To use it:

1. Copy it to `api/contact.js` (Vercel) or adapt it to your host's function format.
2. Set `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` and `CONTACT_ALLOWED_ORIGIN` as **server** environment variables.
3. Set `VITE_CONTACT_ENDPOINT=https://your-site.example/api/contact` and redeploy.

Its logic was exercised with a stubbed email provider (19 checks). It has **not** been sent to a real email service,
so test it end to end once with your own account before relying on it.

## 6. Try it locally without any service

Run any server that accepts `POST` JSON with CORS (for example a tiny Node script that logs the body and replies 200),
set `VITE_CONTACT_ENDPOINT=http://localhost:PORT/contact`, run `npm run dev`, and submit the form. Make the server answer
500 or stop it to see the error states.

## 7. Checklist before going live

- [ ] `VITE_CONTACT_ENDPOINT=https://formspree.io/f/xjyrgkrb` set in Vercel for Production, Preview and Development as needed
- [ ] Formspree recipient is verified as `dineshsuresh1002@gmail.com`
- [ ] Sent a real test message from the deployed site and received it
- [ ] Error path checked (stop the endpoint or return 500) and shows an error, not success
- [ ] CORS allows only your site's origin
- [ ] Rate limiting and duplicate handling on the server
- [ ] `email` in `src/data/contact.js` set only if you want a public address on the page
