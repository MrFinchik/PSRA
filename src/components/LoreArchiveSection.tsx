import { useEffect, useMemo, useState } from 'react';
import { Check, Copy, FileText, Pencil, Plus, RotateCcw, Search, Trash2, X } from 'lucide-react';
import { INITIAL_LORE_FILES, type LoreFile, type LoreStatus } from '../data/factionData';

type LoreFilter = 'all' | LoreStatus;

interface LoreArchiveSectionProps {
  loreFiles: LoreFile[];
  onSaveFile: (updated: LoreFile) => void;
  onAddFile: (created: LoreFile) => void;
  onResetFile: (id: string) => void;
  onDeleteFile: (id: string) => void;
}

const CLASSIFICATION_OPTIONS = [
  'Секретно',
  'Совершенно секретно',
  'Особая папка',
  'Для служебного пользования',
  'Рассекречено',
];

export function LoreArchiveSection({
  loreFiles,
  onSaveFile,
  onAddFile,
  onResetFile,
  onDeleteFile,
}: LoreArchiveSectionProps) {
  const [filter, setFilter] = useState<LoreFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFileId, setActiveFileId] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Draft form state
  const [draftTitle, setDraftTitle] = useState('');
  const [draftYear, setDraftYear] = useState('');
  const [draftCategory, setDraftCategory] = useState('');
  const [draftClassification, setDraftClassification] = useState('Секретно');
  const [draftContent, setDraftContent] = useState('');

  const activeFile = useMemo(
    () => loreFiles.find((f) => f.id === activeFileId) ?? null,
    [loreFiles, activeFileId]
  );

  const counts = useMemo(() => {
    const filled = loreFiles.filter((f) => f.status === 'draft').length;
    return {
      all: loreFiles.length,
      pending: loreFiles.length - filled,
      draft: filled,
    };
  }, [loreFiles]);

  const filteredFiles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return loreFiles.filter((file) => {
      const matchesFilter = filter === 'all' || file.status === filter;
      const matchesQuery =
        q.length === 0 ||
        file.title.toLowerCase().includes(q) ||
        file.fileNumber.toLowerCase().includes(q) ||
        file.category.toLowerCase().includes(q) ||
        file.content.toLowerCase().includes(q);
      return matchesFilter && matchesQuery;
    });
  }, [loreFiles, filter, searchQuery]);

  useEffect(() => {
    if (!activeFile) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveFileId(null);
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
  }, [activeFile]);

  const openFile = (file: LoreFile, startInEdit = false) => {
    setActiveFileId(file.id);
    setDraftTitle(file.title);
    setDraftYear(file.year);
    setDraftCategory(file.category);
    setDraftClassification(file.classification);
    setDraftContent(file.content);
    setIsEditing(startInEdit);
  };

  const handleCreateFolder = () => {
    const nextIndex = loreFiles.length + 1;
    const padded = String(nextIndex).padStart(2, '0');
    const newFile: LoreFile = {
      id: `lore-custom-${Date.now()}`,
      fileNumber: `Дело № ${padded}-86`,
      year: '1986',
      title: `Новое архивное дело № ${padded}`,
      classification: 'Секретно',
      category: 'Дополнительный фонд',
      status: 'pending',
      outlinePrompts: [
        'Укажите ключевые события, даты и действующих лиц этого эпизода.',
        'Опишите влияние событий на фракцию НСРА в Cold War.',
      ],
      content: '',
      isCustom: true,
    };
    onAddFile(newFile);
    openFile(newFile, true);
  };

  const handleSaveDraft = () => {
    if (!activeFile) return;
    const trimmedContent = draftContent.trim();
    const updated: LoreFile = {
      ...activeFile,
      title: draftTitle.trim() || activeFile.title,
      year: draftYear.trim() || activeFile.year,
      category: draftCategory.trim() || activeFile.category,
      classification: draftClassification,
      content: draftContent,
      status: trimmedContent.length > 0 ? 'draft' : 'pending',
    };
    onSaveFile(updated);
    setIsEditing(false);
  };

  const handleReset = () => {
    if (!activeFile) return;
    onResetFile(activeFile.id);
    const original = INITIAL_LORE_FILES.find((f) => f.id === activeFile.id);
    if (original) {
      setDraftTitle(original.title);
      setDraftYear(original.year);
      setDraftCategory(original.category);
      setDraftClassification(original.classification);
      setDraftContent(original.content);
    } else {
      setDraftContent('');
    }
    setIsEditing(false);
  };

  const handleCopyText = async (file: LoreFile) => {
    const body =
      file.content.trim().length > 0
        ? file.content
        : file.outlinePrompts.map((p, i) => `${i + 1}. ${p}`).join('\n');
    const formatted = `${file.fileNumber} (${file.year}) — ${file.title}\nГриф: ${file.classification}\n\n${body}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopiedId(file.id);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Clipboard API unavailable in restricted iframe contexts
    }
  };

  return (
    <section id="lore" className="py-16 lg:py-24">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
        {/* Section header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 mb-8 border-b border-[var(--hairline)]">
          <div>
            <div className="text-xs font-mono text-[var(--ink-muted)] mb-2">
              Раздел 04 · Зарезервированный секретный фонд
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--ink)] tracking-tight">
              04. Архив лора
            </h2>
          </div>
          <div className="text-xs font-mono text-[var(--ink-muted)] tabular-nums">
            Заполнено {counts.draft} · Ожидает заполнения {counts.pending}
          </div>
        </div>

        {/* Archival reserve notice */}
        <div className="border border-[var(--hairline)] bg-[var(--surface)] p-5 sm:p-6 mb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="max-w-2xl">
            <div className="text-xs font-mono text-[var(--stamp)] uppercase tracking-wider mb-1.5">
              Фонд подготовлен к дальнейшему наполнению
            </div>
            <p className="font-mono text-xs sm:text-[13.5px] leading-[1.68] text-[var(--ink-muted)]">
              Папки ниже оставлены свободными под будущий лор фракции НСРА. Вы можете
              оставить их в виде аккуратной архивной описи или открыть любое дело и
              заполнить черновик прямо здесь — записи сохраняются локально в вашем
              браузере.
            </p>
          </div>

          <button
            type="button"
            onClick={handleCreateFolder}
            className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 text-xs font-mono border border-[var(--hairline-strong)] bg-[var(--canvas)] text-[var(--ink)] hover:border-[var(--stamp)] hover:text-[var(--stamp)] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--stamp)]"
          >
            <Plus className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Добавить дело</span>
          </button>
        </div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
          <div
            role="tablist"
            aria-label="Фильтр дел архива лора"
            className="flex flex-wrap items-center gap-1 p-1 border border-[var(--hairline)] bg-[var(--surface)]"
          >
            {(
              [
                { id: 'all', label: `Все дела (${counts.all})` },
                { id: 'pending', label: `Ожидают заполнения (${counts.pending})` },
                { id: 'draft', label: `Заполнено локально (${counts.draft})` },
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
                  className={`min-h-[36px] px-3.5 py-1.5 text-xs font-mono tabular-nums transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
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
              placeholder="Поиск по описи дел..."
              aria-label="Поиск по описи дел"
              className="w-full min-h-[40px] pl-9 pr-3 py-2 text-xs font-mono bg-[var(--surface)] border border-[var(--hairline)] text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:outline-none focus:border-[var(--stamp)]"
            />
          </div>
        </div>

        {/* Filing Cabinet Index */}
        <div className="border border-[var(--hairline)] bg-[var(--surface)] divide-y divide-[var(--hairline)]">
          {filteredFiles.length === 0 ? (
            <div className="p-10 text-center font-mono text-sm text-[var(--ink-muted)]">
              В выбранном фильтре дел не найдено.{' '}
              <button
                type="button"
                onClick={() => {
                  setFilter('all');
                  setSearchQuery('');
                }}
                className="underline text-[var(--stamp)] cursor-pointer ml-1"
              >
                Показать всю опись
              </button>
            </div>
          ) : (
            filteredFiles.map((file) => {
              const isDraft = file.status === 'draft';
              return (
                <div
                  key={file.id}
                  className="p-5 sm:px-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-[var(--surface-elevated)]/70 transition-colors duration-150"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-[var(--ink-muted)] mb-1.5">
                      <span className="text-[var(--ink)] tabular-nums">{file.fileNumber}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{file.year}</span>
                      <span aria-hidden="true">·</span>
                      <span>{file.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{file.classification}</span>
                    </div>

                    <h3 className="font-display text-xl font-semibold text-[var(--ink)] leading-snug">
                      {file.title}
                    </h3>

                    <p className="mt-1.5 text-xs font-mono text-[var(--ink-muted)] line-clamp-1">
                      {isDraft
                        ? file.content
                        : `Резервный лист: ${file.outlinePrompts[0] ?? 'Свободная папка для наполнения.'}`}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 shrink-0">
                    {isDraft ? (
                      <span className="font-mono text-[11px] uppercase tracking-wider px-2.5 py-1 border border-[var(--hairline-strong)] text-[var(--ink)] whitespace-nowrap">
                        Черновик сохранен
                      </span>
                    ) : (
                      <span className="archival-stamp">Ожидает заполнения</span>
                    )}

                    <button
                      type="button"
                      onClick={() => openFile(file, false)}
                      className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 text-xs font-mono border border-[var(--hairline-strong)] bg-[var(--canvas)] text-[var(--ink)] hover:border-[var(--stamp)] hover:text-[var(--stamp)] transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--stamp)]"
                    >
                      <FileText className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>Открыть папку</span>
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Lore File Reader & Local Draft Editor Modal */}
      {activeFile && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lore-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-xs"
          onClick={() => {
            setActiveFileId(null);
            setIsEditing(false);
          }}
        >
          <div
            className="w-full max-w-3xl max-h-[90vh] overflow-y-auto border border-[var(--hairline-strong)] bg-[var(--canvas)] text-[var(--ink)] p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 pb-5 mb-6 border-b border-[var(--hairline)]">
              <div>
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-[var(--ink-muted)] mb-2">
                  <span className="tabular-nums">{activeFile.fileNumber}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{activeFile.year}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeFile.category}</span>
                </div>
                <h3
                  id="lore-modal-title"
                  className="font-display text-2xl sm:text-3xl font-semibold text-[var(--ink)] leading-tight"
                >
                  {isEditing ? 'Редактирование черновика дела' : activeFile.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => {
                  setActiveFileId(null);
                  setIsEditing(false);
                }}
                aria-label="Закрыть папку дела"
                className="inline-flex items-center justify-center w-10 h-10 border border-[var(--hairline-strong)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--stamp)] hover:text-[var(--stamp)] shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {!isEditing ? (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                  <span className="archival-stamp">{activeFile.classification}</span>
                  <span className="text-xs font-mono text-[var(--ink-muted)]">
                    Статус:{' '}
                    {activeFile.status === 'draft'
                      ? 'Заполнено локально'
                      : 'Зарезервировано под заполнение'}
                  </span>
                </div>

                {activeFile.content.trim().length > 0 ? (
                  <div className="border border-[var(--hairline)] bg-[var(--surface)] p-6 mb-6">
                    <div className="font-serif text-[16px] leading-[1.85] text-[var(--ink)] whitespace-pre-wrap max-w-prose">
                      {activeFile.content}
                    </div>
                  </div>
                ) : (
                  <div className="border border-dashed border-[var(--hairline-strong)] bg-[var(--surface)] p-6 mb-6">
                    <div className="text-xs font-mono uppercase tracking-wider text-[var(--stamp)] mb-2">
                      Лист архива не заполнен
                    </div>
                    <p className="font-mono text-xs sm:text-[13px] leading-relaxed text-[var(--ink-muted)] mb-5">
                      Эта папка зарезервирована под дальнейшее написание лора фракции
                      НСРА. Рекомендуемая структура содержания для данного дела:
                    </p>
                    <ol className="space-y-2.5 font-mono text-xs sm:text-[13px] text-[var(--ink)]">
                      {activeFile.outlinePrompts.map((prompt, idx) => (
                        <li key={prompt} className="flex items-start gap-3">
                          <span className="text-[var(--ink-muted)] tabular-nums">
                            0{idx + 1}.
                          </span>
                          <span>{prompt}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}

                {/* Action bar */}
                <div className="pt-5 border-t border-[var(--hairline)] flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setIsEditing(true)}
                      className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 text-xs font-mono bg-[var(--stamp)] text-[#F7F4EC] hover:bg-[var(--stamp-hover)] transition-colors duration-150 cursor-pointer"
                    >
                      <Pencil className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>
                        {activeFile.status === 'draft'
                          ? 'Редактировать текст'
                          : 'Заполнить черновик'}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleCopyText(activeFile)}
                      className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 text-xs font-mono border border-[var(--hairline-strong)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--stamp)] transition-colors duration-150 cursor-pointer"
                    >
                      {copiedId === activeFile.id ? (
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

                  <div className="flex items-center gap-3">
                    {activeFile.status === 'draft' && !activeFile.isCustom && (
                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-2 text-xs font-mono text-[var(--ink-muted)] hover:text-[var(--stamp)] cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Сбросить</span>
                      </button>
                    )}

                    {activeFile.isCustom && (
                      <button
                        type="button"
                        onClick={() => {
                          onDeleteFile(activeFile.id);
                          setActiveFileId(null);
                        }}
                        className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-2 text-xs font-mono text-[var(--stamp)] hover:underline cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Удалить дело</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              /* Edit Form */
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSaveDraft();
                }}
                className="space-y-5"
              >
                <div>
                  <label
                    htmlFor="lore-title-input"
                    className="block text-xs font-mono text-[var(--ink-muted)] mb-1.5"
                  >
                    Название дела
                  </label>
                  <input
                    id="lore-title-input"
                    type="text"
                    value={draftTitle}
                    onChange={(e) => setDraftTitle(e.target.value)}
                    required
                    className="w-full min-h-[42px] px-3.5 py-2 text-sm font-mono bg-[var(--surface)] border border-[var(--hairline-strong)] text-[var(--ink)] focus:outline-none focus:border-[var(--stamp)]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label
                      htmlFor="lore-year-input"
                      className="block text-xs font-mono text-[var(--ink-muted)] mb-1.5"
                    >
                      Период / год
                    </label>
                    <input
                      id="lore-year-input"
                      type="text"
                      value={draftYear}
                      onChange={(e) => setDraftYear(e.target.value)}
                      className="w-full min-h-[40px] px-3 py-2 text-xs font-mono bg-[var(--surface)] border border-[var(--hairline-strong)] text-[var(--ink)] focus:outline-none focus:border-[var(--stamp)]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="lore-category-input"
                      className="block text-xs font-mono text-[var(--ink-muted)] mb-1.5"
                    >
                      Раздел описи
                    </label>
                    <input
                      id="lore-category-input"
                      type="text"
                      value={draftCategory}
                      onChange={(e) => setDraftCategory(e.target.value)}
                      className="w-full min-h-[40px] px-3 py-2 text-xs font-mono bg-[var(--surface)] border border-[var(--hairline-strong)] text-[var(--ink)] focus:outline-none focus:border-[var(--stamp)]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="lore-class-select"
                      className="block text-xs font-mono text-[var(--ink-muted)] mb-1.5"
                    >
                      Гриф секретности
                    </label>
                    <select
                      id="lore-class-select"
                      value={draftClassification}
                      onChange={(e) => setDraftClassification(e.target.value)}
                      className="w-full min-h-[40px] px-3 py-2 text-xs font-mono bg-[var(--surface)] border border-[var(--hairline-strong)] text-[var(--ink)] focus:outline-none focus:border-[var(--stamp)]"
                    >
                      {CLASSIFICATION_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="lore-content-textarea"
                    className="block text-xs font-mono text-[var(--ink-muted)] mb-1.5"
                  >
                    Текст документа (оставьте пустым, чтобы вернуть статус «Ожидает заполнения»)
                  </label>
                  <textarea
                    id="lore-content-textarea"
                    rows={9}
                    value={draftContent}
                    onChange={(e) => setDraftContent(e.target.value)}
                    placeholder="Введите текст лора, хронику событий, приказы или выписки для этого дела..."
                    className="w-full p-3.5 text-sm font-mono leading-relaxed bg-[var(--surface)] border border-[var(--hairline-strong)] text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:outline-none focus:border-[var(--stamp)] resize-y"
                  />
                </div>

                <div className="pt-4 border-t border-[var(--hairline)] flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <button
                      type="submit"
                      className="min-h-[40px] px-5 py-2 text-xs font-mono bg-[var(--stamp)] text-[#F7F4EC] hover:bg-[var(--stamp-hover)] transition-colors duration-150 cursor-pointer"
                    >
                      Сохранить черновик
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsEditing(false)}
                      className="min-h-[40px] px-4 py-2 text-xs font-mono border border-[var(--hairline-strong)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--ink)] transition-colors duration-150 cursor-pointer"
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
