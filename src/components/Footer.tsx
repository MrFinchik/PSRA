import { ArrowUp, BookOpen, ExternalLink } from 'lucide-react';
import { OFFICIAL_LINKS } from '../data/constitutionData';
import type { Translations } from '../data/i18n';
import { NsraEmblem } from './ArchivalGraphics';

interface FooterProps {
  onOpenConstitution: () => void;
  t: Translations['footer'];
  navT: Translations['nav'];
}

export function Footer({ onOpenConstitution, t, navT }: FooterProps) {
  return (
    <footer className="border-t border-[var(--hairline)] bg-[var(--surface)] py-10">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <NsraEmblem className="w-9 h-9 text-[var(--ink)] shrink-0" />
            <div>
              <div className="font-display text-base font-semibold tracking-wider text-[var(--ink)]">
                {t.brandTitle}
              </div>
              <div className="text-xs font-mono text-[var(--ink-muted)] mt-0.5">{t.motto}</div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs font-mono text-[var(--ink-muted)]">
            <a href="#about" className="hover:text-[var(--ink)] transition-colors">
              {navT.about}
            </a>
            <a href="#ranks" className="hover:text-[var(--ink)] transition-colors">
              {navT.ranks}
            </a>
            <a href="#subfactions" className="hover:text-[var(--ink)] transition-colors">
              {navT.subfactions}
            </a>
            <a href="#battalions" className="hover:text-[var(--ink)] transition-colors">
              {navT.battalions}
            </a>
            <a href="#battles" className="hover:text-[var(--ink)] transition-colors">
              {navT.battles}
            </a>
            <a href="#war-map" className="hover:text-[var(--ink)] transition-colors">
              {navT.warMap}
            </a>
            <a
              href="#top"
              className="inline-flex items-center gap-1.5 text-[var(--ink)] hover:text-[var(--stamp)] transition-colors whitespace-nowrap"
            >
              <span>{t.backToTop}</span>
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="pt-5 border-t border-[var(--hairline)] flex flex-wrap items-center justify-between gap-4 text-xs font-mono">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[var(--ink-muted)]">
            <a
              href={OFFICIAL_LINKS.nsraDiscord}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[var(--stamp)] transition-colors"
            >
              <span>{t.discordNsra}</span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
            <a
              href={OFFICIAL_LINKS.sovietDiscord}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[var(--stamp)] transition-colors"
            >
              <span>{t.discordSoviet}</span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
            <a
              href={OFFICIAL_LINKS.vmfDiscord}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[var(--stamp)] transition-colors"
            >
              <span>{t.discordNavy}</span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
          </div>

          <button
            type="button"
            onClick={onOpenConstitution}
            className="inline-flex items-center gap-1.5 text-[var(--stamp)] hover:underline cursor-pointer whitespace-nowrap"
          >
            <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.constitutionBtn}</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
