import { useEffect, useMemo, useState } from 'react';
import { Check, Copy, FileText, Pencil, Plus, RotateCcw, Search, Trash2, X } from 'lucide-react';
import {
  DEPLOYMENT_MEDIA,
  DEPLOYMENT_TYPE_LABELS,
  INITIAL_DEPLOYMENTS,
  type ArmyDeploymentRecord,
  type DeploymentType,
} from '../data/factionData';
import { ArchivalImage } from './ArchivalGraphics';

type DeploymentFilter = 'all' | DeploymentType;

const AVAILABLE_UNITS = [
  'АНА',
  'Советский контингент',
  'ВМФ',
  '1-й БМП «Luanët e Detit»',
  '6-й бат «Тога»',
  '7-й отряд МВД «Гирокастра»',
];

interface ArmyDeploymentSectionProps {
  records: ArmyDeploymentRecord[];
  onSaveRecord: (updated: ArmyDeploymentRecord) => void;
  onAddRecord: (created: ArmyDeploymentRecord) => void;
  onResetRecord: (id: string) => void;
  onDeleteRecord: (id: string) => void;
}

export function ArmyDeploymentSection({
  records,
  onSaveRecord,
  onAddRecord,
  onResetRecord,
  onDeleteRecord,
}: ArmyDeploymentSectionProps) {
  const [filter, setFilter] = useState<DeploymentFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeId, setActiveId] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Editor state
  const [draftTitle, setDraftTitle] = useState('');
  const [draftDate, setDraftDate] = useState('');
  const [draftType, setDraftType] = useState<DeploymentType>('battle');
  const [draftLocation, setDraftLocation] = useState('');
  const [draftOutcome, setDraftOutcome] = useState('');
  const [draftUnits, setDraftUnits] = useState<string[]>(['АНА']);
  const [draftSummary, setDraftSummary] = useState('');
  const [draftReport, setDraftReport] = useState('');

  const activeRecord = useMemo(
    () => records.find((r) => r.id === activeId) ?? null,
    [records, activeId]
  );

  const filteredRecords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return records.filter((rec) => {
      const matchesType = filter === 'all' || rec.type === filter;
      const matchesQuery =
        q.length === 0 ||
        rec.title.toLowerCase().includes(q) ||
        rec.code.toLowerCase().includes(q) ||
        rec.location.toLowerCase().includes(q) ||
        rec.summary.toLowerCase().includes(q) ||
        rec.report.toLowerCase().includes(q);
      return matchesType && matchesQuery;
    });
  }, [records, filter, searchQuery]);

  useEffect(() => {
    if (!activeRecord) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveId(null);
        setIsEditing(false);
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeRecord]);

  const openRecord = (rec: ArmyDeploymentRecord, editMode = false) => {
    setActiveId(rec.id);
    setDraftTitle(rec.title);
    setDraftDate(rec.date);
    setDraftType(rec.type);
    setDraftLocation(rec.location);
    setDraftOutcome(rec.outcome);
    setDraftUnits(rec.units.length > 0 ? rec.units : ['АНА']);
    setDraftSummary(rec.summary);
    setDraftReport(rec.report);
    setIsEditing(editMode);
  };

  const handleCreateRecord = () => {
    const nextNum = String(records.length + 1).padStart(3, '0');
    const created: ArmyDeploymentRecord = {
      id: `dep-custom-${Date.now()}`,
      code: `ОП-${nextNum}`,
      date: new Date().toLocaleDateString('ru-RU'),
      title: `Сводка № ${nextNum} — Операция в Албании`,
      type: 'battle',
      location: 'Албания · Сектор уточняется',
      units: ['АНА'],
      outcome: 'Итог уточняется',
      status: 'template',
      summary: 'Краткое описание хода события, участников и результата.',
      report: '',
      isCustom: true,
    };
    onAddRecord(created);
    openRecord(created, true);
  };

  const toggleUnitSelection = (unit: string) => {
    setDraftUnits((prev) => {
      if (prev.includes(unit)) {
        return prev.length > 1 ? prev.filter((u) => u !== unit) : prev;
      }
      return [...prev, unit];
    });
  };

  const handleSave = () => {
    if (!activeRecord) return;
    const hasReport = draftReport.trim().length > 0;
    onSaveRecord({
      ...activeRecord,
      title: draftTitle.trim() || activeRecord.title,
      date: draftDate.trim() || activeRecord.date,
      type: draftType,
      location: draftLocation.trim() || activeRecord.location,
      outcome: draftOutcome.trim() || activeRecord.outcome,
      units: draftUnits,
      summary: draftSummary.trim() || activeRecord.summary,
      report: draftReport,
      status: hasReport ? 'published' : 'template',
    });
    setIsEditing(false);
  };

  const handleCopy = async (rec: ArmyDeploymentRecord) => {
    const text = [
      `${rec.code} · ${rec.date} · ${DEPLOYMENT_TYPE_LABELS[rec.type]}`,
      rec.title,
      `Сектор: ${rec.location}`,
      `Задействованные силы: ${rec.units.join(', ')}`,
      `Итог: ${rec.outcome}`,
      '',
      rec.report.trim() || rec.summary,
    ].join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(rec.id);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  const isOriginalRecord = (id: string) => INITIAL_DEPLOYMENTS.some((item) => item.id === id);

  return (
    <section id="deployment" className="py-16 lg:py-24">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
        {/* Section header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 mb-10 border-b border-[var(--hairline)]">
          <div>
            <div className="text-xs font-mono text-[var(--ink-muted)] mb-2">
              Раздел 06 · Хроника операций и фракционных битв в Албании
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--ink)] tracking-tight">
              06. Army Deployment
            </h2>
          </div>

          <button
            type="button"
            onClick={handleCreateRecord}
            className="inline-flex items-center justify-center gap-2 min-h-[40px] px-4 py-2 text-xs font-mono bg-[var(--stamp)] text-[#F7F4EC] hover:bg-[var(--stamp-hover)] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--stamp)]"
          >
            <Plus className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Добавить сводку</span>
          </button>
        </div>

        {/* Documentary Lead Strip */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-10 border border-[var(--hairline)] bg-[var(--surface)] p-6">
          <div className="lg:col-span-6 flex flex-col">
            <ArchivalImage
              src={DEPLOYMENT_MEDIA.image}
              alt={DEPLOYMENT_MEDIA.alt}
              caption={DEPLOYMENT_MEDIA.caption}
              aspectClass="aspect-[16/9] lg:aspect-auto lg:flex-1 lg:min-h-[220px]"
              className="h-full"
            />
          </div>
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <div className="text-xs font-mono text-[var(--stamp)] uppercase tracking-wider mb-2">
                Журнал боевых действий · Албанский театр
              </div>
              <h3 className="font-display text-2xl font-semibold text-[var(--ink)] mb-3">
                Архив прошедших событий и развертываний
              </h3>
              <p className="font-mono text-xs sm:text-[13.5px] leading-[1.72] text-[var(--ink-muted)] mb-5">
                В этом разделе публикуются официальные сводки о прошедших в Албании
                фракционных битвах, оборонительных развертываниях и крупных маневрах
                АНА, Советского контингента и ВМФ. Вы можете открывать шаблоны и
                заносить новые боевые отчеты локально в браузере.
              </p>
            </div>
            <div className="pt-4 border-t border-[var(--hairline)] flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono text-[var(--ink-muted)] tabular-nums">
              <span>Всего записей: {records.length}</span>
              <span aria-hidden="true">·</span>
              <span>
                Заполнено: {records.filter((r) => r.status === 'published').length}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                Шаблонов: {records.filter((r) => r.status === 'template').length}
              </span>
            </div>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
          <div
            role="tablist"
            aria-label="Фильтр сводок Army Deployment"
            className="flex flex-wrap items-center gap-1 p-1 border border-[var(--hairline)] bg-[var(--surface)]"
          >
            {(
              [
                { id: 'all', label: 'Все сводки' },
                { id: 'battle', label: 'Фракционная битва' },
                { id: 'deployment', label: 'Развертывание' },
                { id: 'exercise', label: 'Учения и патруль' },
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
              placeholder="Поиск по сводкам и сектору..."
              aria-label="Поиск по сводкам и сектору"
              className="w-full min-h-[40px] pl-9 pr-3 py-2 text-xs font-mono bg-[var(--surface)] border border-[var(--hairline)] text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:outline-none focus:border-[var(--stamp)]"
            />
          </div>
        </div>

        {/* Deployment Log List */}
        <div className="border border-[var(--hairline)] bg-[var(--surface)] divide-y divide-[var(--hairline)]">
          {filteredRecords.length === 0 ? (
            <div className="p-10 text-center font-mono text-sm text-[var(--ink-muted)]">
              Подходящих сводок не найдено.{' '}
              <button
                type="button"
                onClick={() => {
                  setFilter('all');
                  setSearchQuery('');
                }}
                className="underline text-[var(--stamp)] cursor-pointer ml-1"
              >
                Показать все
              </button>
            </div>
          ) : (
            filteredRecords.map((rec) => (
              <article
                key={rec.id}
                className="p-5 sm:px-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5 hover:bg-[var(--surface-elevated)]/70 transition-colors duration-150"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-[var(--ink-muted)] mb-1.5">
                    <span className="text-[var(--stamp)] tabular-nums">{rec.code}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{rec.date}</span>
                    <span aria-hidden="true">·</span>
                    <span>{DEPLOYMENT_TYPE_LABELS[rec.type]}</span>
                    <span aria-hidden="true">·</span>
                    <span>{rec.location}</span>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-[var(--ink)] leading-snug">
                    {rec.title}
                  </h3>

                  <p className="mt-1.5 text-xs sm:text-[13px] font-mono text-[var(--ink-muted)] leading-relaxed">
                    {rec.summary}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-[var(--ink)]">
                    <span className="text-[var(--ink-muted)]">Силы:</span>
                    <span>{rec.units.join(' · ')}</span>
                    <span aria-hidden="true" className="text-[var(--ink-muted)]">
                      /
                    </span>
                    <span className="text-[var(--ink-muted)]">Итог:</span>
                    <span>{rec.outcome}</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  {rec.status === 'published' ? (
                    <span className="font-mono text-[11px] uppercase tracking-wider px-2.5 py-1 border border-[var(--hairline-strong)] text-[var(--ink)] whitespace-nowrap">
                      Отчет заполнен
                    </span>
                  ) : (
                    <span className="archival-stamp">Шаблон сводки</span>
                  )}

                  <button
                    type="button"
                    onClick={() => openRecord(rec, false)}
                    className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 text-xs font-mono border border-[var(--hairline-strong)] bg-[var(--canvas)] text-[var(--ink)] hover:border-[var(--stamp)] hover:text-[var(--stamp)] transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--stamp)]"
                  >
                    <FileText className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Открыть сводку</span>
                  </button>
                </div>
              </article>
            ))
          )}
        </div>
      </div>

      {/* Deployment Report Modal */}
      {activeRecord && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="deployment-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-xs"
          onClick={() => {
            setActiveId(null);
            setIsEditing(false);
          }}
        >
          <div
            className="w-full max-w-3xl max-h-[90vh] overflow-y-auto border border-[var(--hairline-strong)] bg-[var(--canvas)] text-[var(--ink)] p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-5 mb-6 border-b border-[var(--hairline)]">
              <div>
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-[var(--ink-muted)] mb-2">
                  <span className="text-[var(--stamp)] tabular-nums">{activeRecord.code}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{activeRecord.date}</span>
                  <span aria-hidden="true">·</span>
                  <span>{DEPLOYMENT_TYPE_LABELS[activeRecord.type]}</span>
                </div>
                <h3
                  id="deployment-modal-title"
                  className="font-display text-2xl sm:text-3xl font-semibold text-[var(--ink)] leading-tight"
                >
                  {isEditing ? 'Редактирование боевой сводки' : activeRecord.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => {
                  setActiveId(null);
                  setIsEditing(false);
                }}
                aria-label="Закрыть сводку"
                className="inline-flex items-center justify-center w-10 h-10 border border-[var(--hairline-strong)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--stamp)] shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {!isEditing ? (
              <div>
                <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 pb-5 mb-6 border-b border-[var(--hairline)] text-xs font-mono">
                  <div>
                    <dt className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)] mb-1">
                      Локация / Сектор
                    </dt>
                    <dd className="text-[var(--ink)]">{activeRecord.location}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)] mb-1">
                      Участвовавшие силы
                    </dt>
                    <dd className="text-[var(--ink)]">{activeRecord.units.join(' · ')}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)] mb-1">
                      Итог операции
                    </dt>
                    <dd className="text-[var(--ink)]">{activeRecord.outcome}</dd>
                  </div>
                </dl>

                {activeRecord.report.trim().length > 0 ? (
                  <div className="border border-[var(--hairline)] bg-[var(--surface)] p-6 mb-6">
                    <div className="font-serif text-[16px] leading-[1.82] text-[var(--ink)] whitespace-pre-wrap max-w-prose">
                      {activeRecord.report}
                    </div>
                  </div>
                ) : (
                  <div className="border border-dashed border-[var(--hairline-strong)] bg-[var(--surface)] p-6 mb-6">
                    <div className="text-xs font-mono uppercase tracking-wider text-[var(--stamp)] mb-2">
                      Полный боевой отчет не заполнен
                    </div>
                    <p className="font-mono text-xs sm:text-[13px] leading-relaxed text-[var(--ink-muted)] mb-3">
                      {activeRecord.summary}
                    </p>
                    <p className="font-mono text-xs text-[var(--ink-muted)]">
                      Нажмите «Заполнить сводку», чтобы вписать дату битвы, состав отрядов,
                      ход сражения и официальный итог.
                    </p>
                  </div>
                )}

                <div className="pt-5 border-t border-[var(--hairline)] flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setIsEditing(true)}
                      className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 text-xs font-mono bg-[var(--stamp)] text-[#F7F4EC] hover:bg-[var(--stamp-hover)] transition-colors cursor-pointer"
                    >
                      <Pencil className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>
                        {activeRecord.status === 'published'
                          ? 'Редактировать сводку'
                          : 'Заполнить сводку'}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleCopy(activeRecord)}
                      className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 text-xs font-mono border border-[var(--hairline-strong)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--stamp)] transition-colors cursor-pointer"
                    >
                      {copiedId === activeRecord.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[var(--stamp)]" aria-hidden="true" />
                          <span>Скопировано</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Скопировать</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div>
                    {isOriginalRecord(activeRecord.id) ? (
                      <button
                        type="button"
                        onClick={() => {
                          onResetRecord(activeRecord.id);
                          setActiveId(null);
                        }}
                        className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--ink-muted)] hover:text-[var(--stamp)] cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Сбросить шаблон</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          onDeleteRecord(activeRecord.id);
                          setActiveId(null);
                        }}
                        className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--stamp)] hover:underline cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Удалить сводку</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSave();
                }}
                className="space-y-4"
              >
                <div>
                  <label
                    htmlFor="dep-title"
                    className="block text-xs font-mono text-[var(--ink-muted)] mb-1.5"
                  >
                    Заголовок события / битвы
                  </label>
                  <input
                    id="dep-title"
                    type="text"
                    required
                    value={draftTitle}
                    onChange={(e) => setDraftTitle(e.target.value)}
                    className="w-full min-h-[40px] px-3 py-2 text-sm font-mono bg-[var(--surface)] border border-[var(--hairline-strong)] text-[var(--ink)] focus:outline-none focus:border-[var(--stamp)]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label
                      htmlFor="dep-date"
                      className="block text-xs font-mono text-[var(--ink-muted)] mb-1.5"
                    >
                      Дата события
                    </label>
                    <input
                      id="dep-date"
                      type="text"
                      value={draftDate}
                      onChange={(e) => setDraftDate(e.target.value)}
                      className="w-full min-h-[40px] px-3 py-2 text-xs font-mono bg-[var(--surface)] border border-[var(--hairline-strong)] text-[var(--ink)] focus:outline-none focus:border-[var(--stamp)]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="dep-type"
                      className="block text-xs font-mono text-[var(--ink-muted)] mb-1.5"
                    >
                      Тип операции
                    </label>
                    <select
                      id="dep-type"
                      value={draftType}
                      onChange={(e) => setDraftType(e.target.value as DeploymentType)}
                      className="w-full min-h-[40px] px-3 py-2 text-xs font-mono bg-[var(--surface)] border border-[var(--hairline-strong)] text-[var(--ink)] focus:outline-none focus:border-[var(--stamp)]"
                    >
                      <option value="battle">Фракционная битва</option>
                      <option value="deployment">Развертывание</option>
                      <option value="exercise">Учения и патруль</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="dep-outcome"
                      className="block text-xs font-mono text-[var(--ink-muted)] mb-1.5"
                    >
                      Итог
                    </label>
                    <input
                      id="dep-outcome"
                      type="text"
                      value={draftOutcome}
                      onChange={(e) => setDraftOutcome(e.target.value)}
                      placeholder="Победа / Оборона удержана..."
                      className="w-full min-h-[40px] px-3 py-2 text-xs font-mono bg-[var(--surface)] border border-[var(--hairline-strong)] text-[var(--ink)] focus:outline-none focus:border-[var(--stamp)]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="dep-location"
                    className="block text-xs font-mono text-[var(--ink-muted)] mb-1.5"
                  >
                    Сектор / Локация в Албании
                  </label>
                  <input
                    id="dep-location"
                    type="text"
                    value={draftLocation}
                    onChange={(e) => setDraftLocation(e.target.value)}
                    className="w-full min-h-[40px] px-3 py-2 text-xs font-mono bg-[var(--surface)] border border-[var(--hairline-strong)] text-[var(--ink)] focus:outline-none focus:border-[var(--stamp)]"
                  />
                </div>

                <div>
                  <span className="block text-xs font-mono text-[var(--ink-muted)] mb-1.5">
                    Задействованные силы
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {AVAILABLE_UNITS.map((unit) => {
                      const selected = draftUnits.includes(unit);
                      return (
                        <button
                          key={unit}
                          type="button"
                          onClick={() => toggleUnitSelection(unit)}
                          aria-pressed={selected}
                          className={`min-h-[36px] px-3 py-1.5 text-xs font-mono border transition-colors cursor-pointer ${
                            selected
                              ? 'bg-[var(--ink)] text-[var(--canvas)] border-[var(--ink)]'
                              : 'bg-[var(--surface)] text-[var(--ink-muted)] border-[var(--hairline-strong)] hover:text-[var(--ink)]'
                          }`}
                        >
                          {unit}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="dep-summary"
                    className="block text-xs font-mono text-[var(--ink-muted)] mb-1.5"
                  >
                    Краткая аннотация (для ленты)
                  </label>
                  <input
                    id="dep-summary"
                    type="text"
                    value={draftSummary}
                    onChange={(e) => setDraftSummary(e.target.value)}
                    className="w-full min-h-[40px] px-3 py-2 text-xs font-mono bg-[var(--surface)] border border-[var(--hairline-strong)] text-[var(--ink)] focus:outline-none focus:border-[var(--stamp)]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="dep-report"
                    className="block text-xs font-mono text-[var(--ink-muted)] mb-1.5"
                  >
                    Полный отчет о событии
                  </label>
                  <textarea
                    id="dep-report"
                    rows={7}
                    value={draftReport}
                    onChange={(e) => setDraftReport(e.target.value)}
                    placeholder="Опишите дату, противостоящую сторону, ключевые этапы битвы, отличившихся бойцов и результат..."
                    className="w-full p-3 text-sm font-mono leading-relaxed bg-[var(--surface)] border border-[var(--hairline-strong)] text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:outline-none focus:border-[var(--stamp)]"
                  />
                </div>

                <div className="pt-4 border-t border-[var(--hairline)] flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <button
                      type="submit"
                      className="min-h-[40px] px-5 py-2 text-xs font-mono bg-[var(--stamp)] text-[#F7F4EC] hover:bg-[var(--stamp-hover)] transition-colors cursor-pointer"
                    >
                      Сохранить сводку
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsEditing(false)}
                      className="min-h-[40px] px-4 py-2 text-xs font-mono border border-[var(--hairline-strong)] bg-[var(--surface)] text-[var(--ink)] cursor-pointer"
                    >
                      Отмена
                    </button>
                  </div>
                  <span className="text-[11px] font-mono text-[var(--ink-muted)]">
                    Хранение: локально в браузере
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
