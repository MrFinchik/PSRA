import { ArrowUp } from 'lucide-react';
import { NsraEmblem } from './ArchivalGraphics';

export function Footer() {
  return (
    <footer className="border-t border-[var(--hairline)] bg-[var(--surface)] py-10">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <NsraEmblem className="w-9 h-9 text-[var(--ink)] shrink-0" />
          <div>
            <div className="font-display text-base font-semibold tracking-wider text-[var(--ink)]">
              НСРА · Народная Социалистическая Республика Албания
            </div>
            <div className="text-xs font-mono text-[var(--ink-muted)] mt-0.5">
              Архивный сайт-макет фракции для Roblox Cold War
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
          <a href="#deployment" className="hover:text-[var(--ink)] transition-colors">
            Army Deployment
          </a>
          <a href="#lore" className="hover:text-[var(--ink)] transition-colors">
            Лор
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
    </footer>
  );
}
