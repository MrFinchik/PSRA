import { useMemo, useState } from 'react';
import { Anchor, ArrowDownRight, ChevronDown, ChevronUp, Search, Shield } from 'lucide-react';
import {
  FACTION_RANKS,
  NAVAL_GROUP_LABELS,
  NAVAL_RANKS,
  RANK_CATEGORY_LABELS,
  type FactionRank,
  type NavalRankGroup,
  type RankCategory,
} from '../data/factionData';
import { RankEpaulette } from './ArchivalGraphics';

const ARMY_CATEGORY_ORDER: RankCategory[] = [
  'all',
  'enlisted',
  'nco',
  'warrant',
  'officer',
  'command',
];

const NAVAL_GROUP_ORDER: NavalRankGroup[] = [
  'all',
  'flag',
  'senior',
  'junior',
  'warrant',
  'enlisted',
];

type RankBranchTab = 'army' | 'navy';

export function RanksSection() {
  const [branchTab, setBranchTab] = useState<RankBranchTab>('army');
  const [activeCategory, setActiveCategory] = useState<RankCategory>('all');
  const [activeNavalGroup, setActiveNavalGroup] = useState<NavalRankGroup>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRankId, setSelectedRankId] = useState<string>(FACTION_RANKS[0].id);

  const filteredArmyRanks = useMemo(() => {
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

  const filteredNavalRanks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return NAVAL_RANKS.filter((rank) => {
      const matchesGroup = activeNavalGroup === 'all' || rank.group === activeNavalGroup;
      const matchesQuery =
        q.length === 0 ||
        rank.navalTitle.toLowerCase().includes(q) ||
        rank.shortTitle.toLowerCase().includes(q) ||
        rank.armyEquivalent.toLowerCase().includes(q) ||
        rank.code.toLowerCase().includes(q);
      return matchesGroup && matchesQuery;
    });
  }, [activeNavalGroup, searchQuery]);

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
              Раздел 02 · Сухопутные силы АНА и Звания Флота (ВМФ АНА)
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--ink)] tracking-tight">
              02. Звания фракции
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-mono">
            <span className="text-[var(--ink-muted)] tabular-nums">
              {branchTab === 'army'
                ? `АНА: ${filteredArmyRanks.length} из ${FACTION_RANKS.length}`
                : `ВМФ АНА: ${filteredNavalRanks.length} из ${NAVAL_RANKS.length}`}
            </span>
            <a
              href="#command"
              className="inline-flex items-center gap-1 text-[var(--stamp)] hover:underline whitespace-nowrap"
            >
              <span>К высшим чинам и ЦК</span>
              <ArrowDownRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Primary Branch Switch: Сухопутные силы vs Звания Флота */}
        <div className="flex flex-wrap items-center gap-3 mb-6">
          <button
            type="button"
            onClick={() => {
              setBranchTab('army');
              setSearchQuery('');
            }}
            aria-pressed={branchTab === 'army'}
            className={`inline-flex items-center gap-2 min-h-[42px] px-4 py-2 text-xs sm:text-sm font-mono border transition-colors duration-150 whitespace-nowrap cursor-pointer ${
              branchTab === 'army'
                ? 'bg-[var(--stamp)] text-[#F7F4EC] border-[var(--stamp)]'
                : 'bg-[var(--surface)] text-[var(--ink)] border-[var(--hairline-strong)] hover:border-[var(--stamp)]'
            }`}
          >
            <Shield className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Сухопутные силы (АНА · {FACTION_RANKS.length})</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setBranchTab('navy');
              setSearchQuery('');
            }}
            aria-pressed={branchTab === 'navy'}
            className={`inline-flex items-center gap-2 min-h-[42px] px-4 py-2 text-xs sm:text-sm font-mono border transition-colors duration-150 whitespace-nowrap cursor-pointer ${
              branchTab === 'navy'
                ? 'bg-[var(--stamp)] text-[#F7F4EC] border-[var(--stamp)]'
                : 'bg-[var(--surface)] text-[var(--ink)] border-[var(--hairline-strong)] hover:border-[var(--stamp)]'
            }`}
          >
            <Anchor className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Звания Флота (ВМФ АНА · {NAVAL_RANKS.length})</span>
          </button>
        </div>

        {/* Sub-filter & Search Toolbar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
          {branchTab === 'army' ? (
            <div
              role="tablist"
              aria-label="Фильтр сухопутных званий"
              className="flex flex-wrap items-center gap-1 p-1 border border-[var(--hairline)] bg-[var(--surface)]"
            >
              {ARMY_CATEGORY_ORDER.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`min-h-[36px] px-3 py-1.5 text-xs font-mono transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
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
          ) : (
            <div
              role="tablist"
              aria-label="Фильтр званий флота ВМФ"
              className="flex flex-wrap items-center gap-1 p-1 border border-[var(--hairline)] bg-[var(--surface)]"
            >
              {NAVAL_GROUP_ORDER.map((group) => {
                const isActive = activeNavalGroup === group;
                return (
                  <button
                    key={group}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveNavalGroup(group)}
                    className={`min-h-[36px] px-3 py-1.5 text-xs font-mono transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[var(--ink)] text-[var(--canvas)]'
                        : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {NAVAL_GROUP_LABELS[group]}
                  </button>
                );
              })}
            </div>
          )}

          <div className="relative w-full lg:w-64 shrink-0">
            <Search
              className="w-4 h-4 text-[var(--ink-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                branchTab === 'army' ? 'Поиск звания АНА...' : 'Поиск звания ВМФ или аналога...'
              }
              aria-label="Поиск звания"
              className="w-full min-h-[40px] pl-9 pr-3 py-2 text-xs font-mono bg-[var(--surface)] border border-[var(--hairline)] text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:outline-none focus:border-[var(--stamp)]"
            />
          </div>
        </div>

        {/* ARMY RANKS TABLE */}
        {branchTab === 'army' ? (
          <div className="border border-[var(--hairline)] bg-[var(--surface)]">
            <div className="hidden md:grid grid-cols-12 gap-4 px-5 py-3 text-[11px] font-mono uppercase tracking-wider text-[var(--ink-muted)] border-b border-[var(--hairline-strong)] bg-[var(--surface-elevated)]">
              <div className="col-span-1">Код</div>
              <div className="col-span-2">Погон</div>
              <div className="col-span-4">Звание / Shqip</div>
              <div className="col-span-2">Состав</div>
              <div className="col-span-2">Допуск</div>
              <div className="col-span-1 text-right">Карта</div>
            </div>

            {filteredArmyRanks.length === 0 ? (
              <div className="p-10 text-center font-mono text-sm text-[var(--ink-muted)]">
                По запросу «{searchQuery}» звания не найдены.{' '}
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory('all');
                    setSearchQuery('');
                  }}
                  className="underline text-[var(--stamp)] cursor-pointer ml-1"
                >
                  Сбросить фильтр
                </button>
              </div>
            ) : (
              <div className="divide-y divide-[var(--hairline)]">
                {filteredArmyRanks.map((rank) => {
                  const isExpanded = selectedRankId === rank.id;
                  return (
                    <div key={rank.id}>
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
        ) : (
          /* NAVY RANKS TABLE (Звания ВМФ АНА) */
          <div className="border border-[var(--hairline)] bg-[var(--surface)]">
            <div className="px-5 py-3.5 border-b border-[var(--hairline)] bg-[var(--canvas)] flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
              <span className="text-[var(--ink)]">
                Звания ВМФ АНА — сопоставление с сухопутными силами и официальные сокращения
              </span>
              <span className="text-[var(--stamp)]">Игровая площадка: Dead Ahead</span>
            </div>

            <div className="hidden md:grid grid-cols-12 gap-4 px-5 py-3 text-[11px] font-mono uppercase tracking-wider text-[var(--ink-muted)] border-b border-[var(--hairline-strong)] bg-[var(--surface-elevated)]">
              <div className="col-span-1">Код</div>
              <div className="col-span-2">Погон</div>
              <div className="col-span-3">Звание ВМФ</div>
              <div className="col-span-2">Сокращение</div>
              <div className="col-span-2">Соответствие АНА</div>
              <div className="col-span-2">Состав</div>
            </div>

            {filteredNavalRanks.length === 0 ? (
              <div className="p-10 text-center font-mono text-sm text-[var(--ink-muted)]">
                По запросу «{searchQuery}» флотские звания не найдены.{' '}
                <button
                  type="button"
                  onClick={() => {
                    setActiveNavalGroup('all');
                    setSearchQuery('');
                  }}
                  className="underline text-[var(--stamp)] cursor-pointer ml-1"
                >
                  Сбросить фильтр
                </button>
              </div>
            ) : (
              <div className="divide-y divide-[var(--hairline)]">
                {filteredNavalRanks.map((rank) => (
                  <div
                    key={rank.id}
                    className="px-5 py-4 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 items-center hover:bg-[var(--surface-elevated)]/60 transition-colors"
                  >
                    <div className="md:col-span-1 flex items-center justify-between md:block">
                      <span className="font-mono text-xs text-[var(--stamp)] tabular-nums">
                        {rank.code}
                      </span>
                      <span className="md:hidden text-xs font-mono text-[var(--ink-muted)]">
                        {rank.groupLabel}
                      </span>
                    </div>

                    <div className="md:col-span-2 flex items-center text-[var(--ink)]">
                      <RankEpaulette insignia={rank.insignia} />
                    </div>

                    <div className="md:col-span-3">
                      <div className="font-display text-lg font-semibold text-[var(--ink)] leading-snug">
                        {rank.navalTitle}
                      </div>
                    </div>

                    <div className="md:col-span-2 text-xs font-mono text-[var(--ink-muted)]">
                      <span className="md:hidden">Сокращение: </span>({rank.shortTitle})
                    </div>

                    <div className="md:col-span-2 text-xs font-mono text-[var(--ink)]">
                      <span className="md:hidden text-[var(--ink-muted)]">Аналог АНА: </span>
                      {rank.armyEquivalent}
                    </div>

                    <div className="hidden md:block md:col-span-2 text-xs font-mono text-[var(--ink-muted)]">
                      {rank.groupLabel}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
