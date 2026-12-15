import { useEffect, useRef, useState, type MouseEvent } from 'react';
import type { Locale, MessageKey } from '../i18n';
import { Brand } from './Brand';
import { IconArrowRight, IconClose, IconMenu } from './Icons';
import { LanguageSwitch } from './LanguageSwitch';

type Props = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: MessageKey) => string;
  onOpenSignup: () => void;
};

const links: { href: string; key: MessageKey }[] = [
  { href: '#homes', key: 'navDiscover' },
  { href: '#gisenyi', key: 'navNeighborhoods' },
  { href: '#how-it-works', key: 'navHow' },
  { href: '#approach', key: 'navAbout' },
];

export function Header({ locale, setLocale, t, onOpenSignup }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setMenuOpen(false);
        menuButtonRef.current?.focus({ preventScroll: true });
        return;
      }
      if (event.key === 'Tab') {
        const sheet = sheetRef.current;
        if (!sheet) return;
        const items = Array.from(sheet.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'));
        if (items.length === 0) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    const onResize = () => {
      if (window.innerWidth > 1040) setMenuOpen(false);
    };

    document.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [menuOpen]);

  const closeMenu = () => {
    setMenuOpen(false);
    menuButtonRef.current?.focus({ preventScroll: true });
  };

  const handleLinkClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const target = document.querySelector<HTMLElement>(href);
    if (!target) return;
    event.preventDefault();
    setMenuOpen(false);
    target.setAttribute('tabindex', '-1');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    target.focus({ preventScroll: true });
    if (window.location.hash !== href) window.history.replaceState(null, '', href);
  };

  return (
    <>
      <a className="skip-link" href="#main">{t('skip')}</a>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`.trim()}>
        <div className="site-header__inner">
          <Brand href="#top" ariaLabel={t('brandHome')} />

          <nav className="main-nav" aria-label={t('navPrimaryLabel')}>
            {links.map(link => (
              <a key={link.href} className="main-nav__link" href={link.href}>{t(link.key)}</a>
            ))}
          </nav>

          <div className="header-actions">
            <LanguageSwitch locale={locale} setLocale={setLocale} label={t('language')} />
            <button
              type="button"
              className="button button--primary header-cta"
              onClick={onOpenSignup}
              aria-haspopup="dialog"
            >
              {t('createAccount')}
              <IconArrowRight />
            </button>
            <button
              ref={menuButtonRef}
              type="button"
              className="menu-toggle"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={t('menuLabel')}
              onClick={() => setMenuOpen(true)}
            >
              <IconMenu />
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          ref={sheetRef}
          id="mobile-menu"
          className="menu-sheet"
          role="dialog"
          aria-modal="true"
          aria-label={t('menuLabel')}
        >
          <div className="menu-sheet__top">
            <Brand href="#top" ariaLabel={t('brandHome')} />
            <button
              ref={closeButtonRef}
              type="button"
              className="icon-button"
              onClick={closeMenu}
              aria-label={t('menuClose')}
            >
              <IconClose />
            </button>
          </div>

          <nav className="menu-sheet__nav" aria-label={t('navPrimaryLabel')}>
            {links.map(link => (
              <a key={link.href} href={link.href} onClick={event => handleLinkClick(event, link.href)}>
                <span>{t(link.key)}</span>
                <IconArrowRight />
              </a>
            ))}
          </nav>

          <div className="menu-sheet__footer">
            <button
              type="button"
              className="button button--primary button--large"
              aria-haspopup="dialog"
              onClick={() => {
                setMenuOpen(false);
                onOpenSignup();
              }}
            >
              {t('createAccount')}
              <IconArrowRight />
            </button>
            <div className="menu-sheet__lang">
              <span>{t('language')}</span>
              <LanguageSwitch locale={locale} setLocale={setLocale} label={t('language')} />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
