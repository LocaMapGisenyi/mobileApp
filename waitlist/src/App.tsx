import { useCallback, useEffect, useState, type CSSProperties } from 'react';
import { Brand } from './components/Brand';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { IconAlert, IconArrowDown, IconArrowRight, IconCheck, IconMail, IconPin } from './components/Icons';
import { Media } from './components/Media';
import { Sections } from './components/Sections';
import { SignupDialog } from './components/SignupDialog';
import { useLocale } from './i18n';
import type { SignupIntent } from './lib/signup';
import { getSupabaseClient } from './lib/supabase';

type CallbackState = 'checking' | 'confirmed' | 'error';

function ConfirmationPage({ t }: { t: ReturnType<typeof useLocale>['t'] }) {
  const [state, setState] = useState<CallbackState>('checking');

  useEffect(() => {
    let active = true;
    const verify = async () => {
      const query = new URLSearchParams(window.location.search);
      const fragment = new URLSearchParams(window.location.hash.replace(/^#/, ''));
      const authError = query.get('error_description') ?? fragment.get('error_description');
      if (authError) {
        if (active) setState('error');
        return;
      }

      try {
        const { data, error } = await getSupabaseClient().auth.getSession();
        if (active) setState(!error && data.session ? 'confirmed' : 'error');
      } catch {
        if (active) setState('error');
      }
    };
    void verify();
    return () => { active = false; };
  }, []);

  if (state === 'checking') {
    return (
      <main className="callback-page">
        <div className="callback-shell">
          <Brand href="/" ariaLabel={t('brandHome')} />
          <div className="callback-card callback-card--checking" role="status">
            <span className="callback-spinner" aria-hidden="true" />
            <p>{t('callbackChecking')}</p>
          </div>
        </div>
      </main>
    );
  }

  const success = state === 'confirmed';
  return (
    <main className="callback-page">
      <div className="callback-shell">
        <Brand href="/" ariaLabel={t('brandHome')} />
        <div className={`callback-card ${success ? 'is-success' : 'is-error'}`.trim()}>
          <span className="callback-mark" aria-hidden="true">{success ? <IconCheck /> : <IconAlert />}</span>
          <h1>{t(success ? 'callbackTitle' : 'callbackErrorTitle')}</h1>
          <p>{t(success ? 'callbackText' : 'callbackError')}</p>
          <a className="button button--primary callback-button" href="/">
            {t('backHome')}
            <IconArrowRight />
          </a>
        </div>
      </div>
    </main>
  );
}

export function App() {
  const { locale, setLocale, t } = useLocale();
  const [intent, setIntent] = useState<SignupIntent | null>(null);
  const [signupOpen, setSignupOpen] = useState(false);
  const isCallback = window.location.pathname.replace(/\/$/, '') === '/auth/callback';

  const openSignup = useCallback((next?: SignupIntent) => {
    if (next) setIntent(next);
    setSignupOpen(true);
  }, []);

  const closeSignup = useCallback(() => setSignupOpen(false), []);

  useEffect(() => {
    const title = locale === 'fr'
      ? 'LocaMap — Bientôt à Gisenyi'
      : 'LocaMap — Coming soon to Gisenyi';
    const descriptionText = locale === 'fr'
      ? 'LocaMap arrive bientôt à Gisenyi, au bord du lac Kivu. Créez votre compte gratuitement pour être informé dès le lancement.'
      : 'LocaMap is coming soon to Gisenyi, by Lake Kivu. Create your free account to be notified at launch.';
    document.title = title;
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (description) description.content = descriptionText;
    const ogTitle = document.querySelector<HTMLMetaElement>('meta[property="og:title"]');
    if (ogTitle) ogTitle.content = title;
    const ogDescription = document.querySelector<HTMLMetaElement>('meta[property="og:description"]');
    if (ogDescription) ogDescription.content = descriptionText;
    const ogLocale = document.querySelector<HTMLMetaElement>('meta[property="og:locale"]');
    if (ogLocale) ogLocale.content = locale === 'fr' ? 'fr_FR' : 'en_US';
  }, [locale]);

  useEffect(() => {
    if (isCallback) return;
    const id = decodeURIComponent(window.location.hash.replace(/^#/, ''));
    if (!id || id === 'top') return;
    const frame = window.requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ block: 'start', behavior: 'instant' });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [isCallback]);

  if (isCallback) return <ConfirmationPage t={t} />;

  const heroLines = t('heroTitle').split('\n');

  return (
    <div className="app-shell" id="top">
      <Header locale={locale} setLocale={setLocale} t={t} onOpenSignup={() => openSignup()} />
      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero__stage">
            <div className="hero__media">
              <Media
                src="/images/hero-gisenyi.webp"
                alt={t('heroImageAlt')}
                loading="eager"
                fetchPriority="high"
              />
            </div>
            <div className="hero__scrim" aria-hidden="true" />

            <div className="hero__content">
              <div className="hero__copy">
                <div className="hero__meta">
                  <span className="hero__status">
                    <span className="hero__status-dot" aria-hidden="true" />
                    {t('heroStatus')}
                  </span>
                  <span className="hero__location">
                    <IconPin />
                    {t('heroLocation')}
                  </span>
                </div>

                <h1 id="hero-title">
                  {heroLines.map((line, index) => (
                    <span
                      className="hero__line"
                      key={`${line}-${index}`}
                      style={{ '--line-index': index } as CSSProperties}
                    >
                      <span className={`hero__line-inner ${index === heroLines.length - 1 && heroLines.length > 1 ? 'hero__line-inner--accent' : ''}`.trim()}>
                        {line}
                      </span>
                    </span>
                  ))}
                </h1>

                <p className="hero__text">{t('heroText')}</p>

                <div className="hero__actions">
                  <button
                    type="button"
                    className="button button--primary button--large"
                    onClick={() => openSignup()}
                    aria-haspopup="dialog"
                  >
                    {t('createAccount')}
                    <IconArrowRight />
                  </button>
                  <a className="hero__scroll" href="#homes">
                    {t('heroScroll')}
                    <IconArrowDown />
                  </a>
                </div>

                <p className="hero__note">
                  <IconMail />
                  {t('heroNote')}
                </p>
              </div>
            </div>
          </div>
        </section>

        <Sections t={t} onOpenSignup={openSignup} />
      </main>
      <Footer t={t} />
      <SignupDialog
        open={signupOpen}
        onClose={closeSignup}
        t={t}
        intent={intent}
        onIntentChange={setIntent}
      />
    </div>
  );
}
