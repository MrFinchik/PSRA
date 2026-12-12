import { BookOpen, ExternalLink } from 'lucide-react';
import { OFFICIAL_LINKS } from '../data/constitutionData';
import { ABOUT_PILLARS } from '../data/factionData';
import { RedactedText } from './ArchivalGraphics';

interface AboutSectionProps {
  onOpenConstitution: () => void;
}

export function AboutSection({ onOpenConstitution }: AboutSectionProps) {
  return (
    <section id="about" className="py-16 lg:py-24 border-b border-[var(--hairline)]">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
        {/* Section header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 mb-12 border-b border-[var(--hairline)]">
          <div>
            <div className="text-xs font-mono text-[var(--ink-muted)] mb-2">
              Раздел 01 · Доктрина и официальные каналы
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--ink)] tracking-tight">
              01. О фракции
            </h2>
          </div>
          <div className="text-xs font-mono text-[var(--ink-muted)]">
            Народная Социалистическая Республика Албания
          </div>
        </div>

        {/* Clean editorial composition without passport card */}
        <div className="max-w-4xl">
          <div className="font-serif text-[16.5px] leading-[1.82] text-[var(--ink)] max-w-prose space-y-6">
            <p className="first-letter:text-5xl first-letter:font-display first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-[0.85] first-letter:text-[var(--stamp)]">
              Народная Социалистическая Республика Албания (НСРА) в пространстве
              Roblox-игры Cold War воспроизводит образ закрытого балканского государства
              эпохи Холодной войны. В основе нашей фракции лежит строгая дисциплина по
              Конституции НСРА, слаженные батальоны и историческая эстетика
              «государства-крепости».
            </p>

            <p>
              Основу сухопутных операций составляет Албанская народная армия (АНА) и ее
              батальоны, действующие вместе с Советским контингентом, а флотские события
              ВМФ проходят на отдельной площадке Dead Ahead. Внутренние распоряжения и
              допуски, такие как <RedactedText text="план сектора «Дайти-78»" /> и
              оперативные сводки <RedactedText text="объединенного командования НСРА" />,
              ведутся в закрытом архивном контуре.
            </p>

            <p className="text-xs font-mono text-[var(--ink-muted)] pt-1">
              Примечание: нажмите на зачерненные полосы цензуры выше, чтобы раскрыть или
              скрыть фрагменты.
            </p>
          </div>

          {/* Official Motto Quote */}
          <blockquote className="my-10 py-6 border-t border-b border-[var(--hairline-strong)] max-w-2xl">
            <p className="font-serif italic text-2xl sm:text-3xl leading-snug text-[var(--ink)]">
              «Там, где чёрт сломает ногу — Албания найдёт дорогу!»
            </p>
            <footer className="mt-3 text-xs font-mono text-[var(--ink-muted)]">
              Девиз фракции НСРА · Архивный фонд № 1976
            </footer>
          </blockquote>
        </div>

        {/* Three doctrine pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {ABOUT_PILLARS.map((pillar) => (
            <div
              key={pillar.index}
              className="pt-4 border-t border-[var(--hairline)] flex flex-col gap-2"
            >
              <div className="text-xs font-mono text-[var(--stamp)] tabular-nums">
                Пункт {pillar.index}
              </div>
              <h3 className="font-display text-xl font-semibold text-[var(--ink)]">
                {pillar.title}
              </h3>
              <p className="font-mono text-xs sm:text-[13px] leading-[1.65] text-[var(--ink-muted)]">
                {pillar.text}
              </p>
            </div>
          ))}
        </div>

        {/* Official Links & Constitution Registry Bar */}
        <div className="border border-[var(--hairline-strong)] bg-[var(--surface)] p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-5 border-b border-[var(--hairline)]">
            <div className="font-display text-xl font-semibold text-[var(--ink)]">
              Официальные серверы и Конституция НСРА
            </div>
            <div className="text-xs font-mono text-[var(--ink-muted)]">
              Прямые ссылки на Discord и свод правил
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <a
              href={OFFICIAL_LINKS.nsraDiscord}
              target="_blank"
              rel="noopener noreferrer"
              className="group border border-[var(--hairline)] bg-[var(--canvas)] p-4 flex flex-col justify-between gap-3 hover:border-[var(--stamp)] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--stamp)]"
            >
              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--ink-muted)] mb-1">
                  Discord · Основной
                </div>
                <div className="font-display text-lg font-semibold text-[var(--ink)] group-hover:text-[var(--stamp)] transition-colors">
                  Сервер НСРА
                </div>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--ink-muted)] group-hover:text-[var(--ink)]">
                <span>Перейти в Discord</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </div>
            </a>

            <a
              href={OFFICIAL_LINKS.sovietDiscord}
              target="_blank"
              rel="noopener noreferrer"
              className="group border border-[var(--hairline)] bg-[var(--canvas)] p-4 flex flex-col justify-between gap-3 hover:border-[var(--stamp)] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--stamp)]"
            >
              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--ink-muted)] mb-1">
                  Discord · Саб-фракция
                </div>
                <div className="font-display text-lg font-semibold text-[var(--ink)] group-hover:text-[var(--stamp)] transition-colors">
                  Советский Контингент
                </div>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--ink-muted)] group-hover:text-[var(--ink)]">
                <span>Перейти в Discord</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </div>
            </a>

            <a
              href={OFFICIAL_LINKS.vmfDiscord}
              target="_blank"
              rel="noopener noreferrer"
              className="group border border-[var(--hairline)] bg-[var(--canvas)] p-4 flex flex-col justify-between gap-3 hover:border-[var(--stamp)] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--stamp)]"
            >
              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--ink-muted)] mb-1">
                  Discord · Dead Ahead
                </div>
                <div className="font-display text-lg font-semibold text-[var(--ink)] group-hover:text-[var(--stamp)] transition-colors">
                  Сервер ВМФ
                </div>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--ink-muted)] group-hover:text-[var(--ink)]">
                <span>Перейти в Discord</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </div>
            </a>

            <button
              type="button"
              onClick={onOpenConstitution}
              className="group text-left border border-[var(--stamp)] bg-[var(--canvas)] p-4 flex flex-col justify-between gap-3 hover:bg-[var(--stamp)] hover:text-[#F7F4EC] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--stamp)]"
            >
              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--stamp)] group-hover:text-[#F7F4EC]/80 mb-1">
                  Документ · 7 глав
                </div>
                <div className="font-display text-lg font-semibold text-[var(--ink)] group-hover:text-[#F7F4EC] transition-colors">
                  Конституция НСРА
                </div>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--stamp)] group-hover:text-[#F7F4EC]">
                <BookOpen className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Открыть текст</span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
