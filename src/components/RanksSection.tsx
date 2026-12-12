import { useMemo, useState } from 'react';
import { ArrowDownRight, ChevronDown, ChevronUp, Search } from 'lucide-react';
import {
  FACTION_RANKS,
  RANK_CATEGORY_LABELS,
  type FactionRank,
  type RankCategory,
} from '../data/factionData';
import { RankEpaulette } from './ArchivalGraphics';

const CATEGORY_ORDER: RankCategory[] = ['all', 'enlisted', 'nco', 'warrant', 'officer', 'command'];

export function RanksSection() {
  const [activeCategory, setActiveCategory] = useState<RankCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRankId, setSelectedRankId] = useState<string>(FACTION_RANKS[0].id);

  const filteredRanks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return FACTION_RANKS.filter((rank) => {
      const matchesCategory = activeCategory === 'all' || rank.category === activeCategory;
      const matchesQuery =
        q.length === 0 ||
        rank.title.toLowerCase().includes(q) ||
        rank.albanianTitle.toLowerCase().includes(q) ||
        rank.code.toLowerCase().includes(q) ||
        rank.branch.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, searchQuery]);

  const toggleRank = (rank: FactionRank) => {
    setSelectedRankId((prev) => (prev === rank.id ? '' : rank.id));
  };

  return (
    <section id="ranks" className="py-16 lg:py-24 border-b border-[var(--hairline)]">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
        {/* Section header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 mb-8 border-b border-[var(--hairline)]">
          <div>
            <div className="text-xs font-mono text-[var(--ink-muted)] mb-2">
              Раздел 02 · Воинская вертикаль (должности ЦК вынесены в главу 03)
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--ink)] tracking-tight">
              02. Звания фракции
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-mono">
            <span className="text-[var(--ink-muted)] tabular-nums">
              Показано {filteredRanks.length} из {FACTION_RANKS.length} званий
            </span>
            <a
              href="#command"
              className="inline-flex items-center gap-1 text-[var(--stamp)] hover:underline whitespace-nowrap"
            >
              <span>К должностям ЦК</span>
              <ArrowDownRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Filter & Search Toolbar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
          <div
            role="tablist"
            aria-label="Фильтр званий по категориям"
            className="flex flex-wrap items-center gap-1 p-1 border border-[var(--hairline)] bg-[var(--surface)]"
          >
            {CATEGORY_ORDER.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[36px] px-3 py-1.5 text-xs font-mono transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--stamp)] ${
                    isActive
                      ? 'bg-[var(--ink)] text-[var(--canvas)]'
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                  }`}
                >
                  {RANK_CATEGORY_LABELS[category]}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-64 shrink-0">
            <Search
              className="w-4 h-4 text-[var(--ink-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Поиск звания или кода..."
              aria-label="Поиск звания или кода"
              className="w-full min-h-[40px] pl-9 pr-3 py-2 text-xs font-mono bg-[var(--surface)] border border-[var(--hairline)] text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:outline-none focus:border-[var(--stamp)]"
            />
          </div>
        </div>

        {/* Archival Rank Table */}
        <div className="border border-[var(--hairline)] bg-[var(--surface)]">
          <div className="hidden md:grid grid-cols-12 gap-4 px-5 py-3 text-[11px] font-mono uppercase tracking-wider text-[var(--ink-muted)] border-b border-[var(--hairline-strong)] bg-[var(--surface-elevated)]">
            <div className="col-span-1">Код</div>
            <div className="col-span-2">Погон</div>
            <div className="col-span-4">Звание / Shqip</div>
            <div className="col-span-2">Состав</div>
            <div className="col-span-2">Допуск</div>
            <div className="col-span-1 text-right">Карта</div>
          </div>

          {filteredRanks.length === 0 ? (
            <div className="p-10 text-center font-mono text-sm text-[var(--ink-muted)]">
              По запросу «{searchQuery}» звания не найдены.{' '}
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('all');
                  setSearchQuery('');
                }}
                className="underline text-[var(--stamp)] hover:text-[var(--stamp-hover)] cursor-pointer ml-1"
              >
                Сбросить фильтр
              </button>
            </div>
          ) : (
            <div className="divide-y divide-[var(--hairline)]">
              {filteredRanks.map((rank) => {
                const isExpanded = selectedRankId === rank.id;
                return (
                  <div key={rank.id} className="transition-colors duration-150">
                    <button
                      type="button"
                      onClick={() => toggleRank(rank)}
                      aria-expanded={isExpanded}
                      className={`w-full text-left px-5 py-4 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 items-center cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[var(--stamp)] ${
                        isExpanded
                          ? 'bg-[var(--surface-elevated)]'
                          : 'hover:bg-[var(--surface-elevated)]/70'
                      }`}
                    >
                      <div className="md:col-span-1 flex items-center justify-between md:block">
                        <span className="font-mono text-xs text-[var(--stamp)] tabular-nums">
                          {rank.code}
                        </span>
                        <span className="md:hidden text-xs font-mono text-[var(--ink-muted)]">
                          {rank.categoryLabel}
                        </span>
                      </div>

                      <div className="md:col-span-2 flex items-center text-[var(--ink)]">
                        <RankEpaulette insignia={rank.insignia} />
                      </div>

                      <div className="md:col-span-4 min-w-0">
                        <div className="font-display text-lg font-semibold text-[var(--ink)] leading-snug">
                          {rank.title}
                        </div>
                        <div className="text-xs font-mono text-[var(--ink-muted)]">
                          {rank.albanianTitle} · {rank.branch}
                        </div>
                      </div>

                      <div className="hidden md:block md:col-span-2 text-xs font-mono text-[var(--ink-muted)]">
                        {rank.categoryLabel}
                      </div>

                      <div className="md:col-span-2 text-xs font-mono text-[var(--ink)]">
                        {rank.clearance}
                      </div>

                      <div className="md:col-span-1 flex items-center justify-end gap-1 text-xs font-mono text-[var(--ink-muted)]">
                        <span className="md:hidden">
                          {isExpanded ? 'Свернуть' : 'Подробнее'}
                        </span>
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4 text-[var(--stamp)]" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="w-4 h-4" aria-hidden="true" />
                        )}
                      </div>
                    </button>

                    {isExpanded && (
                      <div className="px-5 pb-5 pt-3 border-t border-[var(--hairline)] bg-[var(--canvas)]">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                          <div>
                            <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--ink-muted)] mb-1.5">
                              Служебные обязанности
                            </div>
                            <p className="text-xs sm:text-[13px] font-mono leading-relaxed text-[var(--ink)]">
                              {rank.duties}
                            </p>
                          </div>
                          <div>
                            <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--ink-muted)] mb-1.5">
                              Условия присвоения
                            </div>
                            <p className="text-xs sm:text-[13px] font-mono leading-relaxed text-[var(--ink)]">
                              {rank.requirements}
                            </p>
                          </div>
                          <div>
                            <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--ink-muted)] mb-1.5">
                              Полномочия
                            </div>
                            <p className="text-xs sm:text-[13px] font-mono leading-relaxed text-[var(--ink)]">
                              {rank.authority}
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
