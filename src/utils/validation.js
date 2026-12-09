// Pure validation helpers. Messages and limits come from src/data/contact.js, so nothing is hardcoded here.

const EMAIL_PATTERN =
  /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)+$/;

export function isValidEmail(value) {
  if (typeof value !== 'string' || value.length > 254) return false;
  if (!EMAIL_PATTERN.test(value)) return false;
  const [local, domain] = value.split('@');
  if (local.startsWith('.') || local.endsWith('.') || local.includes('..')) return false;
  const tld = domain.split('.').pop();
  return tld.length >= 2 && /^[A-Za-z]+$/.test(tld);
}

export const isHttpUrl = (value) => {
  if (typeof value !== 'string' || !value.trim()) return false;
  try {
    const { protocol } = new URL(value.trim());
    return protocol === 'https:' || protocol === 'http:';
  } catch {
    return false;
  }
};

const fill = (text, vars = {}) => text.replace(/\{(\w+)\}/g, (_, key) => String(vars[key] ?? ''));

/** Returns '' when valid, otherwise the message to show for that field. */
export function validateField(name, rawValue, formConfig) {
  const rules = formConfig.fields[name];
  const messages = formConfig.messages;
  const value = (rawValue ?? '').trim();

  if (!value) return messages.required[name];
  if (name === 'email' && !isValidEmail(value)) return messages.emailInvalid;
  if (rules.min && value.length < rules.min) return fill(messages.tooShort[name], { min: rules.min });
  if (rules.max && value.length > rules.max) return fill(messages.tooLong, { max: rules.max });
  return '';
}

/** Returns an object of { field: message } for every invalid field (empty object when the form is valid). */
export function validateAll(values, formConfig) {
  const errors = {};
  Object.keys(formConfig.fields).forEach((name) => {
    const message = validateField(name, values[name], formConfig);
    if (message) errors[name] = message;
  });
  return errors;
}

export { fill as formatMessage };
