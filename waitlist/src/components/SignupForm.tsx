import { useState, type FormEvent } from 'react';
import type { MessageKey } from '../i18n';
import { submitSignup, type SignupIntent } from '../lib/signup';
import { SignupConfigurationError } from '../lib/supabase';
import { IconAlert, IconArrowRight, IconCheck, IconEye, IconEyeOff, IconHome, IconKey, IconMail } from './Icons';

type Props = {
  t: (key: MessageKey, params?: Record<string, string>) => string;
  intent: SignupIntent | null;
  onIntentChange: (intent: SignupIntent) => void;
  onDone?: () => void;
};

type Field = 'fullName' | 'email' | 'password' | 'confirmPassword';
type FormErrors = Partial<Record<Field | 'role' | 'form', MessageKey>>;

export function SignupForm({ t, intent, onIntentChange, onDone }: Props) {
  const [values, setValues] = useState({ fullName: '', email: '', password: '', confirmPassword: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<'confirmation-required' | 'account-ready' | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const validate = () => {
    const next: FormErrors = {};
    if (!values.fullName.trim()) next.fullName = 'errorRequired';
    if (!values.email.trim()) next.email = 'errorRequired';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) next.email = 'errorEmail';
    if (values.password.length < 6) next.password = 'errorPasswordLength';
    if (values.confirmPassword !== values.password) next.confirmPassword = 'errorPasswordMatch';
    if (!intent) next.role = 'errorChooseRole';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const update = (field: Field, value: string) => {
    setValues(current => ({ ...current, [field]: value }));
    setErrors(current => ({ ...current, [field]: undefined, form: undefined }));
  };

  const chooseRole = (next: SignupIntent) => {
    onIntentChange(next);
    setErrors(current => ({ ...current, role: undefined, form: undefined }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting || result || !validate() || !intent) return;
    setSubmitting(true);
    setErrors(current => ({ ...current, form: undefined }));
    try {
      setResult(await submitSignup({ ...values, signupIntent: intent }));
    } catch (error) {
      if (error instanceof SignupConfigurationError) setErrors(current => ({ ...current, form: 'errorConfig' }));
      else if (error instanceof TypeError) setErrors(current => ({ ...current, form: 'errorNetwork' }));
      else if (error && typeof error === 'object' && 'kind' in error) {
        const kind = (error as { kind: string }).kind;
        const key: MessageKey = kind === 'duplicate' ? 'errorDuplicate'
          : kind === 'weak-password' ? 'errorWeakPassword'
            : kind === 'network' ? 'errorNetwork' : 'errorGeneric';
        setErrors(current => ({ ...current, form: key }));
      } else setErrors(current => ({ ...current, form: 'errorGeneric' }));
    } finally {
      setSubmitting(false);
    }
  };

  if (result) {
    const waitingForEmail = result === 'confirmation-required';
    return (
      <section className="signup-card signup-success" aria-live="polite" aria-labelledby="signup-form-title">
        <span className="success-mark" aria-hidden="true">{waitingForEmail ? <IconMail /> : <IconCheck />}</span>
        <h2 id="signup-form-title">{t(waitingForEmail ? 'checkInboxTitle' : 'accountReadyTitle')}</h2>
        <p>{waitingForEmail ? t('checkInbox', { email: values.email.trim() }) : t('accountReady')}</p>
        {onDone && (
          <button type="button" className="text-link" onClick={onDone}>
            {t('dialogDone')}
            <IconArrowRight />
          </button>
        )}
      </section>
    );
  }

  const textField = (
    name: 'fullName' | 'email',
    labelKey: MessageKey,
    placeholderKey: MessageKey,
    type: string,
    autoComplete: string,
    inputMode?: 'email',
  ) => {
    const id = `signup-${name}`;
    const error = errors[name];
    return (
      <div className={`field ${error ? 'has-error' : ''}`.trim()}>
        <label htmlFor={id}>{t(labelKey)}</label>
        <input
          id={id}
          name={name}
          type={type}
          inputMode={inputMode}
          autoComplete={autoComplete}
          placeholder={t(placeholderKey)}
          value={values[name]}
          onChange={event => update(name, event.target.value)}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          required
        />
        {error && <span className="field__message" id={`${id}-error`} role="alert">{t(error)}</span>}
      </div>
    );
  };

  const passwordField = (
    name: 'password' | 'confirmPassword',
    labelKey: MessageKey,
    autoComplete: string,
    visible: boolean,
    onToggle: () => void,
    showKey: MessageKey,
    hideKey: MessageKey,
  ) => {
    const id = `signup-${name}`;
    const error = errors[name];
    const toggleLabel = t(visible ? hideKey : showKey);
    return (
      <div className={`field ${error ? 'has-error' : ''}`.trim()}>
        <label htmlFor={id}>{t(labelKey)}</label>
        <div className="input-wrap">
          <input
            id={id}
            name={name}
            type={visible ? 'text' : 'password'}
            autoComplete={autoComplete}
            placeholder={t('passwordPlaceholder')}
            value={values[name]}
            onChange={event => update(name, event.target.value)}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? `${id}-error` : undefined}
            required
          />
          <button
            type="button"
            className="input-toggle"
            onClick={onToggle}
            aria-label={toggleLabel}
            aria-pressed={visible}
          >
            {visible ? <IconEyeOff /> : <IconEye />}
          </button>
        </div>
        {error && <span className="field__message" id={`${id}-error`} role="alert">{t(error)}</span>}
      </div>
    );
  };

  return (
    <form className="signup-card signup-form" onSubmit={handleSubmit} noValidate aria-labelledby="signup-form-title">
      <div className="signup-form__head">
        <span className="signup-form__eyebrow">
          <span className="signup-form__eyebrow-dot" aria-hidden="true" />
          {t('formEyebrow')}
        </span>
        <h2 id="signup-form-title">{t('formTitle')}</h2>
        <p>{t('formIntro')}</p>
      </div>

      <fieldset className="role-fieldset" aria-describedby={errors.role ? 'signup-role-error' : undefined}>
        <legend>{t('roleLabel')}</legend>
        <div className="role-options" data-selected={intent ?? 'none'}>
          <button
            type="button"
            className={`role-option ${intent === 'tenant' ? 'is-selected' : ''}`.trim()}
            aria-pressed={intent === 'tenant'}
            onClick={() => chooseRole('tenant')}
          >
            <span className="role-option__icon role-option__icon--tenant" aria-hidden="true"><IconHome /></span>
            <span className="role-option__text">
              <strong>{t('tenantRole')}</strong>
              <small>{t('tenantHint')}</small>
            </span>
            <span className="role-option__check" aria-hidden="true"><IconCheck /></span>
          </button>
          <button
            type="button"
            className={`role-option ${intent === 'landlord' ? 'is-selected' : ''}`.trim()}
            aria-pressed={intent === 'landlord'}
            onClick={() => chooseRole('landlord')}
          >
            <span className="role-option__icon role-option__icon--host" aria-hidden="true"><IconKey /></span>
            <span className="role-option__text">
              <strong>{t('landlordRole')}</strong>
              <small>{t('landlordHint')}</small>
            </span>
            <span className="role-option__check" aria-hidden="true"><IconCheck /></span>
          </button>
        </div>
        {errors.role && <span className="field__message" id="signup-role-error" role="alert">{t(errors.role)}</span>}
      </fieldset>

      <div className="form-fields">
        {textField('fullName', 'name', 'namePlaceholder', 'text', 'name')}
        {textField('email', 'email', 'emailPlaceholder', 'email', 'email', 'email')}
        <div className="form-fields__pair">
          {passwordField('password', 'password', 'new-password', showPassword, () => setShowPassword(value => !value), 'showPassword', 'hidePassword')}
          {passwordField('confirmPassword', 'confirmPassword', 'new-password', showConfirmPassword, () => setShowConfirmPassword(value => !value), 'showConfirmPassword', 'hideConfirmPassword')}
        </div>
      </div>

      {errors.form && <p className="form-error" role="alert"><IconAlert />{t(errors.form)}</p>}

      <button className="submit-button" type="submit" disabled={submitting} aria-busy={submitting}>
        {submitting && <span className="spinner" aria-hidden="true" />}
        <span>{submitting ? t('creatingAccount') : t('createAccount')}</span>
        {!submitting && <IconArrowRight />}
      </button>
      <p className="form-footnote">{t('formFootnote')}</p>
    </form>
  );
}
