import type { MessageKey } from '../i18n';

type Props = { t: (key: MessageKey) => string };

export function Footer({ t }: Props) {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <a className="brand footer-brand" href="#top" aria-label="LocaMap — accueil">
          <span className="brand-mark" aria-hidden="true"><span /></span>
          <span className="brand-name">LocaMap<span className="brand-dot">.</span><small>{t('brandTagline')}</small></span>
        </a>
        <p className="footer-note">{t('footerNote')}</p>
        <div className="footer-contact"><span>{t('footerContact')}</span><a href="mailto:peter23xp@gmail.com">peter23xp@gmail.com</a></div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} LocaMap. {t('footerRights')}</span>
        <span className="footer-location">Gisenyi · Rwanda</span>
      </div>
    </footer>
  );
}
