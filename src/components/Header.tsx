import { useEffect, useRef, useState } from 'react';
import { Globe, Menu, Monitor, Moon, Palette, Settings, Sun, X } from 'lucide-react';
import type { Language, Translations, UiStyle } from '../data/i18n';

export type ThemeMode = 'system' | 'dark' | 'light';

interface HeaderProps {
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  themeMode: ThemeMode;
  onChangeThemeMode: (mode: ThemeMode) => void;
  uiStyle: UiStyle;
  onChangeUiStyle: (style: UiStyle) => void;
  t: Translations['nav'];
  settingsT: Translations['settings'];
}

export function Header({
  language,
  onChangeLanguage,
  themeMode,
  onChangeThemeMode,
  uiStyle,
  onChangeUiStyle,
  t,
  settingsT,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const settingsRef = useRef<HTMLDivElement>(null);

  const navLinks = [
    { href: '#about', label: t.about },
    { href: '#ranks', label: t.ranks },
    { href: '#subfactions', label: t.subfactions },
    { href: '#battalions', label: t.battalions },
    { href: '#battles', label: t.battles },
    { href: '#war-map', label: t.warMap },
  ];

  useEffect(() => {
    if (!settingsOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSettingsOpen(false);
    };
    const handleClickOutside = (event: MouseEvent) => {
      if (settingsRef.current && !settingsRef.current.contains(event.target as Node)) {
        setSettingsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [settingsOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--hairline)] bg-[var(--canvas)]/95 backdrop-blur-xs">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10 h-14 flex items-center justify-between gap-6">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="font-display text-2xl font-bold tracking-[0.14em] text-[var(--ink)] hover:text-[var(--stamp)] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--stamp)]"
        >
          НСРА
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6 text-xs xl:text-sm font-mono text-[var(--ink-muted)]"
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

        {/* Zone 3: Settings Gear Popover + Mobile Menu Toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div ref={settingsRef} className="relative">
            <button
              type="button"
              onClick={() => {
                setSettingsOpen((open) => !open);
                setMobileMenuOpen(false);
              }}
              aria-expanded={settingsOpen}
              aria-haspopup="dialog"
              aria-label={t.settingsBtn}
              title={t.settingsBtn}
              className={`inline-flex items-center justify-center w-10 h-10 border border-[var(--hairline-strong)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--stamp)] hover:text-[var(--stamp)] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--stamp)] ${
                settingsOpen ? 'border-[var(--stamp)] text-[var(--stamp)]' : ''
              }`}
            >
              <Settings
                className={`w-4 h-4 transition-transform duration-300 ${
                  settingsOpen ? 'rotate-90' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {settingsOpen && (
              <div
                role="dialog"
                aria-label={settingsT.title}
                className="win-panel absolute right-0 mt-2.5 w-[310px] sm:w-[340px] border border-[var(--hairline-strong)] bg-[var(--canvas)] text-[var(--ink)] shadow-xl p-5 z-50"
              >
                <div className="flex items-center justify-between gap-3 pb-3 mb-4 border-b border-[var(--hairline)]">
                  <div className="flex items-center gap-2 font-display text-base font-semibold tracking-wide text-[var(--ink)]">
                    <Settings className="w-4 h-4 text-[var(--stamp)]" aria-hidden="true" />
                    <span>{settingsT.title}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSettingsOpen(false)}
                    aria-label={settingsT.closeBtn}
                    className="inline-flex items-center justify-center w-8 h-8 border border-[var(--hairline-strong)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--stamp)] hover:text-[var(--stamp)] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>

                <div className="space-y-4">
                  {/* Interface Style: Archive / Retro Windows 95-98 / Modern */}
                  <div>
                    <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[var(--ink-muted)] mb-2">
                      <Palette className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{settingsT.styleLabel}</span>
                    </div>
                    <div
                      role="group"
                      aria-label={settingsT.styleLabel}
                      className="grid grid-cols-1 gap-1.5"
                    >
                      {(
                        [
                          { id: 'archive', label: settingsT.styleArchive },
                          { id: 'windows', label: settingsT.styleWindows },
                          { id: 'modern', label: settingsT.styleModern },
                        ] as const
                      ).map(({ id, label }) => {
                        const active = uiStyle === id;
                        return (
                          <button
                            key={id}
                            type="button"
                            onClick={() => onChangeUiStyle(id)}
                            aria-pressed={active}
                            className={`min-h-[36px] px-3 py-1.5 text-left text-xs font-mono border transition-colors duration-150 cursor-pointer flex items-center justify-between ${
                              active
                                ? 'bg-[var(--stamp)] text-[#F7F4EC] border-[var(--stamp)]'
                                : 'bg-[var(--surface)] text-[var(--ink)] border-[var(--hairline)] hover:border-[var(--hairline-strong)]'
                            }`}
                          >
                            <span>{label}</span>
                            {active && <span className="text-[10px] uppercase">●</span>}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Theme: Auto / Light / Dark */}
                  <div>
                    <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--ink-muted)] mb-2">
                      {settingsT.themeLabel}
                    </div>
                    <div
                      role="group"
                      aria-label={settingsT.themeLabel}
                      className="grid grid-cols-3 gap-1 border border-[var(--hairline-strong)] bg-[var(--surface)] p-1"
                    >
                      {(
                        [
                          { id: 'system', label: settingsT.themeAuto, Icon: Monitor },
                          { id: 'light', label: settingsT.themeLight, Icon: Sun },
                          { id: 'dark', label: settingsT.themeDark, Icon: Moon },
                        ] as const
                      ).map(({ id, label, Icon }) => {
                        const active = themeMode === id;
                        return (
                          <button
                            key={id}
                            type="button"
                            onClick={() => onChangeThemeMode(id)}
                            aria-pressed={active}
                            className={`inline-flex items-center justify-center gap-1 min-h-[34px] px-2 py-1 text-[11px] font-mono transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                              active
                                ? 'bg-[var(--ink)] text-[var(--canvas)]'
                                : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                            }`}
                          >
                            <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Language: RU / ENG / UA */}
                  <div>
                    <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[var(--ink-muted)] mb-2">
                      <Globe className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{settingsT.languageLabel}</span>
                    </div>
                    <div
                      role="group"
                      aria-label={settingsT.languageLabel}
                      className="grid grid-cols-3 gap-1 border border-[var(--hairline-strong)] bg-[var(--surface)] p-1"
                    >
                      {(
                        [
                          { id: 'ru', label: 'RU' },
                          { id: 'en', label: 'ENG' },
                          { id: 'ua', label: 'UA' },
                        ] as const
                      ).map(({ id, label }) => {
                        const active = language === id;
                        return (
                          <button
                            key={id}
                            type="button"
                            onClick={() => onChangeLanguage(id)}
                            aria-pressed={active}
                            className={`min-h-[34px] px-2 py-1 text-xs font-mono transition-colors duration-150 cursor-pointer ${
                              active
                                ? 'bg-[var(--ink)] text-[var(--canvas)]'
                                : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                            }`}
                          >
                            {label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen((open) => !open);
              setSettingsOpen(false);
            }}
            aria-expanded={mobileMenuOpen}
            aria-label={t.menuLabel}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 border border-[var(--hairline-strong)] bg-[var(--surface)] text-[var(--ink)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--stamp)]"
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
          className="lg:hidden border-t border-[var(--hairline)] bg-[var(--surface)] px-6 py-4 flex flex-col gap-1"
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
