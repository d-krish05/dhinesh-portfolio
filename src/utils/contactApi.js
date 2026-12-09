/**
 * Sends the contact message to the configured endpoint and reports what REALLY happened.
 * Success means the server answered with a 2xx status. Anything else throws a ContactError:
 *   kind 'network'     the request could not be made (offline, DNS, CORS, connection reset)
 *   kind 'timeout'     no answer within timeoutMs
 *   kind 'rateLimited' HTTP 429
 *   kind 'http'        any other non-2xx status (status is attached)
 */
export class ContactError extends Error {
  constructor(kind, status) {
    super(`Contact request failed: ${kind}${status ? ` (${status})` : ''}`);
    this.kind = kind;
    this.status = status;
  }
}

export async function sendContact(endpoint, payload, { timeoutMs = 15000, fetchImpl = (...args) => fetch(...args) } = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  let response;
  try {
    response = await fetchImpl(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        ...payload,
        _replyto: payload.email,
        _subject: payload.subject,
      }),
      signal: controller.signal,
      credentials: 'omit',
    });
  } catch (error) {
    throw new ContactError(error?.name === 'AbortError' ? 'timeout' : 'network');
  } finally {
    clearTimeout(timer);
  }
  if (!response.ok) throw new ContactError(response.status === 429 ? 'rateLimited' : 'http', response.status);
  return { status: response.status };
}
