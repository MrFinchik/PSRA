import { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import type { Translations } from '../data/i18n';

export type ThemeMode = 'system' | 'dark' | 'light';

interface HeaderProps {
  resolvedTheme: 'dark' | 'light';
  onToggleTheme: () => void;
  t: Translations['nav'];
}

export function Header({ resolvedTheme, onToggleTheme, t }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: '#about', label: t.about },
    { href: '#ranks', label: t.ranks },
    { href: '#subfactions', label: t.subfactions },
    { href: '#battalions', label: t.battalions },
    { href: '#deployment', label: t.deployment },
  ];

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

        {/* Zone 2: 5 clean single-line text links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-mono text-[var(--ink-muted)]"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="py-1 text-[var(--ink-muted)] hover:text-[var(--ink)] border-b border-transparent hover:border-[var(--stamp)] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--stamp)]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action (Theme Switcher) + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 text-xs font-mono border border-[var(--hairline-strong)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--stamp)] hover:text-[var(--stamp)] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--stamp)]"
          >
            {resolvedTheme === 'dark' ? (
              <>
                <Sun className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{t.lightTheme}</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{t.darkTheme}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-expanded={mobileMenuOpen}
            aria-label={t.menuLabel}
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

      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[var(--hairline)] bg-[var(--surface)] px-6 py-4 flex flex-col gap-1"
        >
          {navLinks.map((link, idx) => (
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
