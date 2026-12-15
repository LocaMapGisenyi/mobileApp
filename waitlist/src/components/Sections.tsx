import type { Locale, MessageKey } from '../i18n';

type Props = { locale: Locale; t: (key: MessageKey) => string };

export function Sections({ locale, t }: Props) {
  return (
    <>
      <section className="benefits-section section-wrap" id="homes" aria-labelledby="benefits-title">
        <div className="section-heading">
          <p className="eyebrow">{t('benefitsEyebrow')}</p>
          <h2 id="benefits-title">{t('benefitsTitle')}</h2>
          <p>{t('benefitsText')}</p>
        </div>
        <div className="benefit-grid">
          <article className="benefit-card tenant-card">
            <div className="card-topline"><span>01</span><span aria-hidden="true">↘</span></div>
            <div className="benefit-icon tenant-large" aria-hidden="true"><svg viewBox="0 0 40 40"><path d="m5 18 15-12 15 12v16H24V23h-8v11H5z" /><path d="M13 17h.1M27 17h.1" /></svg></div>
            <h3>{t('tenantBenefitTitle')}</h3>
            <p>{t('tenantBenefitText')}</p>
            <a href="#signup" className="card-link">{t('tenantRole')} <span aria-hidden="true">↗</span></a>
          </article>
          <article className="benefit-card host-card">
            <div className="card-topline"><span>02</span><span aria-hidden="true">↘</span></div>
            <div className="benefit-icon host-large" aria-hidden="true"><svg viewBox="0 0 40 40"><path d="M7 34V13L20 6l13 7v21M4 34h32M14 19h3m6 0h3m-12 7h3m6 0h3m-6 8v-6h4v6" /></svg></div>
            <h3>{t('landlordBenefitTitle')}</h3>
            <p>{t('landlordBenefitText')}</p>
            <a href="#signup" className="card-link">{t('landlordRole')} <span aria-hidden="true">↗</span></a>
          </article>
        </div>
      </section>

      <section className="steps-section" id="how-it-works" aria-labelledby="steps-title">
        <div className="section-wrap steps-inner">
          <div className="steps-intro">
            <p className="eyebrow">{t('howEyebrow')}</p>
            <h2 id="steps-title">{t('howTitle')}</h2>
          </div>
          <ol className="steps-list">
            <li><span className="step-number">01</span><div><h3>{t('stepOneTitle')}</h3><p>{t('stepOneText')}</p></div></li>
            <li><span className="step-number">02</span><div><h3>{t('stepTwoTitle')}</h3><p>{t('stepTwoText')}</p></div></li>
            <li><span className="step-number">03</span><div><h3>{t('stepThreeTitle')}</h3><p>{t('stepThreeText')}</p></div></li>
          </ol>
        </div>
      </section>

      <section className="approach-section section-wrap" id="approach" aria-labelledby="approach-title">
        <div className="approach-photo">
          <img src="/gisenyi-header.png" alt={locale === 'fr' ? 'Rive du lac Kivu à Gisenyi' : 'The shore of Lake Kivu in Gisenyi'} loading="lazy" />
          <div className="photo-caption"><span className="caption-pin" aria-hidden="true">⌖</span> Gisenyi, Rwanda</div>
        </div>
        <div className="approach-copy">
          <p className="eyebrow">{t('trustEyebrow')}</p>
          <h2 id="approach-title">{t('trustTitle')}</h2>
          <p className="approach-lede">{t('trustText')}</p>
          <ul className="trust-list">
            <li><span aria-hidden="true">✓</span>{t('trustPointOne')}</li>
            <li><span aria-hidden="true">✓</span>{t('trustPointTwo')}</li>
            <li><span aria-hidden="true">✓</span>{t('trustPointThree')}</li>
          </ul>
        </div>
      </section>

      <section className="closing-section" aria-labelledby="closing-title">
        <div className="closing-orbit orbit-one" aria-hidden="true" />
        <div className="closing-orbit orbit-two" aria-hidden="true" />
        <div className="closing-inner">
          <p className="eyebrow">{t('closingEyebrow')}</p>
          <h2 id="closing-title">{t('closingTitle')}</h2>
          <a href="#signup" className="closing-button">{t('closingCta')} <span aria-hidden="true">↗</span></a>
        </div>
      </section>
    </>
  );
}
