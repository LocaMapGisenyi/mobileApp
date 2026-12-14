import { useState, type FormEvent } from 'react';
import type { Locale, MessageKey } from '../i18n';
import { SignupConfigurationError } from '../lib/supabase';
import { submitSignup, type SignupIntent } from '../lib/signup';

type Props = {
  locale: Locale;
  t: (key: MessageKey, params?: Record<string, string>) => string;
};

type Field = 'fullName' | 'email' | 'password' | 'confirmPassword';
type FormErrors = Partial<Record<Field | 'role' | 'form', string>>;

export function SignupForm({ locale, t }: Props) {
  const [intent, setIntent] = useState<SignupIntent | null>(null);
  const [values, setValues] = useState({ fullName: '', email: '', password: '', confirmPassword: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<'confirmation-required' | 'account-ready' | null>(null);

  const validate = () => {
    const next: FormErrors = {};
    if (!values.fullName.trim()) next.fullName = t('errorRequired');
    if (!values.email.trim()) next.email = t('errorRequired');
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) next.email = t('errorEmail');
    if (values.password.length < 6) next.password = t('errorPasswordLength');
    if (values.confirmPassword !== values.password) next.confirmPassword = t('errorPasswordMatch');
    if (!intent) next.role = t('errorChooseRole');
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const update = (field: Field, value: string) => {
    setValues(current => ({ ...current, [field]: value }));
    setErrors(current => ({ ...current, [field]: undefined, form: undefined }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting || result || !validate() || !intent) return;
    setSubmitting(true);
    setErrors(current => ({ ...current, form: undefined }));
    try {
      setResult(await submitSignup({ ...values, signupIntent: intent }));
    } catch (error) {
      if (error instanceof SignupConfigurationError) setErrors(current => ({ ...current, form: t('errorConfig') }));
      else if (error instanceof TypeError) setErrors(current => ({ ...current, form: t('errorNetwork') }));
      else if (error && typeof error === 'object' && 'kind' in error) {
        const kind = (error as { kind: string }).kind;
        const key: MessageKey = kind === 'duplicate' ? 'errorDuplicate'
          : kind === 'weak-password' ? 'errorWeakPassword'
            : kind === 'network' ? 'errorNetwork' : 'errorGeneric';
        setErrors(current => ({ ...current, form: t(key) }));
      } else setErrors(current => ({ ...current, form: t('errorGeneric') }));
    } finally {
      setSubmitting(false);
    }
  };

  if (result) {
    const waitingForEmail = result === 'confirmation-required';
    return (
      <section className="signup-success" aria-live="polite" aria-labelledby="signup-result-title">
        <span className="success-icon" aria-hidden="true">✓</span>
        <p className="form-eyebrow">{waitingForEmail ? '✦' : '✓'} {t('formEyebrow')}</p>
        <h2 id="signup-result-title">{t(waitingForEmail ? 'checkInboxTitle' : 'accountReadyTitle')}</h2>
        <p>{waitingForEmail ? t('checkInbox', { email: values.email.trim() }) : t('accountReady')}</p>
        <a className="text-link" href="#top">{t('backHome')} <span aria-hidden="true">↗</span></a>
      </section>
    );
  }

  const field = (name: Field, labelKey: MessageKey, placeholderKey: MessageKey, type: string, autoComplete: string) => {
    const id = `signup-${name}`;
    const error = errors[name];
    return (
      <div className={`field ${error ? 'field-error' : ''}`}>
        <label htmlFor={id}>{t(labelKey)}</label>
        <input
          id={id}
          name={name}
          type={type}
          autoComplete={autoComplete}
          placeholder={t(placeholderKey)}
          value={values[name]}
          onChange={event => update(name, event.target.value)}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          required
        />
        {error && <span className="field-message" id={`${id}-error`}>{error}</span>}
      </div>
    );
  };

  return (
    <form className="signup-form" onSubmit={handleSubmit} noValidate>
      <p className="form-eyebrow"><span aria-hidden="true">✦</span> {t('formEyebrow')}</p>
      <h2>{t('formTitle')}</h2>
      <p className="form-intro">{t('formIntro')}</p>

      <fieldset className="role-fieldset">
        <legend>{t('roleLabel')}</legend>
        <div className="role-options">
          <button type="button" className={`role-option ${intent === 'tenant' ? 'selected' : ''}`} aria-pressed={intent === 'tenant'} onClick={() => { setIntent('tenant'); setErrors(current => ({ ...current, role: undefined })); }}>
            <span className="role-icon tenant-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-6v-7h-4v7H4a1 1 0 0 1-1-1z" /><path d="M8 11h.01M16 11h.01" /></svg></span>
            <span><strong>{t('tenantRole')}</strong><small>{t('tenantHint')}</small></span>
            <span className="role-check" aria-hidden="true">{intent === 'tenant' ? '✓' : ''}</span>
          </button>
          <button type="button" className={`role-option ${intent === 'landlord' ? 'selected' : ''}`} aria-pressed={intent === 'landlord'} onClick={() => { setIntent('landlord'); setErrors(current => ({ ...current, role: undefined })); }}>
            <span className="role-icon host-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 20V8l8-5 8 5v12M2 20h20M8 11h2m4 0h2m-8 4h2m4 0h2m-5 5v-4h2v4" /></svg></span>
            <span><strong>{t('landlordRole')}</strong><small>{t('landlordHint')}</small></span>
            <span className="role-check" aria-hidden="true">{intent === 'landlord' ? '✓' : ''}</span>
          </button>
        </div>
        {errors.role && <span className="field-message" role="alert">{errors.role}</span>}
      </fieldset>

      <div className="form-fields">
        {field('fullName', 'name', 'namePlaceholder', 'text', 'name')}
        {field('email', 'email', 'emailPlaceholder', 'email', 'email')}
        <div className="form-fields-pair">
          {field('password', 'password', 'passwordPlaceholder', 'password', 'new-password')}
          {field('confirmPassword', 'confirmPassword', 'passwordPlaceholder', 'password', 'new-password')}
        </div>
      </div>

      {errors.form && <p className="form-error" role="alert">{errors.form}</p>}
      <button className="submit-button" type="submit" disabled={submitting} aria-busy={submitting}>
        {submitting ? t('creatingAccount') : t('createAccount')}
        {!submitting && <span aria-hidden="true">↗</span>}
      </button>
      <p className="form-footnote">{locale === 'fr' ? 'Simple. Gratuit. À votre rythme.' : 'Simple. Free. On your terms.'}</p>
    </form>
  );
}
