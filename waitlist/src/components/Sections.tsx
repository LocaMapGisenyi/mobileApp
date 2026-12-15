import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { MessageKey } from '../i18n';
import type { SignupIntent } from '../lib/signup';
import {
  BrandMark,
  IconArrowLeft,
  IconArrowRight,
  IconCalendarCheck,
  IconChat,
  IconCompass,
  IconHome,
  IconKey,
  IconShieldCheck,
  IconTag,
  IconUserPlus,
} from './Icons';
import { Media } from './Media';

type T = (key: MessageKey) => string;

type Props = {
  t: T;
  onOpenSignup: (intent?: SignupIntent) => void;
};

type Hood = {
  src: string;
  nameKey: MessageKey;
  textKey: MessageKey;
  altKey: MessageKey;
};

const hoods: Hood[] = [
  {
    src: '/images/hood-lake.webp',
    nameKey: 'hoodLakeName',
    textKey: 'hoodLakeText',
    altKey: 'hoodLakeAlt',
  },
  {
    src: '/images/hood-centre.webp',
    nameKey: 'hoodCentreName',
    textKey: 'hoodCentreText',
    altKey: 'hoodCentreAlt',
  },
  {
    src: '/images/hood-hills.webp',
    nameKey: 'hoodHillsName',
    textKey: 'hoodHillsText',
    altKey: 'hoodHillsAlt',
  },
  {
    src: '/images/hood-nyamyumba.webp',
    nameKey: 'hoodNyamyumbaName',
    textKey: 'hoodNyamyumbaText',
    altKey: 'hoodNyamyumbaAlt',
  },
];

export function Sections({ t, onOpenSignup }: Props) {
  return (
    <>
      <Paths t={t} onOpenSignup={onOpenSignup} />
      <Neighborhoods t={t} onOpenSignup={onOpenSignup} />
      <Steps t={t} />
      <Trust t={t} onOpenSignup={onOpenSignup} />
      <Closing t={t} onOpenSignup={onOpenSignup} />
    </>
  );
}

function Paths({ t, onOpenSignup }: { t: T; onOpenSignup: (intent: SignupIntent) => void }) {
  return (
    <section className="section paths" id="homes" aria-labelledby="paths-title">
      <div className="container">
        <div className="section-head paths__head">
          <div className="section-head__copy">
            <h2 id="paths-title">{t('benefitsTitle')}</h2>
            <p>{t('benefitsText')}</p>
          </div>
        </div>

        <div className="path-grid">
          <article className="path-card path-card--tenant">
            <div className="path-card__media">
              <Media src="/images/path-tenant.webp" alt={t('pathTenantAlt')} />
              <span className="path-card__tag">
                <span className="path-card__dot" aria-hidden="true" />
                {t('pathTenantBadge')}
              </span>
            </div>
            <div className="path-card__body">
              <div className="path-card__title-row">
                <span className="path-card__icon" aria-hidden="true"><IconHome /></span>
                <h3>{t('tenantBenefitTitle')}</h3>
              </div>
              <p>{t('tenantBenefitText')}</p>
              <button
                type="button"
                className="path-card__cta"
                onClick={() => onOpenSignup('tenant')}
                aria-haspopup="dialog"
              >
                {t('tenantCta')}
                <span className="icon-circle" aria-hidden="true"><IconArrowRight /></span>
              </button>
            </div>
          </article>

          <article className="path-card path-card--host">
            <div className="path-card__media">
              <Media src="/images/path-host.webp" alt={t('pathHostAlt')} />
              <span className="path-card__tag">
                <span className="path-card__dot path-card__dot--host" aria-hidden="true" />
                {t('pathHostBadge')}
              </span>
            </div>
            <div className="path-card__body">
              <div className="path-card__title-row">
                <span className="path-card__icon" aria-hidden="true"><IconKey /></span>
                <h3>{t('landlordBenefitTitle')}</h3>
              </div>
              <p>{t('landlordBenefitText')}</p>
              <button
                type="button"
                className="path-card__cta"
                onClick={() => onOpenSignup('landlord')}
                aria-haspopup="dialog"
              >
                {t('landlordCta')}
                <span className="icon-circle" aria-hidden="true"><IconArrowRight /></span>
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

function Neighborhoods({ t, onOpenSignup }: { t: T; onOpenSignup: () => void }) {
  const railRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const update = () => {
      setCanPrev(rail.scrollLeft > 4);
      setCanNext(rail.scrollLeft + rail.clientWidth < rail.scrollWidth - 4);
      const max = rail.scrollWidth - rail.clientWidth;
      const progress = max > 0 ? Math.min(1, Math.max(0, rail.scrollLeft / max)) : 1;
      sectionRef.current?.style.setProperty('--rail-progress', progress.toFixed(4));
    };
    update();
    rail.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      rail.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  const scrollRail = (direction: 1 | -1) => {
    const rail = railRef.current;
    if (!rail) return;
    const card = rail.querySelector<HTMLElement>('.rail-card');
    const step = (card ? card.offsetWidth : 300) + 18;
    const perView = Math.max(1, Math.floor(rail.clientWidth / step));
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    rail.scrollBy({
      left: direction * step * Math.max(1, perView - 1),
      behavior: reduce ? 'auto' : 'smooth',
    });
  };

  return (
    <section className="section neighborhoods" id="gisenyi" aria-labelledby="gisenyi-title" ref={sectionRef}>
      <div className="container">
        <div className="section-head section-head--split neighborhoods__head">
          <div className="section-head__copy">
            <h2 id="gisenyi-title">{t('gisenyiTitle')}</h2>
            <p>{t('gisenyiText')}</p>
          </div>
          <div className="rail-controls">
            <button
              type="button"
              className="rail-button"
              onClick={() => scrollRail(-1)}
              disabled={!canPrev}
              aria-label={t('gisenyiPrev')}
            >
              <IconArrowLeft />
            </button>
            <button
              type="button"
              className="rail-button"
              onClick={() => scrollRail(1)}
              disabled={!canNext}
              aria-label={t('gisenyiNext')}
            >
              <IconArrowRight />
            </button>
          </div>
        </div>
      </div>

      <div className="rail-wrap">
        <div className="rail" ref={railRef} tabIndex={0} role="region" aria-label={t('gisenyiTitle')}>
          {hoods.map(hood => (
            <article className="rail-card" key={hood.nameKey}>
              <div className="rail-card__media">
                <Media src={hood.src} alt={t(hood.altKey)} />
              </div>
              <div className="rail-card__shade" aria-hidden="true" />
              <div className="rail-card__body">
                <h3>{t(hood.nameKey)}</h3>
                <p>{t(hood.textKey)}</p>
              </div>
            </article>
          ))}

          <article className="rail-card rail-card--cta">
            <BrandMark className="rail-cta__mark" ringColor="var(--orange)" />
            <div className="rail-cta__body">
              <h3>{t('railCtaTitle')}</h3>
              <p>{t('railCtaText')}</p>
            </div>
            <button
              type="button"
              className="rail-cta__link"
              onClick={onOpenSignup}
              aria-haspopup="dialog"
            >
              {t('railCtaButton')}
              <span className="icon-circle" aria-hidden="true"><IconArrowRight /></span>
            </button>
          </article>
        </div>

        <div className="container">
          <div className="rail-progress" aria-hidden="true">
            <span className="rail-progress__fill" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Steps({ t }: { t: T }) {
  const flowRef = useRef<HTMLDivElement>(null);
  const steps: { titleKey: MessageKey; textKey: MessageKey; icon: ReactNode }[] = [
    { titleKey: 'stepOneTitle', textKey: 'stepOneText', icon: <IconUserPlus /> },
    { titleKey: 'stepTwoTitle', textKey: 'stepTwoText', icon: <IconCompass /> },
    { titleKey: 'stepThreeTitle', textKey: 'stepThreeText', icon: <IconCalendarCheck /> },
  ];

  useEffect(() => {
    const flow = flowRef.current;
    if (!flow) return;
    const update = () => {
      const markers = flow.querySelectorAll<HTMLElement>('.step__marker');
      const first = markers[0];
      const last = markers[markers.length - 1];
      if (!first || !last) return;
      const flowRect = flow.getBoundingClientRect();
      const firstRect = first.getBoundingClientRect();
      const lastRect = last.getBoundingClientRect();
      const x = firstRect.left + firstRect.width / 2 - flowRect.left;
      const top = firstRect.top + firstRect.height / 2 - flowRect.top;
      const bottom = lastRect.top + lastRect.height / 2 - flowRect.top;
      flow.style.setProperty('--steps-line-x', `${x}px`);
      flow.style.setProperty('--steps-line-top', `${top}px`);
      flow.style.setProperty('--steps-line-length', `${Math.max(0, bottom - top)}px`);
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(flow);
    void document.fonts.ready.then(update);
    return () => observer.disconnect();
  }, [t]);

  return (
    <section className="section steps-section" id="how-it-works" aria-labelledby="steps-title">
      <div className="container">
        <div className="steps-panel">
          <div className="steps-intro">
            <h2 id="steps-title">{t('howTitle')}</h2>
            <p>{t('howText')}</p>
          </div>
          <div className="steps-flow" ref={flowRef}>
            <span className="steps-line" aria-hidden="true">
              <span className="steps-line__fill" />
            </span>
            <ol className="steps-list">
              {steps.map((step, index) => (
                <li className="step" key={step.titleKey}>
                  <span className="step__marker" aria-hidden="true">
                    <span className="step__number">{String(index + 1).padStart(2, '0')}</span>
                  </span>
                  <div className="step__content">
                    <h3>
                      <span className="step__icon" aria-hidden="true">{step.icon}</span>
                      {t(step.titleKey)}
                    </h3>
                    <p>{t(step.textKey)}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

function Trust({ t, onOpenSignup }: { t: T; onOpenSignup: () => void }) {
  return (
    <section className="section trust-section" id="approach" aria-labelledby="approach-title">
      <div className="container">
        <div className="trust-grid">
          <div className="trust-media">
            <div className="trust-photo">
              <Media src="/images/approach-gisenyi.webp" alt={t('trustAlt')} />
            </div>
            <div className="trust-chip">
              <span className="trust-chip__icon" aria-hidden="true"><IconTag /></span>
              <div className="trust-chip__copy">
                <strong>{t('trustChipTitle')}</strong>
                <span>{t('trustChipText')}</span>
              </div>
            </div>
          </div>

          <div className="trust-copy">
            <h2 id="approach-title">{t('trustTitle')}</h2>
            <p>{t('trustText')}</p>
            <ul className="trust-list">
              <li>
                <span className="trust-list__icon" aria-hidden="true"><IconShieldCheck /></span>
                <span>{t('trustPointOne')}</span>
              </li>
              <li>
                <span className="trust-list__icon" aria-hidden="true"><IconChat /></span>
                <span>{t('trustPointTwo')}</span>
              </li>
              <li>
                <span className="trust-list__icon" aria-hidden="true"><IconTag /></span>
                <span>{t('trustPointThree')}</span>
              </li>
            </ul>
            <button
              type="button"
              className="trust-cta"
              onClick={onOpenSignup}
              aria-haspopup="dialog"
            >
              {t('trustCta')}
              <span className="icon-circle" aria-hidden="true"><IconArrowRight /></span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Closing({ t, onOpenSignup }: { t: T; onOpenSignup: () => void }) {
  return (
    <section className="closing-section" aria-labelledby="closing-title">
      <div className="container">
        <div className="closing-panel" data-reveal>
          <BrandMark className="closing-panel__mark" ringColor="var(--orange)" />
          <h2 id="closing-title">{t('closingTitle')}</h2>
          <div className="closing-action">
            <button
              type="button"
              className="closing-button"
              onClick={onOpenSignup}
              aria-haspopup="dialog"
            >
              {t('closingCta')}
              <span className="icon-circle" aria-hidden="true"><IconArrowRight /></span>
            </button>
            <p className="closing-note">{t('closingNote')}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
