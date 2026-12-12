import { ArrowDownRight, FolderOpen, Monitor, Moon, Sun } from 'lucide-react';
import { HERO_MEDIA } from '../data/factionData';
import type { ThemeMode } from './Header';
import { ArchivalImage } from './ArchivalGraphics';

interface HeroSectionProps {
  themeMode: ThemeMode;
  onChangeThemeMode: (mode: ThemeMode) => void;
  filledLoreCount: number;
  totalLoreCount: number;
}

export function HeroSection({
  themeMode,
  onChangeThemeMode,
  filledLoreCount,
  totalLoreCount,
}: HeroSectionProps) {
  return (
    <section id="top" className="pt-10 pb-14 lg:pt-14 lg:pb-20 border-b border-[var(--hairline)]">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
        {/* Two-column stretched archival cover */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left column: Dossier cover sheet */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-[var(--ink-muted)] mb-6">
                <span>Фонд № 1976</span>
                <span aria-hidden="true">·</span>
                <span>Тирана</span>
                <span aria-hidden="true">·</span>
                <span>Roblox Cold War</span>
              </div>

              <div className="mb-5">
                <span className="archival-stamp">Совершенно секретно · Макет архива</span>
              </div>

              <h1 className="font-display font-bold text-[clamp(2.35rem,4.1vw,3.65rem)] leading-[1.06] tracking-tight text-[var(--ink)] text-balance mb-6">
                Народная Социалистическая Республика Албания
              </h1>

              <p className="font-mono text-sm sm:text-[15px] leading-[1.7] text-[var(--ink-muted)] max-w-xl mb-8">
                Официальный архивный макет фракции НСРА для роблокс-проекта Cold War.
                Внутренний реестр объединяет табель званий, карточки высших чинов ЦК,
                досье АНА и саб-фракций, сводки Army Deployment и закрытый фонд лора.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-4 border-t border-[var(--hairline)]">
              <a
                href="#deployment"
                className="inline-flex items-center gap-2.5 min-h-[44px] px-5 py-2.5 text-sm font-mono bg-[var(--stamp)] text-[#F7F4EC] hover:bg-[var(--stamp-hover)] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--stamp)]"
              >
                <FolderOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Army Deployment</span>
              </a>

              <a
                href="#command"
                className="inline-flex items-center gap-1.5 min-h-[44px] px-2 py-2 text-sm font-mono text-[var(--ink)] hover:text-[var(--stamp)] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--stamp)]"
              >
                <span>Карточки высших чинов</span>
                <ArrowDownRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right column: Full-height documentary photograph */}
          <div className="lg:col-span-6 flex flex-col">
            <ArchivalImage
              src={HERO_MEDIA.image}
              alt={HERO_MEDIA.alt}
              caption={HERO_MEDIA.caption}
              aspectClass="aspect-[16/10] lg:aspect-auto lg:flex-1 lg:min-h-[380px]"
              className="h-full"
            />
          </div>
        </div>

        {/* Full-width 4-column Operational Archival Utility Strip */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-b border-[var(--hairline)] divide-y sm:divide-y-0 sm:divide-x divide-[var(--hairline)]">
          <div className="py-4 sm:pr-5">
            <div className="text-xs font-mono text-[var(--ink-muted)] mb-1">Государство</div>
            <div className="text-sm font-mono text-[var(--ink)]">НСРА · АНА / СК / ВМФ</div>
          </div>

          <div className="py-4 sm:px-5">
            <div className="text-xs font-mono text-[var(--ink-muted)] mb-1">Опись разделов</div>
            <div className="text-sm font-mono text-[var(--ink)] tabular-nums">
              06 глав · 19 званий
            </div>
          </div>

          <div className="py-4 sm:pr-5 lg:px-5 sm:border-t lg:border-t-0 border-[var(--hairline)]">
            <div className="text-xs font-mono text-[var(--ink-muted)] mb-1">Фонд лора</div>
            <div className="text-sm font-mono text-[var(--ink)] tabular-nums">
              Заполнено {filledLoreCount} из {totalLoreCount} дел
            </div>
          </div>

          <div className="py-4 sm:pl-5 sm:border-t lg:border-t-0 border-[var(--hairline)]">
            <div className="text-xs font-mono text-[var(--ink-muted)] mb-1.5">
              Режим отображения
            </div>
            <div
              role="group"
              aria-label="Выбор цветовой схемы"
              className="inline-flex items-center border border-[var(--hairline-strong)] bg-[var(--surface)] p-0.5"
            >
              {(
                [
                  { id: 'system', label: 'Авто', Icon: Monitor },
                  { id: 'light', label: 'Бумага', Icon: Sun },
                  { id: 'dark', label: 'Бункер', Icon: Moon },
                ] as const
              ).map(({ id, label, Icon }) => {
                const active = themeMode === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => onChangeThemeMode(id)}
                    aria-pressed={active}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs font-mono transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-[var(--ink)] text-[var(--canvas)]'
                        : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                    }`}
                  >
                    <Icon className="w-3 h-3 shrink-0" aria-hidden="true" />
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
