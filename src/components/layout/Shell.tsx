import { useEffect, useState, type ReactNode } from 'react';
import { Menu, X, Search, Heart, History, Zap } from 'lucide-react';
import { NAV_ITEMS, FOOTER_ITEMS } from '../../app/navigation';
import { SearchDialog } from './SearchDialog';
import styles from './Shell.module.css';

interface ShellProps {
  children: ReactNode;
  activeId: string;
  onNavigate: (href: string) => void;
}

/** Global page frame: sticky header with nav + global search, footer with extra links. */
export function Shell({ children, activeId, onNavigate }: ShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const isCombo = (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k';
      if (isCombo) {
        event.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const go = (href: string) => {
    onNavigate(href);
    setMobileOpen(false);
  };

  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <a className={styles.brand} href="#/">
            <span className={styles.brandGlyph}>
              <Zap size={17} strokeWidth={2.6} />
            </span>
            VIBE<span className={styles.brandAccent}>CODING</span>
          </a>

          <nav className={styles.nav} aria-label="Основная навигация">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className={[styles.navLink, activeId === item.id && styles.navActive].filter(Boolean).join(' ')}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className={styles.headerActions}>
            <button
              type="button"
              className={styles.iconBtn}
              aria-label="Глобальный поиск"
              onClick={() => setSearchOpen(true)}
            >
              <Search size={18} />
            </button>
            <a className={styles.iconBtn} href="#/favorites" aria-label="Избранное" title="Избранное">
              <Heart size={18} />
            </a>
            <a className={styles.iconBtn} href="#/recent" aria-label="Недавние" title="Недавние">
              <History size={18} />
            </a>
            <button
              type="button"
              className={[styles.iconBtn, styles.burger].filter(Boolean).join(' ')}
              aria-label={mobileOpen ? 'Закрыть меню' : 'Открыть меню'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        <div className={[styles.mobilePanel, mobileOpen && styles.mobileOpen].filter(Boolean).join(' ')}>
          {[...NAV_ITEMS, ...FOOTER_ITEMS].map((item) => (
            <a
              key={item.id}
              href={item.href}
              className={[styles.mobileLink, activeId === item.id && styles.mobileActive].filter(Boolean).join(' ')}
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            className={styles.mobileLink}
            onClick={() => {
              setMobileOpen(false);
              setSearchOpen(true);
            }}
          >
            <Search size={16} /> Поиск по платформе
          </button>
        </div>
      </header>

      <main className={styles.main}>{children}</main>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <span>VIBECODING — создавай больше, кодируй с ИИ. Данные о моделях обновлены в декабре 2026.</span>
          <nav className={styles.footerLinks} aria-label="Дополнительная навигация">
            {[...NAV_ITEMS, ...FOOTER_ITEMS].map((item) => (
              <a key={item.id} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </footer>

      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} onNavigate={go} />
    </div>
  );
}
