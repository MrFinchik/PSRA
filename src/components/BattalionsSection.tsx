import { useMemo, useState } from 'react';
import { BATTALIONS, type BattalionCategory } from '../data/factionData';
import type { Translations } from '../data/i18n';

const CATEGORY_ORDER: BattalionCategory[] = [
  'all',
  'combat',
  'special',
  'training_penal',
];

interface BattalionsSectionProps {
  t: Translations['battalions'];
}

export function BattalionsSection({ t }: BattalionsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<BattalionCategory>('all');

  const filtered = useMemo(() => {
    if (activeCategory === 'all') return BATTALIONS;
    return BATTALIONS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="battalions" className="py-16 lg:py-24 border-b border-[var(--hairline)]">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
        {/* Section header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 mb-8 border-b border-[var(--hairline)]">
          <div>
            <div className="text-xs font-mono text-[var(--ink-muted)] mb-2">{t.kicker}</div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--ink)] tracking-tight">
              {t.title}
            </h2>
          </div>

          <div className="text-xs font-mono text-[var(--ink-muted)] tabular-nums">
            {t.shownLabel(filtered.length, BATTALIONS.length)}
          </div>
        </div>

        {/* Category Filter Bar */}
        <div className="mb-8">
          <div
            role="tablist"
            aria-label="Фильтр батальонов НСРА"
            className="inline-flex flex-wrap items-center gap-1 p-1 border border-[var(--hairline)] bg-[var(--surface)]"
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
                  className={`min-h-[36px] px-3.5 py-1.5 text-xs font-mono transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[var(--ink)] text-[var(--canvas)]'
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                  }`}
                >
                  {t.categories[category]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Battalion Archival Dossier Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {filtered.map((unit) => {
            const isHighlighted = unit.category === 'special';
            return (
              <article
                key={unit.id}
                className={`border bg-[var(--surface)] p-6 flex flex-col justify-between transition-colors duration-150 ${
                  isHighlighted
                    ? 'border-[var(--stamp)]'
                    : 'border-[var(--hairline)] hover:border-[var(--hairline-strong)]'
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[var(--ink-muted)] mb-3">
                    <span className="tabular-nums">
                      {unit.code} · {unit.numberLabel}
                    </span>
                    <span className={isHighlighted ? 'text-[var(--stamp)]' : ''}>
                      {unit.categoryLabel}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-baseline justify-between gap-3 mb-3">
                    <h3 className="font-display text-2xl font-semibold text-[var(--ink)] leading-snug">
                      {unit.name}{' '}
                      {unit.codename && (
                        <span className="text-[var(--stamp)]">{unit.codename}</span>
                      )}
                    </h3>
                  </div>

                  <div className="mb-4 text-xs font-mono text-[var(--ink)] border-t border-b border-[var(--hairline)] py-2.5 space-y-1.5">
                    <div>
                      <span className="text-[var(--ink-muted)]">{t.primaryTaskLabel} </span>
                      <span className="font-semibold text-[var(--stamp)]">{unit.primaryRole}</span>
                    </div>
                    {unit.commander && (
                      <div>
                        <span className="text-[var(--ink-muted)]">{t.commanderLabel} </span>
                        <span className="font-semibold text-[var(--ink)]">{unit.commander}</span>
                      </div>
                    )}
                  </div>

                  <p className="font-serif text-[15px] leading-[1.76] text-[var(--ink)] mb-5">
                    {unit.summary}
                  </p>

                  <div className="pt-4 border-t border-[var(--hairline)] mb-5">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--ink-muted)] mb-2.5">
                      {t.tasksHeading}
                    </div>
                    <ol className="space-y-2 font-mono text-xs sm:text-[13px] text-[var(--ink-muted)] leading-relaxed">
                      {unit.tasks.map((task, idx) => (
                        <li key={task} className="flex items-start gap-2.5">
                          <span className="text-[var(--stamp)] tabular-nums shrink-0">
                            0{idx + 1}.
                          </span>
                          <span>{task}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>

                <div className="pt-4 border-t border-[var(--hairline)] flex flex-wrap items-center justify-between gap-3">
                  <span className="archival-stamp">{unit.classification}</span>
                  <span className="text-xs font-mono text-[var(--ink-muted)]">
                    {unit.subordination}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
