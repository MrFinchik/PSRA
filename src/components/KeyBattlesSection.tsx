import { useEffect, useMemo, useState } from 'react';
import { Check, Copy, FileText, Search, X } from 'lucide-react';
import {
  DEPLOYMENT_MEDIA,
  KEY_BATTLES,
  type BattleCategory,
  type KeyBattleRecord,
} from '../data/factionData';
import type { Translations } from '../data/i18n';
import { ArchivalImage } from './ArchivalGraphics';

type BattleFilter = 'all' | BattleCategory;

interface KeyBattlesSectionProps {
  t: Translations['battles'];
}

export function KeyBattlesSection({ t }: KeyBattlesSectionProps) {
  const [filter, setFilter] = useState<BattleFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeBattle, setActiveBattle] = useState<KeyBattleRecord | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const categoryLabels: Record<BattleCategory, string> = {
    defense: t.filterDefense,
    offensive: t.filterOffensive,
    joint: t.filterJoint,
  };

  const filteredBattles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return KEY_BATTLES.filter((battle) => {
      const matchesCat = filter === 'all' || battle.category === filter;
      const matchesQuery =
        q.length === 0 ||
        battle.title.toLowerCase().includes(q) ||
        battle.code.toLowerCase().includes(q) ||
        battle.location.toLowerCase().includes(q) ||
        battle.summary.toLowerCase().includes(q) ||
        battle.units.some((u) => u.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });
  }, [filter, searchQuery]);

  useEffect(() => {
    if (!activeBattle) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveBattle(null);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeBattle]);

  const handleCopy = async (battle: KeyBattleRecord) => {
    const text = [
      `${battle.code} · ${battle.date} · ${categoryLabels[battle.category]}`,
      battle.title,
      `${t.locationLabel}: ${battle.location}`,
      `${t.forcesLabel}: ${battle.units.join(', ')}`,
      `${t.resultLabel}: ${battle.outcome}`,
      '',
      battle.report,
    ].join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(battle.id);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <section id="battles" className="py-16 lg:py-24 border-b border-[var(--hairline)]">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
        {/* Section header (read-only, no add/edit buttons) */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 mb-10 border-b border-[var(--hairline)]">
          <div>
            <div className="text-xs font-mono text-[var(--ink-muted)] mb-2">{t.kicker}</div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--ink)] tracking-tight">
              {t.title}
            </h2>
          </div>

          <div className="text-xs font-mono text-[var(--ink-muted)] tabular-nums">
            {t.totalLabel}: {KEY_BATTLES.length}
          </div>
        </div>

        {/* Documentary Lead Strip */}
        <div className="win-panel grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-10 border border-[var(--hairline)] bg-[var(--surface)] p-6">
          <div className="lg:col-span-5 flex flex-col">
            <ArchivalImage
              src={DEPLOYMENT_MEDIA.image}
              alt={DEPLOYMENT_MEDIA.alt}
              caption={DEPLOYMENT_MEDIA.caption}
              aspectClass="aspect-[16/9] lg:aspect-auto lg:flex-1 lg:min-h-[210px]"
              className="h-full"
            />
          </div>
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <div className="text-xs font-mono text-[var(--stamp)] uppercase tracking-wider mb-2">
                {t.logKicker}
              </div>
              <h3 className="font-display text-2xl font-semibold text-[var(--ink)] mb-3">
                {t.logHeading}
              </h3>
              <p className="font-mono text-xs sm:text-[13.5px] leading-[1.72] text-[var(--ink-muted)] mb-5">
                {t.logText}
              </p>
            </div>
            <div className="pt-4 border-t border-[var(--hairline)] flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono text-[var(--ink-muted)] tabular-nums">
              <span>
                {t.totalLabel}: {KEY_BATTLES.length}
              </span>
              <span aria-hidden="true">·</span>
              <span>{t.sectorSummaryLabel}</span>
            </div>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
          <div
            role="tablist"
            aria-label={t.title}
            className="flex flex-wrap items-center gap-1 p-1 border border-[var(--hairline)] bg-[var(--surface)]"
          >
            {(
              [
                { id: 'all', label: t.filterAll },
                { id: 'defense', label: t.filterDefense },
                { id: 'offensive', label: t.filterOffensive },
                { id: 'joint', label: t.filterJoint },
              ] as const
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`min-h-[36px] px-3.5 py-1.5 text-xs font-mono transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[var(--ink)] text-[var(--canvas)]'
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search
              className="w-4 h-4 text-[var(--ink-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              aria-label={t.searchPlaceholder}
              className="w-full min-h-[40px] pl-9 pr-3 py-2 text-xs font-mono bg-[var(--surface)] border border-[var(--hairline)] text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:outline-none focus:border-[var(--stamp)]"
            />
          </div>
        </div>

        {/* Key Battles List */}
        <div className="win-panel border border-[var(--hairline)] bg-[var(--surface)] divide-y divide-[var(--hairline)]">
          {filteredBattles.length === 0 ? (
            <div className="p-10 text-center font-mono text-sm text-[var(--ink-muted)]">
              {t.emptyText}{' '}
              <button
                type="button"
                onClick={() => {
                  setFilter('all');
                  setSearchQuery('');
                }}
                className="underline text-[var(--stamp)] cursor-pointer ml-1"
              >
                {t.showAllBtn}
              </button>
            </div>
          ) : (
            filteredBattles.map((battle) => (
              <div
                key={battle.id}
                className="p-5 sm:px-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5 hover:bg-[var(--surface-elevated)]/70 transition-colors duration-150"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-[var(--ink-muted)] mb-1.5">
                    <span className="text-[var(--stamp)] tabular-nums">{battle.code}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{battle.date}</span>
                    <span aria-hidden="true">·</span>
                    <span>{categoryLabels[battle.category]}</span>
                    <span aria-hidden="true">·</span>
                    <span>{battle.location}</span>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-[var(--ink)] leading-snug">
                    {battle.title}
                  </h3>

                  <p className="mt-1.5 text-xs sm:text-[13px] font-mono text-[var(--ink-muted)] leading-relaxed">
                    {battle.summary}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-[var(--ink)]">
                    <span className="text-[var(--ink-muted)]">{t.unitsLabel}</span>
                    <span>{battle.units.join(' · ')}</span>
                    <span aria-hidden="true" className="text-[var(--ink-muted)]">
                      /
                    </span>
                    <span className="text-[var(--ink-muted)]">{t.outcomeLabel}</span>
                    <span className="text-[var(--stamp)] font-semibold">{battle.outcome}</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => setActiveBattle(battle)}
                    className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 text-xs font-mono border border-[var(--hairline-strong)] bg-[var(--canvas)] text-[var(--ink)] hover:border-[var(--stamp)] hover:text-[var(--stamp)] transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--stamp)]"
                  >
                    <FileText className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{t.openReportBtn}</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Read-only Battle Summary Modal */}
      {activeBattle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="battle-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-xs"
          onClick={() => setActiveBattle(null)}
        >
          <div
            className="win-panel w-full max-w-3xl max-h-[90vh] overflow-y-auto border border-[var(--hairline-strong)] bg-[var(--canvas)] text-[var(--ink)] p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-5 mb-6 border-b border-[var(--hairline)]">
              <div>
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-[var(--ink-muted)] mb-2">
                  <span className="text-[var(--stamp)] tabular-nums">{activeBattle.code}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{activeBattle.date}</span>
                  <span aria-hidden="true">·</span>
                  <span>{categoryLabels[activeBattle.category]}</span>
                </div>
                <h3
                  id="battle-modal-title"
                  className="font-display text-2xl sm:text-3xl font-semibold text-[var(--ink)] leading-tight"
                >
                  {activeBattle.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActiveBattle(null)}
                aria-label={t.closeBtn}
                className="inline-flex items-center justify-center w-10 h-10 border border-[var(--hairline-strong)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--stamp)] shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 pb-5 mb-6 border-b border-[var(--hairline)] text-xs font-mono">
              <div>
                <dt className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)] mb-1">
                  {t.locationLabel}
                </dt>
                <dd className="text-[var(--ink)]">{activeBattle.location}</dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)] mb-1">
                  {t.forcesLabel}
                </dt>
                <dd className="text-[var(--ink)]">{activeBattle.units.join(' · ')}</dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)] mb-1">
                  {t.resultLabel}
                </dt>
                <dd className="text-[var(--stamp)] font-semibold">{activeBattle.outcome}</dd>
              </div>
            </dl>

            <div className="border border-[var(--hairline)] bg-[var(--surface)] p-6 mb-6">
              <div className="font-serif text-[16px] leading-[1.82] text-[var(--ink)] whitespace-pre-line max-w-prose">
                {activeBattle.report}
              </div>
            </div>

            <div className="pt-4 border-t border-[var(--hairline)] flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => handleCopy(activeBattle)}
                className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 text-xs font-mono border border-[var(--hairline-strong)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--stamp)] transition-colors cursor-pointer"
              >
                {copiedId === activeBattle.id ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[var(--stamp)]" aria-hidden="true" />
                    <span>{t.copiedBtn}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.copyBtn}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setActiveBattle(null)}
                className="min-h-[40px] px-5 py-2 text-xs font-mono bg-[var(--stamp)] text-[#F7F4EC] hover:bg-[var(--stamp-hover)] transition-colors cursor-pointer"
              >
                {t.closeBtn}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
