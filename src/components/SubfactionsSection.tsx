import { useEffect, useState } from 'react';
import { ArrowUpRight, ExternalLink, X } from 'lucide-react';
import {
  MAIN_ARMY_UNIT,
  SUBFACTIONS,
  type MilitaryUnitDossier,
} from '../data/factionData';
import type { Translations } from '../data/i18n';
import { ArchivalImage } from './ArchivalGraphics';

interface SubfactionsSectionProps {
  t: Translations['subfactions'];
}

export function SubfactionsSection({ t }: SubfactionsSectionProps) {
  const [activeDossier, setActiveDossier] = useState<MilitaryUnitDossier | null>(null);

  useEffect(() => {
    if (!activeDossier) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveDossier(null);
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeDossier]);

  return (
    <section id="subfactions" className="py-16 lg:py-24 border-b border-[var(--hairline)]">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
        {/* Section header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 mb-10 border-b border-[var(--hairline)]">
          <div>
            <div className="text-xs font-mono text-[var(--ink-muted)] mb-2">{t.kicker}</div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--ink)] tracking-tight">
              {t.title}
            </h2>
          </div>
          <div className="text-xs font-mono text-[var(--ink-muted)] tabular-nums">
            {t.countLabel}
          </div>
        </div>

        {/* Tier 1: Main Military Unit (ANA) */}
        <div className="mb-12">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4 text-xs font-mono text-[var(--ink-muted)]">
            <span className="uppercase tracking-wider text-[var(--ink)]">
              {t.mainUnitHeading}
            </span>
            <span>{t.mainUnitSub}</span>
          </div>

          <article className="border border-[var(--hairline-strong)] bg-[var(--surface)] p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 flex flex-col">
              <ArchivalImage
                src={MAIN_ARMY_UNIT.image}
                alt={`${MAIN_ARMY_UNIT.name}`}
                caption={MAIN_ARMY_UNIT.imageCaption}
                aspectClass="aspect-[4/3] lg:aspect-auto lg:flex-1 lg:min-h-[260px]"
                className="h-full"
              />
            </div>

            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-[var(--ink-muted)] mb-3">
                  <span className="tabular-nums">{MAIN_ARMY_UNIT.fileNumber}</span>
                  <span>{MAIN_ARMY_UNIT.gamePlatform}</span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--ink)] leading-snug">
                  {MAIN_ARMY_UNIT.name}
                </h3>
                <div className="text-xs font-mono text-[var(--ink-muted)] mt-1 mb-5">
                  {MAIN_ARMY_UNIT.albanianName}
                </div>

                <p className="font-serif text-[15.5px] leading-[1.78] text-[var(--ink)] mb-6">
                  {MAIN_ARMY_UNIT.summary}
                </p>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-t border-[var(--hairline)] text-xs font-mono">
                  <div>
                    <dt className="text-[var(--ink-muted)] mb-1">{t.platformLabel}</dt>
                    <dd className="text-[var(--ink)]">{MAIN_ARMY_UNIT.gamePlatform}</dd>
                  </div>
                  <div>
                    <dt className="text-[var(--ink-muted)] mb-1">{t.hqLabel}</dt>
                    <dd className="text-[var(--ink)]">{MAIN_ARMY_UNIT.headquarters}</dd>
                  </div>
                </dl>
              </div>

              <div className="pt-4 border-t border-[var(--hairline)] flex flex-wrap items-center justify-between gap-3">
                <span className="archival-stamp">{MAIN_ARMY_UNIT.classification}</span>

                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={MAIN_ARMY_UNIT.discordUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 text-xs font-mono bg-[var(--stamp)] text-[#F7F4EC] hover:bg-[var(--stamp-hover)] transition-colors duration-150 whitespace-nowrap shrink-0"
                  >
                    <span>{MAIN_ARMY_UNIT.discordLabel}</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={() => setActiveDossier(MAIN_ARMY_UNIT)}
                    className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 text-xs font-mono text-[var(--ink)] border border-[var(--hairline-strong)] bg-[var(--canvas)] hover:border-[var(--stamp)] hover:text-[var(--stamp)] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>{t.openAnaDossier}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </article>
        </div>

        {/* Tier 2: Official Sub-factions */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-5 text-xs font-mono text-[var(--ink-muted)]">
            <span className="uppercase tracking-wider text-[var(--ink)]">
              {t.subfactionsHeading}
            </span>
            <span>{t.subfactionsSub}</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {SUBFACTIONS.map((item) => (
              <article
                key={item.id}
                className="border border-[var(--hairline)] bg-[var(--surface)] p-6 flex flex-col justify-between transition-colors duration-150 hover:border-[var(--hairline-strong)]"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[var(--ink-muted)] mb-4">
                    <span className="tabular-nums">{item.fileNumber}</span>
                    <span className={item.id === 'vmf' ? 'text-[var(--stamp)]' : ''}>
                      {item.gamePlatform}
                    </span>
                  </div>

                  <ArchivalImage
                    src={item.image}
                    alt={item.name}
                    caption={item.imageCaption}
                    aspectClass="aspect-[4/3]"
                    className="mb-5"
                  />

                  <div className="mb-4">
                    <h3 className="font-display text-2xl font-semibold text-[var(--ink)] leading-snug">
                      {item.name}
                    </h3>
                    <div className="text-xs font-mono text-[var(--ink-muted)] mt-1">
                      {item.albanianName}
                    </div>
                    {item.motto && (
                      <div className="mt-2 font-serif italic text-sm font-semibold text-[var(--stamp)]">
                        {item.motto}
                      </div>
                    )}
                  </div>

                  <p className="font-mono text-xs sm:text-[13.5px] leading-[1.7] text-[var(--ink-muted)] mb-5">
                    {item.summary}
                  </p>

                  {item.draftNotice && (
                    <div className="text-[11px] font-mono text-[var(--stamp)] pb-5">
                      {t.archiveNotePrefix} {item.draftNotice}
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t border-[var(--hairline)] flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={item.discordUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 text-xs font-mono bg-[var(--stamp)] text-[#F7F4EC] hover:bg-[var(--stamp-hover)] transition-colors duration-150 whitespace-nowrap shrink-0"
                  >
                    <span>{item.discordLabel}</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={() => setActiveDossier(item)}
                    className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 text-xs font-mono text-[var(--ink)] border border-[var(--hairline-strong)] bg-[var(--canvas)] hover:border-[var(--stamp)] hover:text-[var(--stamp)] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>{t.openDossier}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Unit / Subfaction Dossier Modal */}
      {activeDossier && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="subfaction-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-xs"
          onClick={() => setActiveDossier(null)}
        >
          <div
            className="w-full max-w-3xl max-h-[90vh] overflow-y-auto border border-[var(--hairline-strong)] bg-[var(--canvas)] text-[var(--ink)] p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-5 mb-6 border-b border-[var(--hairline)]">
              <div>
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-[var(--ink-muted)] mb-2">
                  <span className="tabular-nums">{activeDossier.fileNumber}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeDossier.code}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeDossier.gamePlatform}</span>
                </div>
                <h3
                  id="subfaction-modal-title"
                  className="font-display text-2xl sm:text-3xl font-semibold text-[var(--ink)] leading-tight"
                >
                  {activeDossier.name}
                </h3>
                <div className="text-xs font-mono text-[var(--ink-muted)] mt-1">
                  {activeDossier.albanianName}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setActiveDossier(null)}
                aria-label={t.closeDossier}
                className="inline-flex items-center justify-center w-10 h-10 border border-[var(--hairline-strong)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--stamp)] hover:text-[var(--stamp)] shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
              <span className="archival-stamp">{activeDossier.classification}</span>
              <span className="text-xs font-mono text-[var(--ink-muted)]">
                {t.hqLabel}: {activeDossier.headquarters}
              </span>
            </div>

            <ArchivalImage
              src={activeDossier.image}
              alt={activeDossier.name}
              caption={activeDossier.imageCaption}
              aspectClass="aspect-[16/9]"
              className="mb-6"
            />

            {activeDossier.motto && (
              <blockquote className="mb-5 py-3 px-4 border-l-2 border-[var(--stamp)] bg-[var(--surface)] font-serif italic text-lg font-semibold text-[var(--ink)]">
                {activeDossier.motto}
              </blockquote>
            )}

            <p className="font-serif text-[15.5px] leading-[1.82] text-[var(--ink)] whitespace-pre-line mb-6">
              {activeDossier.description}
            </p>

            {activeDossier.highlights && activeDossier.highlights.length > 0 && (
              <div className="py-5 border-t border-[var(--hairline)]">
                <div className="text-xs font-mono uppercase tracking-wider text-[var(--ink-muted)] mb-3">
                  {t.highlightsHeading}
                </div>
                <ul className="space-y-2.5 font-mono text-xs sm:text-[13px] leading-relaxed text-[var(--ink)]">
                  {activeDossier.highlights.map((note) => (
                    <li key={note} className="flex items-start gap-2.5">
                      <span className="text-[var(--stamp)] shrink-0">▪</span>
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="py-5 border-t border-[var(--hairline)]">
              <div className="text-xs font-mono uppercase tracking-wider text-[var(--ink-muted)] mb-3">
                {t.tasksHeading}
              </div>
              <ol className="space-y-2.5 font-mono text-xs sm:text-[13px] leading-relaxed text-[var(--ink)]">
                {activeDossier.tasks.map((task, index) => (
                  <li key={task} className="flex items-start gap-3">
                    <span className="text-[var(--stamp)] tabular-nums shrink-0">
                      0{index + 1}.
                    </span>
                    <span>{task}</span>
                  </li>
                ))}
              </ol>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-5 border-t border-[var(--hairline)]">
              <div>
                <dt className="text-[11px] font-mono uppercase tracking-wider text-[var(--ink-muted)] mb-1">
                  {t.subordinationLabel}
                </dt>
                <dd className="text-xs sm:text-[13px] font-mono text-[var(--ink)]">
                  {activeDossier.subordination}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-mono uppercase tracking-wider text-[var(--ink-muted)] mb-1">
                  {t.platformLabel}
                </dt>
                <dd className="text-xs sm:text-[13px] font-mono text-[var(--ink)]">
                  {activeDossier.gamePlatform}
                </dd>
              </div>
            </dl>

            <div className="pt-5 border-t border-[var(--hairline)] flex flex-wrap items-center justify-between gap-3">
              <a
                href={activeDossier.discordUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 text-xs font-mono bg-[var(--stamp)] text-[#F7F4EC] hover:bg-[var(--stamp-hover)] transition-colors"
              >
                <span>{activeDossier.discordLabel}</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => setActiveDossier(null)}
                className="min-h-[40px] px-5 py-2 text-xs font-mono border border-[var(--hairline-strong)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--stamp)] cursor-pointer transition-colors"
              >
                {t.closeDossier}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
