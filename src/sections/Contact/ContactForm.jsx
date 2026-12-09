import { useEffect, useRef } from 'react';
import { AlertTriangle, Check, Info, Loader2, Send } from 'lucide-react';
import Button from '../../components/common/Button.jsx';
import Field from '../../components/forms/Field.jsx';
import contact from '../../data/contact.js';
import siteConfig from '../../data/siteConfig.js';
import useContactForm from '../../hooks/useContactForm.js';
import { isHttpUrl } from '../../utils/validation.js';

const cfg = contact.form;
const FIELD_NAMES = Object.keys(cfg.fields);

export default function ContactForm({ channels }) {
  const endpoint = siteConfig.integrations.contactEndpoint;
  const configured = isHttpUrl(endpoint);
  const form = useContactForm({ endpoint, config: cfg });
  const refs = useRef({});
  const successRef = useRef(null);
  const sending = form.status === 'submitting';

  // After a real success the form is replaced, so move focus to the confirmation for keyboard and screen-reader users.
  useEffect(() => {
    if (form.status === 'success') successRef.current?.focus();
  }, [form.status]);

  const onSubmit = (event) => {
    const invalid = form.submit(event);
    if (invalid) refs.current[invalid]?.focus();
  };

  if (form.status === 'success') {
    const copy = cfg.status.success;
    return (
      <div role="status" className="rounded-blob border border-line bg-surface p-8 sm:p-12">
        <svg viewBox="0 0 48 48" width="56" height="56" fill="none" aria-hidden="true" className="text-accent">
          <circle cx="24" cy="24" r="22" stroke="currentColor" strokeWidth="2" />
          <path d="M14 25l7 7 13-15" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="anim-draw" />
        </svg>
        <h3 ref={successRef} tabIndex={-1} className="mt-6 font-display text-3xl font-extrabold outline-none sm:text-4xl">{copy.title}</h3>
        <p className="mt-3 max-w-[40ch] text-lg leading-relaxed text-muted">{copy.body}</p>
        <Button variant="secondary" className="mt-8" onClick={form.reset}>{copy.again}</Button>
      </div>
    );
  }

  const unconfigured = cfg.status.unconfigured;
  const altLabels = channels.map((c) => c.label);
  const errorBox = form.status === 'error' || form.status === 'notice';

  return (
    <form onSubmit={onSubmit} noValidate aria-busy={sending} aria-label="Contact form" className="space-y-1">
      {!configured ? (
        <div role="note" data-testid="unconfigured-notice" className="mb-8 flex gap-4 rounded-2xl border border-dashed border-line p-5">
          <Info size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-accent" />
          <div>
            <p className="font-display font-bold">{unconfigured.title}</p>
            <p className="mt-1 text-muted">
              {unconfigured.body}
              {altLabels.length ? ` ${unconfigured.alternatives} ${altLabels.join(', ')}.` : ''}
            </p>
          </div>
        </div>
      ) : null}

      <p className="pb-4 text-sm text-muted">{cfg.allRequired}</p>

      {FIELD_NAMES.map((name, i) => {
        const f = cfg.fields[name];
        const isMessage = name === 'message';
        return (
          <Field
            key={name}
            as={isMessage ? 'textarea' : 'input'}
            id={`contact-${name}`}
            index={String(i + 1).padStart(2, '0')}
            label={f.label}
            name={name}
            value={form.values[name]}
            error={form.visibleErrors[name]}
            hint={isMessage ? `${form.values.message.length} / ${f.max}` : undefined}
            inputRef={(el) => (refs.current[name] = el)}
            readOnly={sending}
            onChange={form.onChange(name)}
            onBlur={form.onBlur(name)}
            placeholder={f.placeholder}
            autoComplete={f.autoComplete}
            maxLength={f.max}
            {...(isMessage ? { rows: f.rows } : { type: name === 'email' ? 'email' : 'text', inputMode: name === 'email' ? 'email' : undefined })}
          />
        );
      })}

      {/* Honeypot: visually hidden, tempting to bots. A filled value is never sent. */}
      <div aria-hidden="true" className="sr-only">
        <label>
          Leave this field empty
          <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" value={form.values._gotcha} onChange={form.onChange('_gotcha')} />
        </label>
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        {form.submitted && form.invalidCount ? `${form.invalidCount} ${form.invalidCount === 1 ? 'field needs' : 'fields need'} attention.` : ''}
      </p>

      {errorBox ? (
        <div
          role={form.status === 'error' ? 'alert' : 'status'}
          data-kind={form.status}
          className={`mb-2 flex gap-3 rounded-2xl border p-4 ${form.status === 'error' ? 'border-danger/60 text-danger' : 'border-line text-fg'}`}
        >
          {form.status === 'error' ? <AlertTriangle size={20} aria-hidden="true" className="mt-0.5 shrink-0" /> : <Info size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-accent" />}
          <p className="font-medium">{form.message}</p>
        </div>
      ) : null}

      <div className="pt-4">
        <Button type="submit" aria-disabled={sending ? 'true' : undefined} className={sending ? 'cursor-progress opacity-80' : ''}>
          {sending ? (
            <>
              <Loader2 size={18} aria-hidden="true" className="animate-spin" />
              {cfg.sending}
            </>
          ) : (
            <>
              {cfg.submit}
              <Send size={18} aria-hidden="true" />
            </>
          )}
        </Button>
        {sending ? <span className="sr-only" role="status">{cfg.sending}</span> : null}
      </div>
    </form>
  );
}
