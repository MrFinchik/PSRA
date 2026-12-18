import { CC_MEMBERS, HIGH_COMMAND_CARDS } from '../data/factionData';
import type { Translations } from '../data/i18n';
import { NsraEmblem } from './ArchivalGraphics';

interface HighCommandSectionProps {
  t: Translations['command'];
}

export function HighCommandSection({ t }: HighCommandSectionProps) {
  const assignedCount = HIGH_COMMAND_CARDS.filter((c) => c.status === 'assigned').length;

  return (
    <section id="command" className="py-16 lg:py-24 border-b border-[var(--hairline)]">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
        {/* Section header (read-only, no edit/add controls) */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 mb-8 border-b border-[var(--hairline)]">
          <div>
            <div className="text-xs font-mono text-[var(--ink-muted)] mb-2">{t.kicker}</div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--ink)] tracking-tight">
              {t.title}
            </h2>
          </div>

          <span className="text-xs font-mono text-[var(--ink-muted)] tabular-nums">
            {t.assignedCounter(assignedCount, HIGH_COMMAND_CARDS.length)}
          </span>
        </div>

        {/* High Leadership Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {HIGH_COMMAND_CARDS.map((card) => {
            const isAssigned = card.status === 'assigned';
            const isGenSec = card.id === 'hc-gensec';
            return (
              <article
                key={card.id}
                className={`border bg-[var(--surface)] p-6 flex flex-col justify-between transition-colors duration-150 ${
                  isGenSec
                    ? 'border-[var(--stamp)]'
                    : 'border-[var(--hairline)] hover:border-[var(--hairline-strong)]'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3 pb-4 mb-4 border-b border-[var(--hairline)]">
                    <div>
                      <div className="text-xs font-mono text-[var(--ink-muted)] tabular-nums">
                        {card.cardNumber} · {card.clearance}
                      </div>
                      <h3 className="font-display text-xl font-semibold text-[var(--ink)] leading-snug mt-1">
                        {card.office}
                      </h3>
                      <div className="text-xs font-mono text-[var(--ink-muted)] mt-0.5">
                        {card.department}
                      </div>
                    </div>
                    <NsraEmblem className="w-10 h-10 shrink-0" />
                  </div>

                  <dl className="space-y-3 mb-5 text-xs font-mono">
                    <div>
                      <dt className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)] mb-1">
                        {t.holderLabel}
                      </dt>
                      <dd
                        className={
                          isAssigned
                            ? 'text-sm text-[var(--ink)] font-semibold border border-[var(--hairline-strong)] px-2.5 py-1.5 bg-[var(--canvas)]'
                            : 'text-xs text-[var(--ink-muted)] border border-dashed border-[var(--hairline-strong)] px-2.5 py-1.5 bg-[var(--canvas)]'
                        }
                      >
                        {isAssigned ? card.holderName : t.vacantSlot}
                      </dd>
                    </div>

                    <div>
                      <dt className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)] mb-0.5">
                        {t.rankLabel}
                      </dt>
                      <dd className="text-[var(--ink)]">{card.rankTitle}</dd>
                    </div>

                    <div>
                      <dt className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)] mb-0.5">
                        {t.respLabel}
                      </dt>
                      <dd className="text-[var(--ink-muted)] leading-relaxed">
                        {card.responsibilities}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="pt-4 border-t border-[var(--hairline)] flex items-center justify-between gap-3">
                  {isAssigned ? (
                    <span className="font-mono text-[11px] uppercase tracking-wider px-2.5 py-1 border border-[var(--hairline-strong)] text-[var(--ink)] whitespace-nowrap">
                      {t.statusAssigned}
                    </span>
                  ) : (
                    <span className="archival-stamp">{t.statusVacant}</span>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* Dedicated Large Full-Width Panel for Central Committee (ЦК) — Read-Only */}
        <div className="win-panel border border-[var(--hairline-strong)] bg-[var(--surface)] p-6 sm:p-8">
          <div className="pb-6 mb-6 border-b border-[var(--hairline)]">
            <div className="flex flex-wrap items-center gap-3 mb-2">
              <span className="archival-stamp">{t.ccStamp}</span>
              <span className="text-xs font-mono text-[var(--ink-muted)] tabular-nums">
                {t.ccCountLabel}: {CC_MEMBERS.length}
              </span>
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--ink)] mt-2">
              {t.ccTitle}
            </h3>
            <p className="font-mono text-xs sm:text-[14px] leading-[1.7] text-[var(--ink)] mt-2.5 max-w-3xl">
              {t.ccPurpose}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {CC_MEMBERS.map((member, index) => (
              <div
                key={member}
                className="flex items-center gap-2.5 px-3.5 py-2.5 border border-[var(--hairline)] bg-[var(--canvas)] text-xs font-mono"
              >
                <span className="text-[var(--stamp)] tabular-nums shrink-0">
                  {String(index + 1).padStart(2, '0')}.
                </span>
                <span className="text-[var(--ink)] truncate">{member}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
