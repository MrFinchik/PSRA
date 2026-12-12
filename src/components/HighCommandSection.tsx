import { useEffect, useState } from 'react';
import { Pencil, Plus, RotateCcw, Trash2, Users, X } from 'lucide-react';
import { INITIAL_HIGH_COMMAND_CARDS, type HighCommandCard } from '../data/factionData';
import { NsraEmblem } from './ArchivalGraphics';

interface HighCommandSectionProps {
  cards: HighCommandCard[];
  ccMembers: string[];
  onSaveCard: (updated: HighCommandCard) => void;
  onAddCard: (created: HighCommandCard) => void;
  onResetCard: (id: string) => void;
  onDeleteCard: (id: string) => void;
  onAddCcMember: (name: string) => void;
  onRemoveCcMember: (index: number) => void;
}

export function HighCommandSection({
  cards,
  ccMembers,
  onSaveCard,
  onAddCard,
  onResetCard,
  onDeleteCard,
  onAddCcMember,
  onRemoveCcMember,
}: HighCommandSectionProps) {
  const [editingCard, setEditingCard] = useState<HighCommandCard | null>(null);
  const [office, setOffice] = useState('');
  const [department, setDepartment] = useState('');
  const [holderName, setHolderName] = useState('');
  const [rankTitle, setRankTitle] = useState('');
  const [clearance, setClearance] = useState('Особая папка');
  const [responsibilities, setResponsibilities] = useState('');
  const [notes, setNotes] = useState('');
  const [newCcMember, setNewCcMember] = useState('');

  const assignedCount = cards.filter((c) => c.status === 'assigned').length;

  useEffect(() => {
    if (!editingCard) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setEditingCard(null);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [editingCard]);

  const openEditor = (card: HighCommandCard) => {
    setEditingCard(card);
    setOffice(card.office);
    setDepartment(card.department);
    setHolderName(card.holderName);
    setRankTitle(card.rankTitle);
    setClearance(card.clearance);
    setResponsibilities(card.responsibilities);
    setNotes(card.notes);
  };

  const handleAddOffice = () => {
    const num = String(cards.length + 1).padStart(2, '0');
    const created: HighCommandCard = {
      id: `hc-custom-${Date.now()}`,
      cardNumber: `Карта № ${num}`,
      office: 'Высшая должность НСРА',
      department: 'Совет министров / Командование',
      holderName: '',
      rankTitle: 'Назначается позже',
      status: 'vacant',
      clearance: 'Совершенно секретно',
      responsibilities: 'Укажите сферу ответственности и полномочия должности.',
      notes: '',
      isCustom: true,
    };
    onAddCard(created);
    openEditor(created);
  };

  const handleSubmit = () => {
    if (!editingCard) return;
    const trimmedHolder = holderName.trim();
    onSaveCard({
      ...editingCard,
      office: office.trim() || editingCard.office,
      department: department.trim() || editingCard.department,
      holderName: trimmedHolder,
      rankTitle: rankTitle.trim() || 'Уточняется',
      clearance: clearance.trim() || editingCard.clearance,
      responsibilities: responsibilities.trim() || editingCard.responsibilities,
      notes: notes.trim(),
      status: trimmedHolder.length > 0 ? 'assigned' : 'vacant',
    });
    setEditingCard(null);
  };

  const handleAddCcSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = newCcMember.trim();
    if (!cleaned) return;
    onAddCcMember(cleaned);
    setNewCcMember('');
  };

  const isOriginalCard = (id: string) =>
    INITIAL_HIGH_COMMAND_CARDS.some((card) => card.id === id);

  return (
    <section id="command" className="py-16 lg:py-24 border-b border-[var(--hairline)]">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
        {/* Section header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 mb-8 border-b border-[var(--hairline)]">
          <div>
            <div className="text-xs font-mono text-[var(--ink-muted)] mb-2">
              Раздел 03 · Совет министров, высшие посты и Центральный комитет
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--ink)] tracking-tight">
              03. Высшие чины и ЦК
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <span className="text-xs font-mono text-[var(--ink-muted)] tabular-nums">
              Назначено {assignedCount} из {cards.length} постов
            </span>
            <button
              type="button"
              onClick={handleAddOffice}
              className="inline-flex items-center gap-2 min-h-[40px] px-3.5 py-2 text-xs font-mono border border-[var(--hairline-strong)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--stamp)] hover:text-[var(--stamp)] transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--stamp)]"
            >
              <Plus className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Добавить должность</span>
            </button>
          </div>
        </div>

        {/* 3x2 Ministries & High Leadership Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {cards.map((card) => {
            const isAssigned = card.status === 'assigned';
            return (
              <article
                key={card.id}
                className="border border-[var(--hairline)] bg-[var(--surface)] p-6 flex flex-col justify-between transition-colors duration-150 hover:border-[var(--hairline-strong)]"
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
                    <NsraEmblem className="w-9 h-9 text-[var(--ink-muted)] shrink-0 opacity-75" />
                  </div>

                  <dl className="space-y-3 mb-5 text-xs font-mono">
                    <div>
                      <dt className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)] mb-1">
                        Позывной / Ник
                      </dt>
                      <dd
                        className={
                          isAssigned
                            ? 'text-sm text-[var(--ink)] font-semibold border border-[var(--hairline-strong)] px-2.5 py-1.5 bg-[var(--canvas)]'
                            : 'text-xs text-[var(--ink-muted)] border border-dashed border-[var(--hairline-strong)] px-2.5 py-1.5 bg-[var(--canvas)]'
                        }
                      >
                        {isAssigned ? card.holderName : 'Зарезервировано под заполнение'}
                      </dd>
                    </div>

                    <div>
                      <dt className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)] mb-0.5">
                        Статус / Звание
                      </dt>
                      <dd className="text-[var(--ink)]">{card.rankTitle}</dd>
                    </div>

                    <div>
                      <dt className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)] mb-0.5">
                        Полномочия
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
                      Назначено
                    </span>
                  ) : (
                    <span className="archival-stamp">Ожидает данных</span>
                  )}

                  <button
                    type="button"
                    onClick={() => openEditor(card)}
                    className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 text-xs font-mono border border-[var(--hairline-strong)] bg-[var(--canvas)] text-[var(--ink)] hover:border-[var(--stamp)] hover:text-[var(--stamp)] transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--stamp)]"
                  >
                    <Pencil className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{isAssigned ? 'Изменить' : 'Заполнить'}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Dedicated Large Full-Width Panel for Central Committee (ЦК) */}
        <div className="border border-[var(--hairline-strong)] bg-[var(--surface)] p-6 sm:p-8">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 pb-6 mb-6 border-b border-[var(--hairline)]">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <span className="archival-stamp">Высший коллегиальный орган</span>
                <span className="text-xs font-mono text-[var(--ink-muted)] tabular-nums">
                  Состав ЦК: {ccMembers.length} записей
                </span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--ink)] mt-2">
                Центральный комитет НСРА (ЦК)
              </h3>
              <p className="font-mono text-xs sm:text-[14px] leading-[1.7] text-[var(--ink)] mt-2.5">
                Основное назначение ЦК: принятие ключевых стратегических, кадровых и
                политических решений для фракции, утверждение поправок в Конституцию и
                рассмотрение апелляций.
              </p>
            </div>

            <form
              onSubmit={handleAddCcSubmit}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 shrink-0 w-full lg:w-auto"
            >
              <input
                type="text"
                value={newCcMember}
                onChange={(e) => setNewCcMember(e.target.value)}
                placeholder="Ник / позывной члена ЦК..."
                aria-label="Добавить ник члена ЦК"
                className="min-h-[40px] px-3 py-2 text-xs font-mono bg-[var(--canvas)] border border-[var(--hairline-strong)] text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:outline-none focus:border-[var(--stamp)] sm:w-60"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-4 py-2 text-xs font-mono bg-[var(--stamp)] text-[#F7F4EC] hover:bg-[var(--stamp-hover)] transition-colors whitespace-nowrap cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Добавить в ЦК</span>
              </button>
            </form>
          </div>

          {ccMembers.length === 0 ? (
            <div className="border border-dashed border-[var(--hairline-strong)] bg-[var(--canvas)] p-6 text-center">
              <Users
                className="w-6 h-6 text-[var(--ink-muted)] mx-auto mb-2.5"
                aria-hidden="true"
              />
              <div className="font-mono text-xs sm:text-sm text-[var(--ink)] mb-1">
                Список членов Центрального комитета подготовлен к заполнению
              </div>
              <p className="font-mono text-xs text-[var(--ink-muted)] max-w-xl mx-auto">
                Здесь будут размещены ники всех членов ЦК НСРА. Вы можете добавить их
                сейчас через форму выше (сохраняется локально) или заполнить единым
                списком позже.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {ccMembers.map((member, index) => (
                <div
                  key={`${member}-${index}`}
                  className="flex items-center justify-between gap-2 px-3.5 py-2.5 border border-[var(--hairline)] bg-[var(--canvas)] text-xs font-mono"
                >
                  <div className="min-w-0 flex items-center gap-2">
                    <span className="text-[var(--stamp)] tabular-nums shrink-0">
                      {String(index + 1).padStart(2, '0')}.
                    </span>
                    <span className="text-[var(--ink)] truncate">{member}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemoveCcMember(index)}
                    aria-label={`Удалить ${member} из списка ЦК`}
                    className="text-[var(--ink-muted)] hover:text-[var(--stamp)] cursor-pointer shrink-0 p-1"
                  >
                    <X className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Edit High Command Card Modal */}
      {editingCard && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="hc-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-xs"
          onClick={() => setEditingCard(null)}
        >
          <div
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto border border-[var(--hairline-strong)] bg-[var(--canvas)] text-[var(--ink)] p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-5 mb-6 border-b border-[var(--hairline)]">
              <div>
                <div className="text-xs font-mono text-[var(--ink-muted)] tabular-nums mb-1">
                  {editingCard.cardNumber}
                </div>
                <h3
                  id="hc-modal-title"
                  className="font-display text-2xl font-semibold text-[var(--ink)]"
                >
                  Карточка высшего чина
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setEditingCard(null)}
                aria-label="Закрыть окно редактирования"
                className="inline-flex items-center justify-center w-10 h-10 border border-[var(--hairline-strong)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--stamp)] cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSubmit();
              }}
              className="space-y-4"
            >
              <div>
                <label
                  htmlFor="hc-office"
                  className="block text-xs font-mono text-[var(--ink-muted)] mb-1.5"
                >
                  Наименование должности
                </label>
                <input
                  id="hc-office"
                  type="text"
                  required
                  value={office}
                  onChange={(e) => setOffice(e.target.value)}
                  className="w-full min-h-[40px] px-3 py-2 text-sm font-mono bg-[var(--surface)] border border-[var(--hairline-strong)] text-[var(--ink)] focus:outline-none focus:border-[var(--stamp)]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="hc-holder"
                    className="block text-xs font-mono text-[var(--ink-muted)] mb-1.5"
                  >
                    Позывной / Ник (Roblox)
                  </label>
                  <input
                    id="hc-holder"
                    type="text"
                    value={holderName}
                    onChange={(e) => setHolderName(e.target.value)}
                    placeholder="Оставьте пустым, если вакантно"
                    className="w-full min-h-[40px] px-3 py-2 text-xs font-mono bg-[var(--surface)] border border-[var(--hairline-strong)] text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:outline-none focus:border-[var(--stamp)]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="hc-rank"
                    className="block text-xs font-mono text-[var(--ink-muted)] mb-1.5"
                  >
                    Статус / Звание
                  </label>
                  <input
                    id="hc-rank"
                    type="text"
                    value={rankTitle}
                    onChange={(e) => setRankTitle(e.target.value)}
                    placeholder="Например: Генерал Армии"
                    className="w-full min-h-[40px] px-3 py-2 text-xs font-mono bg-[var(--surface)] border border-[var(--hairline-strong)] text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:outline-none focus:border-[var(--stamp)]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="hc-dept"
                    className="block text-xs font-mono text-[var(--ink-muted)] mb-1.5"
                  >
                    Ведомство / Министерство
                  </label>
                  <input
                    id="hc-dept"
                    type="text"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="w-full min-h-[40px] px-3 py-2 text-xs font-mono bg-[var(--surface)] border border-[var(--hairline-strong)] text-[var(--ink)] focus:outline-none focus:border-[var(--stamp)]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="hc-clearance"
                    className="block text-xs font-mono text-[var(--ink-muted)] mb-1.5"
                  >
                    Уровень допуска
                  </label>
                  <input
                    id="hc-clearance"
                    type="text"
                    value={clearance}
                    onChange={(e) => setClearance(e.target.value)}
                    className="w-full min-h-[40px] px-3 py-2 text-xs font-mono bg-[var(--surface)] border border-[var(--hairline-strong)] text-[var(--ink)] focus:outline-none focus:border-[var(--stamp)]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="hc-resp"
                  className="block text-xs font-mono text-[var(--ink-muted)] mb-1.5"
                >
                  Полномочия и задачи должности
                </label>
                <textarea
                  id="hc-resp"
                  rows={3}
                  value={responsibilities}
                  onChange={(e) => setResponsibilities(e.target.value)}
                  className="w-full p-3 text-xs font-mono leading-relaxed bg-[var(--surface)] border border-[var(--hairline-strong)] text-[var(--ink)] focus:outline-none focus:border-[var(--stamp)]"
                />
              </div>

              <div>
                <label
                  htmlFor="hc-notes"
                  className="block text-xs font-mono text-[var(--ink-muted)] mb-1.5"
                >
                  Заметки
                </label>
                <input
                  id="hc-notes"
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full min-h-[40px] px-3 py-2 text-xs font-mono bg-[var(--surface)] border border-[var(--hairline-strong)] text-[var(--ink)] focus:outline-none focus:border-[var(--stamp)]"
                />
              </div>

              <div className="pt-5 border-t border-[var(--hairline)] flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <button
                    type="submit"
                    className="min-h-[40px] px-5 py-2 text-xs font-mono bg-[var(--stamp)] text-[#F7F4EC] hover:bg-[var(--stamp-hover)] transition-colors cursor-pointer"
                  >
                    Сохранить карточку
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingCard(null)}
                    className="min-h-[40px] px-4 py-2 text-xs font-mono border border-[var(--hairline-strong)] bg-[var(--surface)] text-[var(--ink)] cursor-pointer"
                  >
                    Отмена
                  </button>
                </div>

                <div>
                  {isOriginalCard(editingCard.id) ? (
                    <button
                      type="button"
                      onClick={() => {
                        onResetCard(editingCard.id);
                        setEditingCard(null);
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--ink-muted)] hover:text-[var(--stamp)] cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Сбросить</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        onDeleteCard(editingCard.id);
                        setEditingCard(null);
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--stamp)] hover:underline cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Удалить</span>
                    </button>
                  )}
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
