import { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';

export type ThemeMode = 'system' | 'dark' | 'light';

interface HeaderProps {
  resolvedTheme: 'dark' | 'light';
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { href: '#about', label: 'О фракции' },
  { href: '#ranks', label: 'Звания и ЦК' },
  { href: '#subfactions', label: 'Саб-фракции' },
  { href: '#battalions', label: 'Батальоны' },
  { href: '#deployment', label: 'Army Deployment' },
];

export function Header({ resolvedTheme, onToggleTheme }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--hairline)] bg-[var(--canvas)]/95 backdrop-blur-xs">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10 h-14 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="font-display text-2xl font-bold tracking-[0.14em] text-[var(--ink)] hover:text-[var(--stamp)] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--stamp)]"
        >
          НСРА
        </a>

        {/* Zone 2: 4 clean single-line text links */}
        <nav
          aria-label="Основная навигация"
          className="hidden md:flex items-center gap-7 text-sm font-mono text-[var(--ink-muted)]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="py-1 text-[var(--ink-muted)] hover:text-[var(--ink)] border-b border-transparent hover:border-[var(--stamp)] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--stamp)]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action (Theme Switcher) + mobile menu toggle on small screens */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              resolvedTheme === 'dark'
                ? 'Переключить на светлую архивную тему'
                : 'Переключить на темную тему бункера'
            }
            className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 text-xs font-mono border border-[var(--hairline-strong)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--stamp)] hover:text-[var(--stamp)] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--stamp)]"
          >
            {resolvedTheme === 'dark' ? (
              <>
                <Sun className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Светлая тема</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Тёмная тема</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-expanded={mobileMenuOpen}
            aria-label="Открыть меню разделов"
            className="md:hidden inline-flex items-center justify-center w-10 h-10 border border-[var(--hairline-strong)] bg-[var(--surface)] text-[var(--ink)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--stamp)]"
          >
            {mobileMenuOpen ? (
              <X className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Menu className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Мобильная навигация"
          className="md:hidden border-t border-[var(--hairline)] bg-[var(--surface)] px-6 py-4 flex flex-col gap-1"
        >
          {NAV_LINKS.map((link, idx) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between py-2.5 text-sm font-mono text-[var(--ink)] border-b border-[var(--hairline)] last:border-b-0"
            >
              <span>{link.label}</span>
              <span className="text-xs text-[var(--ink-muted)] tabular-nums">0{idx + 1}</span>
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
