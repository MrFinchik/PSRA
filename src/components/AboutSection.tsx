import { BookOpen, ExternalLink } from 'lucide-react';
import { OFFICIAL_LINKS } from '../data/constitutionData';
import type { Translations } from '../data/i18n';

interface AboutSectionProps {
  onOpenConstitution: () => void;
  t: Translations['about'];
}

export function AboutSection({ onOpenConstitution, t }: AboutSectionProps) {
  return (
    <section id="about" className="py-16 lg:py-24 border-b border-[var(--hairline)]">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
        {/* Section header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 mb-10 border-b border-[var(--hairline)]">
          <div>
            <div className="text-xs font-mono text-[var(--ink-muted)] mb-2">{t.kicker}</div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--ink)] tracking-tight">
              {t.title}
            </h2>
          </div>
          <div className="text-xs font-mono text-[var(--ink-muted)]">{t.subtitle}</div>
        </div>

        {/* Main description + clean motto (no caption under motto, no pillars 01/02/03) */}
        <div className="max-w-3xl">
          <p className="font-serif text-[17px] leading-[1.82] text-[var(--ink)] first-letter:text-5xl first-letter:font-display first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-[0.85] first-letter:text-[var(--stamp)]">
            {t.body}
          </p>

          <blockquote className="my-10 py-6 border-t border-b border-[var(--hairline-strong)]">
            <p className="font-serif italic text-2xl sm:text-3xl leading-snug text-[var(--ink)]">
              {t.motto}
            </p>
          </blockquote>
        </div>

        {/* Newcomer Guide: 3 structured sections */}
        <div className="mb-12">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-6">
            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--ink)]">
              {t.guideHeading}
            </h3>
            <span className="text-xs font-mono text-[var(--ink-muted)]">
              {t.guideSubheading}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.guideSteps.map((step) => (
              <article
                key={step.number}
                className="border border-[var(--hairline)] bg-[var(--surface)] p-6 flex flex-col gap-3"
              >
                <div className="text-xs font-mono uppercase tracking-wider text-[var(--stamp)]">
                  {step.number}
                </div>
                <h4 className="font-display text-xl font-semibold text-[var(--ink)] leading-snug">
                  {step.title}
                </h4>
                <p className="font-mono text-xs sm:text-[13.5px] leading-[1.72] text-[var(--ink-muted)]">
                  {step.text}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* Official Links & Constitution Registry Bar */}
        <div className="border border-[var(--hairline-strong)] bg-[var(--surface)] p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-5 border-b border-[var(--hairline)]">
            <div className="font-display text-xl font-semibold text-[var(--ink)]">
              {t.linksHeading}
            </div>
            <div className="text-xs font-mono text-[var(--ink-muted)]">{t.linksSubheading}</div>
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
                  {t.discordMainTag}
                </div>
                <div className="font-display text-lg font-semibold text-[var(--ink)] group-hover:text-[var(--stamp)] transition-colors">
                  {t.discordMainTitle}
                </div>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--ink-muted)] group-hover:text-[var(--ink)]">
                <span>{t.goToDiscord}</span>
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
                  {t.discordSubTag}
                </div>
                <div className="font-display text-lg font-semibold text-[var(--ink)] group-hover:text-[var(--stamp)] transition-colors">
                  {t.discordSovietTitle}
                </div>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--ink-muted)] group-hover:text-[var(--ink)]">
                <span>{t.goToDiscord}</span>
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
                  {t.discordNavyTag}
                </div>
                <div className="font-display text-lg font-semibold text-[var(--ink)] group-hover:text-[var(--stamp)] transition-colors">
                  {t.discordNavyTitle}
                </div>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--ink-muted)] group-hover:text-[var(--ink)]">
                <span>{t.goToDiscord}</span>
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
                  {t.constitutionTag}
                </div>
                <div className="font-display text-lg font-semibold text-[var(--ink)] group-hover:text-[#F7F4EC] transition-colors">
                  {t.constitutionTitle}
                </div>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--stamp)] group-hover:text-[#F7F4EC]">
                <BookOpen className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{t.openDocument}</span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
