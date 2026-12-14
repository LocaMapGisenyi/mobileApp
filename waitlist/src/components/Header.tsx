import type { Locale, MessageKey } from '../i18n';

type Props = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: MessageKey) => string;
};

export function Header({ locale, setLocale, t }: Props) {
  return (
    <>
      <a className="skip-link" href="#main">{t('skip')}</a>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="LocaMap — accueil">
          <span className="brand-mark" aria-hidden="true"><span /></span>
          <span className="brand-name">LocaMap<span className="brand-dot">.</span><small>{t('brandTagline')}</small></span>
        </a>
        <nav className="main-nav" aria-label={locale === 'fr' ? 'Navigation principale' : 'Main navigation'}>
          <a href="#homes">{t('navHomes')}</a>
          <a href="#how-it-works">{t('navHow')}</a>
          <a href="#approach">{t('navAbout')}</a>
        </nav>
        <div className="language-switch" role="group" aria-label={t('language')}>
          <button type="button" onClick={() => setLocale('fr')} aria-pressed={locale === 'fr'}>FR</button>
          <span aria-hidden="true">/</span>
          <button type="button" onClick={() => setLocale('en')} aria-pressed={locale === 'en'}>EN</button>
        </div>
      </header>
    </>
  );
}
