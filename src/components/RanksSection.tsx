import { useMemo, useState } from 'react';
import {
  Anchor,
  ArrowDownRight,
  ArrowUpDown,
  ChevronDown,
  ChevronUp,
  Search,
  Shield,
} from 'lucide-react';
import {
  FACTION_RANKS,
  NAVAL_RANKS,
  type NavalRankGroup,
  type RankCategory,
} from '../data/factionData';
import type { Translations } from '../data/i18n';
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
  'enlisted',
  'warrant',
  'junior',
  'senior',
  'flag',
];

type RankBranchTab = 'army' | 'navy';
type SortOrder = 'asc' | 'desc';

interface RanksSectionProps {
  t: Translations['ranks'];
}

export function RanksSection({ t }: RanksSectionProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [branchTab, setBranchTab] = useState<RankBranchTab>('army');
  const [sortOrder, setSortOrder] = useState<SortOrder>('asc');
  const [activeCategory, setActiveCategory] = useState<RankCategory>('all');
  const [activeNavalGroup, setActiveNavalGroup] = useState<NavalRankGroup>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredArmyRanks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = FACTION_RANKS.filter((rank) => {
      const matchesCategory = activeCategory === 'all' || rank.category === activeCategory;
      const matchesQuery =
        q.length === 0 ||
        rank.title.toLowerCase().includes(q) ||
        rank.albanianTitle.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
    return sortOrder === 'asc'
      ? [...list].sort((a, b) => a.tier - b.tier)
      : [...list].sort((a, b) => b.tier - a.tier);
  }, [activeCategory, searchQuery, sortOrder]);

  const filteredNavalRanks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = NAVAL_RANKS.filter((rank) => {
      const matchesGroup = activeNavalGroup === 'all' || rank.group === activeNavalGroup;
      const matchesQuery =
        q.length === 0 ||
        rank.navalTitle.toLowerCase().includes(q) ||
        rank.shortTitle.toLowerCase().includes(q) ||
        rank.armyEquivalent.toLowerCase().includes(q);
      return matchesGroup && matchesQuery;
    });
    return sortOrder === 'asc'
      ? [...list].sort((a, b) => a.tier - b.tier)
      : [...list].sort((a, b) => b.tier - a.tier);
  }, [activeNavalGroup, searchQuery, sortOrder]);

  return (
    <section id="ranks" className="py-16 lg:py-24 border-b border-[var(--hairline)]">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
        {/* Section header with collapse/expand toggle */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 mb-6 border-b border-[var(--hairline)]">
          <div>
            <div className="text-xs font-mono text-[var(--ink-muted)] mb-2">{t.kicker}</div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--ink)] tracking-tight">
              {t.title}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => setIsExpanded((prev) => !prev)}
              aria-expanded={isExpanded}
              className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 text-xs font-mono bg-[var(--stamp)] text-[#F7F4EC] hover:bg-[var(--stamp-hover)] transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--stamp)]"
            >
              <span>{isExpanded ? t.collapseBtn : t.expandBtn}</span>
              {isExpanded ? (
                <ChevronUp className="w-4 h-4 shrink-0" aria-hidden="true" />
              ) : (
                <ChevronDown className="w-4 h-4 shrink-0" aria-hidden="true" />
              )}
            </button>

            <a
              href="#command"
              className="inline-flex items-center gap-1 text-xs font-mono text-[var(--stamp)] hover:underline whitespace-nowrap"
            >
              <span>{t.toCommandLink}</span>
              <ArrowDownRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Collapsed compact summary bar */}
        {!isExpanded ? (
          <div className="win-panel border border-[var(--hairline-strong)] bg-[var(--surface)] p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="font-mono text-xs sm:text-sm text-[var(--ink)] mb-1">
                {t.collapsedHint}
              </div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono text-[var(--ink-muted)] tabular-nums">
                <span>
                  {t.armyTab}: {FACTION_RANKS.length}
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  {t.navyTab}: {NAVAL_RANKS.length}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setBranchTab('army');
                  setIsExpanded(true);
                }}
                className="inline-flex items-center gap-2 min-h-[38px] px-3.5 py-1.5 text-xs font-mono border border-[var(--hairline-strong)] bg-[var(--canvas)] text-[var(--ink)] hover:border-[var(--stamp)] hover:text-[var(--stamp)] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Shield className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{t.armyTab}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setBranchTab('navy');
                  setIsExpanded(true);
                }}
                className="inline-flex items-center gap-2 min-h-[38px] px-3.5 py-1.5 text-xs font-mono border border-[var(--hairline-strong)] bg-[var(--canvas)] text-[var(--ink)] hover:border-[var(--stamp)] hover:text-[var(--stamp)] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Anchor className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{t.navyTab}</span>
              </button>
            </div>
          </div>
        ) : (
          <div>

        {/* Branch Switch + Sort Direction Toggle */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div className="flex flex-wrap items-center gap-3">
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
              <span>
                {t.armyTab} · {FACTION_RANKS.length}
              </span>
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
              <span>
                {t.navyTab} · {NAVAL_RANKS.length}
              </span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setSortOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'))}
            className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 text-xs font-mono border border-[var(--hairline-strong)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--stamp)] hover:text-[var(--stamp)] transition-colors duration-150 whitespace-nowrap cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--stamp)]"
          >
            <ArrowUpDown className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{sortOrder === 'asc' ? t.sortAsc : t.sortDesc}</span>
          </button>
        </div>

        {/* Sub-filter & Search Toolbar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
          {branchTab === 'army' ? (
            <div
              role="tablist"
              aria-label="Army rank filter"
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
                    {t.armyCategories[category]}
                  </button>
                );
              })}
            </div>
          ) : (
            <div
              role="tablist"
              aria-label="Navy rank filter"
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
                    {t.navyGroups[group]}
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
                branchTab === 'army' ? t.searchArmyPlaceholder : t.searchNavyPlaceholder
              }
              aria-label={
                branchTab === 'army' ? t.searchArmyPlaceholder : t.searchNavyPlaceholder
              }
              className="w-full min-h-[40px] pl-9 pr-3 py-2 text-xs font-mono bg-[var(--surface)] border border-[var(--hairline)] text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:outline-none focus:border-[var(--stamp)]"
            />
          </div>
        </div>

        {/* ARMY RANKS TABLE (Streamlined: only Epaulette + Rank) */}
        {branchTab === 'army' ? (
          <div className="border border-[var(--hairline)] bg-[var(--surface)]">
            <div className="hidden sm:grid grid-cols-12 gap-4 px-5 py-3 text-[11px] font-mono uppercase tracking-wider text-[var(--ink-muted)] border-b border-[var(--hairline-strong)] bg-[var(--surface-elevated)]">
              <div className="col-span-3">{t.colEpaulette}</div>
              <div className="col-span-9">{t.colRank}</div>
            </div>

            {filteredArmyRanks.length === 0 ? (
              <div className="p-10 text-center font-mono text-sm text-[var(--ink-muted)]">
                {t.emptyText}{' '}
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory('all');
                    setSearchQuery('');
                  }}
                  className="underline text-[var(--stamp)] cursor-pointer ml-1"
                >
                  {t.resetFilter}
                </button>
              </div>
            ) : (
              <div className="divide-y divide-[var(--hairline)]">
                {filteredArmyRanks.map((rank) => (
                  <div
                    key={rank.id}
                    className="px-5 py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-4 items-center hover:bg-[var(--surface-elevated)]/60 transition-colors"
                  >
                    <div className="sm:col-span-3 flex items-center text-[var(--ink)]">
                      <RankEpaulette insignia={rank.insignia} />
                    </div>

                    <div className="sm:col-span-9 flex flex-wrap items-baseline justify-between gap-2">
                      <div className="font-display text-lg font-semibold text-[var(--ink)] leading-snug">
                        {rank.title}
                      </div>
                      <div className="text-xs font-mono text-[var(--ink-muted)]">
                        {rank.albanianTitle}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          /* NAVY RANKS TABLE (Starts with Матрос, no Code/Group/Clearance clutter) */
          <div className="border border-[var(--hairline)] bg-[var(--surface)]">
            <div className="px-5 py-3.5 border-b border-[var(--hairline)] bg-[var(--canvas)] flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
              <span className="text-[var(--ink)]">{t.navyBanner}</span>
              <span className="text-[var(--stamp)]">{t.navyPlatform}</span>
            </div>

            <div className="hidden md:grid grid-cols-12 gap-4 px-5 py-3 text-[11px] font-mono uppercase tracking-wider text-[var(--ink-muted)] border-b border-[var(--hairline-strong)] bg-[var(--surface-elevated)]">
              <div className="col-span-2">{t.colEpaulette}</div>
              <div className="col-span-4">{t.colNavyRank}</div>
              <div className="col-span-3">{t.colShort}</div>
              <div className="col-span-3">{t.colArmyEq}</div>
            </div>

            {filteredNavalRanks.length === 0 ? (
              <div className="p-10 text-center font-mono text-sm text-[var(--ink-muted)]">
                {t.emptyText}{' '}
                <button
                  type="button"
                  onClick={() => {
                    setActiveNavalGroup('all');
                    setSearchQuery('');
                  }}
                  className="underline text-[var(--stamp)] cursor-pointer ml-1"
                >
                  {t.resetFilter}
                </button>
              </div>
            ) : (
              <div className="divide-y divide-[var(--hairline)]">
                {filteredNavalRanks.map((rank) => (
                  <div
                    key={rank.id}
                    className="px-5 py-3.5 grid grid-cols-1 md:grid-cols-12 gap-2.5 md:gap-4 items-center hover:bg-[var(--surface-elevated)]/60 transition-colors"
                  >
                    <div className="md:col-span-2 flex items-center text-[var(--ink)]">
                      <RankEpaulette insignia={rank.insignia} />
                    </div>

                    <div className="md:col-span-4 font-display text-lg font-semibold text-[var(--ink)] leading-snug">
                      {rank.navalTitle}
                    </div>

                    <div className="md:col-span-3 text-xs font-mono text-[var(--ink-muted)]">
                      <span className="md:hidden">{t.colShort}: </span>({rank.shortTitle})
                    </div>

                    <div className="md:col-span-3 text-xs font-mono text-[var(--ink)]">
                      <span className="md:hidden text-[var(--ink-muted)]">
                        {t.colArmyEq}:{' '}
                      </span>
                      {rank.armyEquivalent}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
          </div>
        )}
      </div>
    </section>
  );
}
