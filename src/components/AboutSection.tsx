import { ABOUT_METADATA, ABOUT_PILLARS } from '../data/factionData';
import { NsraEmblem, RedactedText } from './ArchivalGraphics';

export function AboutSection() {
  return (
    <section id="about" className="py-16 lg:py-24 border-b border-[var(--hairline)]">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
        {/* Section header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 mb-12 border-b border-[var(--hairline)]">
          <div>
            <div className="text-xs font-mono text-[var(--ink-muted)] mb-2">
              Раздел 01 · Доктрина и справка
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--ink)] tracking-tight">
              01. О фракции
            </h2>
          </div>
          <div className="text-xs font-mono text-[var(--ink-muted)]">
            Архивная выписка · Редакция макета
          </div>
        </div>

        {/* Asymmetric 70 / 30 reading canvas with margin passport */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left 70%: Editorial reading column */}
          <div className="lg:col-span-8">
            <div className="font-serif text-[16.5px] leading-[1.82] text-[var(--ink)] max-w-prose space-y-6">
              <p className="first-letter:text-5xl first-letter:font-display first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-[0.85] first-letter:text-[var(--stamp)]">
                Народная Социалистическая Республика Албания (НСРА) в пространстве
                Roblox-игры Cold War воспроизводит образ закрытого балканского государства
                эпохи конца 1970-х — начала 1980-х годов. В основе нашей фракции лежит
                строгая дисциплина, атмосферный ролевой порядок и историческая эстетика
                «государства-крепости», полагающегося исключительно на собственные силы.
              </p>

              <p>
                В отличие от крупных блоков, НСРА делает ставку на сплоченность личного
                состава, эшелонированную оборону и четкое распределение ответственности
                между ведомствами. Внутренние распоряжения фиксируются в закрытой описи, а
                доступ к оперативным директивам, таким как{' '}
                <RedactedText text="план сектора «Дайти-78»" /> и оперативные директивы{' '}
                <RedactedText text="объединенного штаба АНА и ВМФ" />, предоставляется строго по
                уровню допуска звания.
              </p>

              <p className="text-xs font-mono text-[var(--ink-muted)] pt-1">
                Примечание архивариуса: нажмите на зачерненные полосы цензуры выше, чтобы
                раскрыть или снова скрыть засекреченные фрагменты.
              </p>
            </div>

            {/* Institutional pull quote separated by top/bottom 1px hairlines */}
            <blockquote className="my-10 py-6 border-t border-b border-[var(--hairline-strong)] max-w-prose">
              <p className="font-serif italic text-xl sm:text-2xl leading-relaxed text-[var(--ink)]">
                «В одной руке — кирка, в другой — винтовка. Каждая высота должна стать
                крепостью, а каждый документ — свидетельством порядка».
              </p>
              <footer className="mt-3 text-xs font-mono text-[var(--ink-muted)]">
                Из вводной памятки гарнизона НСРА · Архивный фонд № 1976
              </footer>
            </blockquote>

            {/* Three doctrine pillars */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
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
          </div>

          {/* Right 30%: Archival Passport Sidebar */}
          <aside className="lg:col-span-4 border border-[var(--hairline)] bg-[var(--surface)] p-6">
            <div className="flex items-center justify-between gap-4 pb-5 mb-5 border-b border-[var(--hairline)]">
              <div>
                <div className="text-xs font-mono text-[var(--ink-muted)]">
                  Учетная карточка
                </div>
                <div className="font-display text-xl font-semibold text-[var(--ink)] mt-0.5">
                  Паспорт фракции
                </div>
              </div>
              <NsraEmblem className="w-12 h-12 text-[var(--ink)] shrink-0" />
            </div>

            <dl className="divide-y divide-[var(--hairline)]">
              {ABOUT_METADATA.map((item) => (
                <div key={item.label} className="py-3 first:pt-0 last:pb-0">
                  <dt className="text-[11px] font-mono uppercase tracking-wider text-[var(--ink-muted)] mb-1">
                    {item.label}
                  </dt>
                  <dd className="text-xs sm:text-[13px] font-mono text-[var(--ink)] leading-snug">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
}
