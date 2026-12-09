import { useCallback, useMemo, useRef, useState } from 'react';
import { ContactError, sendContact } from '../utils/contactApi.js';
import { formatMessage, isHttpUrl, validateAll } from '../utils/validation.js';

const EMPTY = { name: '', email: '', subject: '', message: '', _gotcha: '' };

/**
 * Contact form state machine.
 *   status: 'idle' | 'submitting' | 'success' | 'error' | 'notice'
 * 'success' is set ONLY after the server answered with a 2xx. With no endpoint configured nothing is ever sent
 * and the status becomes 'error' (kind 'unconfigured').
 */
export default function useContactForm({ endpoint, config }) {
  const [values, setValues] = useState(EMPTY);
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [state, setState] = useState({ status: 'idle' });
  const lock = useRef(false); // blocks a second submit while one is in flight (double click, Enter held down)
  const shownAt = useRef(Date.now());

  const errors = useMemo(() => validateAll(values, config), [values, config]);
  const visibleErrors = useMemo(
    () => Object.fromEntries(Object.entries(errors).filter(([name]) => submitted || touched[name])),
    [errors, submitted, touched]
  );

  const onChange = useCallback((name) => (event) => {
    const { value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setState((current) => (current.status === 'error' || current.status === 'notice' ? { status: 'idle' } : current));
  }, []);

  const onBlur = useCallback((name) => () => setTouched((current) => ({ ...current, [name]: true })), []);

  const reset = useCallback(() => {
    setValues(EMPTY);
    setTouched({});
    setSubmitted(false);
    setState({ status: 'idle' });
    shownAt.current = Date.now();
  }, []);

  /** Returns the name of the first invalid field (so the caller can focus it), or null. */
  const submit = (event) => {
    event.preventDefault();
    if (lock.current) return null;

    setSubmitted(true);
    const invalid = Object.keys(config.fields).find((name) => errors[name]);
    if (invalid) {
      setState({ status: 'idle' });
      return invalid;
    }
    if (!isHttpUrl(endpoint)) {
      setState({ status: 'error', kind: 'unconfigured' });
      return null;
    }
    if (values._gotcha) {
      setState({ status: 'error', kind: 'spam' });
      return null;
    }
    if (Date.now() - shownAt.current < config.minFillMs) {
      setState({ status: 'notice', kind: 'tooFast' });
      return null;
    }

    lock.current = true;
    setState({ status: 'submitting' });
    const payload = {
      name: values.name.trim(),
      email: values.email.trim(),
      subject: values.subject.trim(),
      message: values.message.trim(),
      _gotcha: values._gotcha,
    };
    sendContact(endpoint.trim(), payload, { timeoutMs: config.timeoutMs })
      .then(() => {
        setValues(EMPTY);
        setTouched({});
        setSubmitted(false);
        setState({ status: 'success' });
      })
      .catch((error) => {
        const kind = error instanceof ContactError ? error.kind : 'network';
        setState({ status: 'error', kind, httpStatus: error?.status });
      })
      .finally(() => {
        lock.current = false;
      });
    return null;
  };

  const message = (() => {
    if (state.status === 'error') return formatMessage(config.status.errors[state.kind] ?? config.status.errors.network, { status: state.httpStatus });
    if (state.status === 'notice') return config.status.notices[state.kind];
    return '';
  })();

  return {
    values, visibleErrors, invalidCount: Object.keys(errors).length, submitted,
    status: state.status, message, onChange, onBlur, submit, reset,
  };
}
