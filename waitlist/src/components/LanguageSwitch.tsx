import type { Locale } from '../i18n';

type Props = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  label: string;
  className?: string;
};

const locales: Locale[] = ['fr', 'en'];

export function LanguageSwitch({ locale, setLocale, label, className = '' }: Props) {
  return (
    <div className={`lang-switch ${className}`.trim()} role="group" aria-label={label} data-locale={locale}>
      <span className="lang-switch__thumb" aria-hidden="true" />
      {locales.map(code => (
        <button
          key={code}
          type="button"
          className="lang-switch__option"
          onClick={() => setLocale(code)}
          aria-pressed={locale === code}
          lang={code}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
