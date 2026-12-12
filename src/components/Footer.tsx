import { ArrowUp, BookOpen, ExternalLink } from 'lucide-react';
import { OFFICIAL_LINKS } from '../data/constitutionData';
import { NsraEmblem } from './ArchivalGraphics';

interface FooterProps {
  onOpenConstitution: () => void;
}

export function Footer({ onOpenConstitution }: FooterProps) {
  return (
    <footer className="border-t border-[var(--hairline)] bg-[var(--surface)] py-10">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <NsraEmblem className="w-9 h-9 text-[var(--ink)] shrink-0" />
            <div>
              <div className="font-display text-base font-semibold tracking-wider text-[var(--ink)]">
                НСРА · Народная Социалистическая Республика Албания
              </div>
              <div className="text-xs font-mono text-[var(--ink-muted)] mt-0.5">
                Там, где чёрт сломает ногу — Албания найдёт дорогу!
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs font-mono text-[var(--ink-muted)]">
            <a href="#about" className="hover:text-[var(--ink)] transition-colors">
              О фракции
            </a>
            <a href="#ranks" className="hover:text-[var(--ink)] transition-colors">
              Звания
            </a>
            <a href="#command" className="hover:text-[var(--ink)] transition-colors">
              Высшие чины
            </a>
            <a href="#subfactions" className="hover:text-[var(--ink)] transition-colors">
              Саб-фракции
            </a>
            <a href="#battalions" className="hover:text-[var(--ink)] transition-colors">
              Батальоны
            </a>
            <a href="#deployment" className="hover:text-[var(--ink)] transition-colors">
              Army Deployment
            </a>
            <a
              href="#top"
              className="inline-flex items-center gap-1.5 text-[var(--ink)] hover:text-[var(--stamp)] transition-colors whitespace-nowrap"
            >
              <span>Наверх</span>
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
              <span>Discord НСРА</span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
            <a
              href={OFFICIAL_LINKS.sovietDiscord}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[var(--stamp)] transition-colors"
            >
              <span>Discord Советского Контингента</span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
            <a
              href={OFFICIAL_LINKS.vmfDiscord}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[var(--stamp)] transition-colors"
            >
              <span>Discord ВМФ</span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
          </div>

          <button
            type="button"
            onClick={onOpenConstitution}
            className="inline-flex items-center gap-1.5 text-[var(--stamp)] hover:underline cursor-pointer whitespace-nowrap"
          >
            <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Конституция НСРА</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
