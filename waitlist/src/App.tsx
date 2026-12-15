import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Sections } from './components/Sections';
import { SignupForm } from './components/SignupForm';
import { useLocale } from './i18n';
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

  if (state === 'checking') return <main className="callback-page"><span className="callback-spinner" aria-hidden="true" /><p role="status">{t('callbackChecking')}</p></main>;

  const success = state === 'confirmed';
  return (
    <main className="callback-page">
      <div className={`callback-card ${success ? 'is-success' : 'is-error'}`}>
        <span className="callback-mark" aria-hidden="true">{success ? '✓' : '!'}</span>
        <p className="eyebrow">LocaMap</p>
        <h1>{t(success ? 'callbackTitle' : 'callbackErrorTitle')}</h1>
        <p>{t(success ? 'callbackText' : 'callbackError')}</p>
        <a className="submit-button callback-button" href="/">{t('backHome')} <span aria-hidden="true">↗</span></a>
      </div>
    </main>
  );
}

export function App() {
  const { locale, setLocale, t } = useLocale();
  const isCallback = window.location.pathname.replace(/\/$/, '') === '/auth/callback';

  useEffect(() => {
    const title = locale === 'fr'
      ? 'LocaMap — Le logement, plus proche de vous'
      : 'LocaMap — Find a place to belong';
    const descriptionText = locale === 'fr'
      ? 'Trouvez votre prochain logement au Rwanda avec LocaMap. Inscrivez-vous pour commencer.'
      : 'Find your next home in Rwanda with LocaMap. Create your account to get started.';
    document.title = title;
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (description) description.content = descriptionText;
    const ogTitle = document.querySelector<HTMLMetaElement>('meta[property="og:title"]');
    if (ogTitle) ogTitle.content = title;
    const ogDescription = document.querySelector<HTMLMetaElement>('meta[property="og:description"]');
    if (ogDescription) ogDescription.content = descriptionText;
  }, [locale]);

  if (isCallback) return <ConfirmationPage t={t} />;

  return (
    <div className="app-shell" id="top">
      <Header locale={locale} setLocale={setLocale} t={t} />
      <main id="main">
        <section className="hero-section" aria-labelledby="hero-title">
          <div className="hero-image" aria-hidden="true">
            <img src="/gisenyi-header.png" alt="" fetchPriority="high" />
          </div>
          <div className="hero-shade" aria-hidden="true" />
          <div className="hero-content">
            <div className="hero-copy">
              <p className="hero-eyebrow"><span className="eyebrow-rule" />{t('heroEyebrow')}</p>
              <h1 id="hero-title">{t('heroTitle')}</h1>
              <p className="hero-description">{t('heroText')}</p>
              <a className="hero-scroll" href="#homes"><span className="scroll-line" />{locale === 'fr' ? 'Découvrez LocaMap' : 'Discover LocaMap'}</a>
            </div>
            <div id="signup" className="signup-panel"><SignupForm locale={locale} t={t} /></div>
          </div>
          <div className="hero-location"><span className="location-dot" />Gisenyi <span>·</span> Lake Kivu</div>
          <div className="hero-index" aria-hidden="true">01 <span /> 04</div>
        </section>
        <Sections locale={locale} t={t} />
      </main>
      <Footer t={t} />
    </div>
  );
}
