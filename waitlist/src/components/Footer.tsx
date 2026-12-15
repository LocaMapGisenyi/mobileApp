import type { MessageKey } from '../i18n';
import { Brand } from './Brand';
import { IconArrowUp } from './Icons';

type Props = { t: (key: MessageKey) => string };

const links: { href: string; key: MessageKey }[] = [
  { href: '#homes', key: 'navDiscover' },
  { href: '#gisenyi', key: 'navNeighborhoods' },
  { href: '#how-it-works', key: 'navHow' },
  { href: '#approach', key: 'navAbout' },
];

export function Footer({ t }: Props) {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand-block">
            <Brand href="#top" ariaLabel={t('brandHome')} tagline={t('brandTagline')} />
            <p className="footer-note">{t('footerNote')}</p>
          </div>

          <nav className="footer-nav" aria-label={t('navPrimaryLabel')}>
            {links.map(link => (
              <a key={link.href} href={link.href}>{t(link.key)}</a>
            ))}
          </nav>

          <div className="footer-contact">
            <span>{t('footerContact')}</span>
            <a href="mailto:peter23xp@gmail.com">peter23xp@gmail.com</a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} LocaMap. {t('footerRights')}</span>
          <div className="footer-bottom__meta">
            <span className="footer-location">{t('footerLocation')}</span>
            <a className="footer-top-link" href="#top">
              {t('backToTop')}
              <IconArrowUp />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
