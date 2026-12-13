import { useEffect, useState } from 'react';
import { BookOpen, ExternalLink, Globe, Monitor, Moon, Sun } from 'lucide-react';
import emblemSecretFaceImg from '../assets/images/emblem_secret_face.png';
import { OFFICIAL_LINKS } from '../data/constitutionData';
import { HERO_MEDIA } from '../data/factionData';
import type { Language, Translations } from '../data/i18n';
import type { ThemeMode } from './Header';
import { ArchivalImage, NsraEmblem } from './ArchivalGraphics';

interface HeroSectionProps {
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  themeMode: ThemeMode;
  onChangeThemeMode: (mode: ThemeMode) => void;
  onOpenConstitution: () => void;
  t: Translations['hero'];
}

export function HeroSection({
  language,
  onChangeLanguage,
  themeMode,
  onChangeThemeMode,
  onOpenConstitution,
  t,
}: HeroSectionProps) {
  const [revealSecondsLeft, setRevealSecondsLeft] = useState(0);

  useEffect(() => {
    if (revealSecondsLeft <= 0) return;
    const timer = window.setTimeout(() => {
      setRevealSecondsLeft((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [revealSecondsLeft]);

  const handleEmblemClick = () => {
    setRevealSecondsLeft(5);
  };

  const isRevealed = revealSecondsLeft > 0;

  return (
    <section id="top" className="pt-8 pb-14 lg:pt-12 lg:pb-18 border-b border-[var(--hairline)]">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
        {/* Large Centered Coat of Arms of PSRA at Top */}
        <div className="flex flex-col items-center justify-center mb-10 lg:mb-12">
          <button
            type="button"
            onClick={handleEmblemClick}
            title={t.emblemHint}
            aria-label={t.emblemHint}
            className="group relative w-40 h-40 sm:w-48 sm:h-48 rounded-full flex items-center justify-center transition-transform duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--stamp)]"
          >
            {isRevealed ? (
              <div className="w-full h-full rounded-full overflow-hidden border-2 border-[var(--stamp)] shadow-md">
                <img
                  src={emblemSecretFaceImg}
                  alt="Секретный портрет НСРА"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center scale-108"
                />
              </div>
            ) : (
              <NsraEmblem className="w-full h-full drop-shadow-xs group-hover:scale-105 transition-transform duration-200" />
            )}
          </button>

          {isRevealed && (
            <div className="mt-3 text-xs font-mono text-[var(--stamp)] tabular-nums">
              {t.emblemRevealCaption} {revealSecondsLeft}
              {t.emblemCountdownUnit}
            </div>
          )}
        </div>

        {/* Two-column stretched cover */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left column: Title + Description + Actions */}
          <div className="lg:col-span-6 flex flex-col justify-between py-1">
            <div>
              <h1 className="font-display font-bold text-[clamp(2.35rem,4.1vw,3.65rem)] leading-[1.06] tracking-tight text-[var(--ink)] text-balance mb-6">
                {t.title}
              </h1>

              <p className="font-mono text-sm sm:text-[15px] leading-[1.72] text-[var(--ink-muted)] max-w-xl mb-8">
                {t.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-[var(--hairline)]">
              <button
                type="button"
                onClick={onOpenConstitution}
                className="inline-flex items-center gap-2.5 min-h-[44px] px-5 py-2.5 text-sm font-mono bg-[var(--stamp)] text-[#F7F4EC] hover:bg-[var(--stamp-hover)] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--stamp)]"
              >
                <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{t.constitutionBtn}</span>
              </button>

              <a
                href={OFFICIAL_LINKS.nsraDiscord}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 text-sm font-mono border border-[var(--hairline-strong)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--stamp)] hover:text-[var(--stamp)] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--stamp)]"
              >
                <span>{t.discordBtn}</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right column: Full-height documentary photograph with B&W vignette */}
          <div className="lg:col-span-6 flex flex-col">
            <ArchivalImage
              src={HERO_MEDIA.image}
              alt={HERO_MEDIA.alt}
              caption={t.photoCaption}
              aspectClass="aspect-[16/10] lg:aspect-auto lg:flex-1 lg:min-h-[340px]"
              className="h-full"
              vignette
            />
          </div>
        </div>

        {/* Site Settings Strip below photo: Language (RU / ENG / UA) & Theme (Auto / Light / Dark) */}
        <div className="mt-10 border-t border-b border-[var(--hairline)] py-4 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="text-xs font-mono uppercase tracking-wider text-[var(--ink-muted)]">
            {t.settingsLabel}
          </div>

          <div className="flex flex-wrap items-center gap-6">
            {/* Language Switcher: RU / ENG / UA */}
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--ink-muted)] whitespace-nowrap">
                <Globe className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{t.languageLabel}:</span>
              </span>

              <div
                role="group"
                aria-label={t.languageLabel}
                className="inline-flex items-center border border-[var(--hairline-strong)] bg-[var(--surface)] p-0.5"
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
                      className={`min-h-[34px] px-3 py-1 text-xs font-mono transition-colors duration-150 whitespace-nowrap cursor-pointer ${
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

            {/* Theme Switcher: Auto / Light / Dark */}
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-[var(--ink-muted)] whitespace-nowrap">
                {t.themeLabel}:
              </span>

              <div
                role="group"
                aria-label={t.themeLabel}
                className="inline-flex items-center border border-[var(--hairline-strong)] bg-[var(--surface)] p-0.5"
              >
                {(
                  [
                    { id: 'system', label: t.themeAuto, Icon: Monitor },
                    { id: 'light', label: t.themeLight, Icon: Sun },
                    { id: 'dark', label: t.themeDark, Icon: Moon },
                  ] as const
                ).map(({ id, label, Icon }) => {
                  const active = themeMode === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => onChangeThemeMode(id)}
                      aria-pressed={active}
                      className={`inline-flex items-center gap-1.5 min-h-[34px] px-3 py-1 text-xs font-mono transition-colors duration-150 whitespace-nowrap cursor-pointer ${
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
          </div>
        </div>
      </div>
    </section>
  );
}
