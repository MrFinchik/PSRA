import { useEffect, useState } from 'react';
import { BookOpen, ExternalLink } from 'lucide-react';
import emblemSecretPortraitImg from '../assets/images/emblem_secret_portrait.png';
import { OFFICIAL_LINKS } from '../data/constitutionData';
import { HERO_MEDIA } from '../data/factionData';
import type { Translations } from '../data/i18n';
import { ArchivalImage, NsraEmblem } from './ArchivalGraphics';

interface HeroSectionProps {
  onOpenConstitution: () => void;
  t: Translations['hero'];
}

export function HeroSection({ onOpenConstitution, t }: HeroSectionProps) {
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
        {/* Large Centered Coat of Arms of PSRA — Fixed-height wrapper prevents ANY page jump */}
        <div className="flex flex-col items-center justify-center mb-8 lg:mb-10">
          <button
            type="button"
            onClick={handleEmblemClick}
            title={t.emblemHint}
            aria-label={t.emblemHint}
            className="no-win-bevel group relative w-40 h-40 sm:w-48 sm:h-48 rounded-full flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--stamp)]"
          >
            {/* Coat of Arms layer — smooth crossfade */}
            <div
              className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ease-out ${
                isRevealed
                  ? 'opacity-0 scale-90 pointer-events-none'
                  : 'opacity-100 scale-100 group-hover:scale-105'
              }`}
            >
              <NsraEmblem className="w-full h-full drop-shadow-xs" />
            </div>

            {/* Secret circular portrait layer — zoomed-out head & shoulders centered inside fixed ring */}
            <div
              className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ease-out ${
                isRevealed
                  ? 'opacity-100 scale-100'
                  : 'opacity-0 scale-90 pointer-events-none'
              }`}
            >
              <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-full overflow-hidden border-2 border-[var(--stamp)] bg-[var(--surface)] shadow-md">
                <img
                  src={emblemSecretPortraitImg}
                  alt="Секретный портрет НСРА"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
          </button>

          {/* Reserved fixed-height caption bar so layout NEVER shifts vertically */}
          <div className="h-6 mt-2 flex items-center justify-center">
            <span
              className={`text-xs font-mono text-[var(--stamp)] tabular-nums transition-opacity duration-300 ${
                isRevealed ? 'opacity-100' : 'opacity-0 select-none pointer-events-none'
              }`}
              aria-live="polite"
            >
              {t.emblemRevealCaption} {revealSecondsLeft || 5}
              {t.emblemCountdownUnit}
            </span>
          </div>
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
                className="win-btn inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 text-sm font-mono border border-[var(--hairline-strong)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--stamp)] hover:text-[var(--stamp)] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--stamp)]"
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
      </div>
    </section>
  );
}
