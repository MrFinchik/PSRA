import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUp, Search, X } from 'lucide-react';
import { CONSTITUTION_CHAPTERS } from '../data/constitutionData';
import { NsraEmblem } from './ArchivalGraphics';

interface ConstitutionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ConstitutionModal({ isOpen, onClose }: ConstitutionModalProps) {
  const [selectedChapterId, setSelectedChapterId] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const filteredChapters = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CONSTITUTION_CHAPTERS.filter(
      (chapter) => selectedChapterId === 'all' || chapter.id === selectedChapterId
    )
      .map((chapter) => {
        if (!q) return chapter;
        const matchedParts = chapter.parts
          .map((part) => ({
            ...part,
            articles: part.articles.filter(
              (article) =>
                article.code.toLowerCase().includes(q) ||
                article.text.toLowerCase().includes(q)
            ),
          }))
          .filter((part) => part.articles.length > 0);
        return { ...chapter, parts: matchedParts };
      })
      .filter(
        (chapter) =>
          chapter.parts.length > 0 ||
          (q.length > 0 && chapter.title.toLowerCase().includes(q))
      );
  }, [selectedChapterId, searchQuery]);

  if (!isOpen) return null;

  const scrollToTop = () => {
    scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="constitution-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl h-[90vh] flex flex-col border border-[var(--hairline-strong)] bg-[var(--canvas)] text-[var(--ink)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Fixed Document Header */}
        <div className="p-5 sm:p-6 border-b border-[var(--hairline)] bg-[var(--surface)] shrink-0">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div className="flex items-center gap-3.5">
              <NsraEmblem className="w-10 h-10 text-[var(--ink)] shrink-0 hidden sm:block" />
              <div>
                <div className="text-xs font-mono text-[var(--stamp)] uppercase tracking-wider mb-1">
                  Официальный свод правил · 7 глав
                </div>
                <h2
                  id="constitution-modal-title"
                  className="font-display text-2xl sm:text-3xl font-semibold text-[var(--ink)] leading-tight"
                >
                  Конституция Народной Социалистической Республики Албания
                </h2>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Закрыть Конституцию НСРА"
              className="inline-flex items-center justify-center w-10 h-10 border border-[var(--hairline-strong)] bg-[var(--canvas)] text-[var(--ink)] hover:border-[var(--stamp)] hover:text-[var(--stamp)] shrink-0 cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {/* Search & Chapter Table of Contents */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1">
              <button
                type="button"
                onClick={() => setSelectedChapterId('all')}
                className={`px-2.5 py-1.5 text-xs font-mono border transition-colors cursor-pointer whitespace-nowrap ${
                  selectedChapterId === 'all'
                    ? 'bg-[var(--ink)] text-[var(--canvas)] border-[var(--ink)]'
                    : 'bg-[var(--canvas)] text-[var(--ink-muted)] border-[var(--hairline)] hover:text-[var(--ink)]'
                }`}
              >
                Все главы
              </button>
              {CONSTITUTION_CHAPTERS.map((ch, idx) => (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => {
                    setSelectedChapterId(ch.id);
                    scrollToTop();
                  }}
                  className={`px-2.5 py-1.5 text-xs font-mono tabular-nums border transition-colors cursor-pointer whitespace-nowrap ${
                    selectedChapterId === ch.id
                      ? 'bg-[var(--stamp)] text-[#F7F4EC] border-[var(--stamp)]'
                      : 'bg-[var(--canvas)] text-[var(--ink-muted)] border-[var(--hairline)] hover:text-[var(--ink)]'
                  }`}
                >
                  Гл. {idx + 1}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-64 shrink-0">
              <Search
                className="w-3.5 h-3.5 text-[var(--ink-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Поиск по статьям (напр. 7.1.5)..."
                aria-label="Поиск по Конституции НСРА"
                className="w-full min-h-[36px] pl-8 pr-3 py-1.5 text-xs font-mono bg-[var(--canvas)] border border-[var(--hairline-strong)] text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:outline-none focus:border-[var(--stamp)]"
              />
            </div>
          </div>
        </div>

        {/* Scrollable Document Body */}
        <div
          ref={scrollContainerRef}
          className="flex-1 overflow-y-auto p-5 sm:p-8 space-y-10"
        >
          {/* Quick clickable Table of Contents when viewing all chapters */}
          {selectedChapterId === 'all' && !searchQuery.trim() && (
            <div className="border border-[var(--hairline)] bg-[var(--surface)] p-5">
              <div className="text-xs font-mono uppercase tracking-wider text-[var(--ink-muted)] mb-3">
                Оглавление
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {CONSTITUTION_CHAPTERS.map((ch, idx) => (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => {
                      setSelectedChapterId(ch.id);
                      scrollToTop();
                    }}
                    className="text-left flex items-baseline gap-2.5 py-1.5 px-2 text-xs sm:text-[13px] font-mono text-[var(--ink)] hover:text-[var(--stamp)] hover:bg-[var(--canvas)] transition-colors cursor-pointer"
                  >
                    <span className="text-[var(--stamp)] tabular-nums shrink-0">
                      0{idx + 1}.
                    </span>
                    <span>{ch.title}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {filteredChapters.length === 0 ? (
            <div className="py-12 text-center font-mono text-sm text-[var(--ink-muted)]">
              По запросу «{searchQuery}» статей не найдено.{' '}
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedChapterId('all');
                }}
                className="underline text-[var(--stamp)] cursor-pointer ml-1"
              >
                Показать всю Конституцию
              </button>
            </div>
          ) : (
            filteredChapters.map((chapter) => (
              <section key={chapter.id} className="space-y-6">
                <div className="pb-3 border-b border-[var(--hairline-strong)]">
                  <div className="text-xs font-mono text-[var(--stamp)] uppercase tracking-wider mb-1">
                    {chapter.number}
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-[var(--ink)]">
                    {chapter.title}
                  </h3>
                  {chapter.intro && (
                    <p className="mt-2 text-xs sm:text-[13px] font-mono text-[var(--ink-muted)]">
                      {chapter.intro}
                    </p>
                  )}
                </div>

                <div className="space-y-6">
                  {chapter.parts.map((part, pIdx) => (
                    <div key={part.title ?? `part-${pIdx}`} className="space-y-3">
                      {part.title && (
                        <h4 className="font-mono text-xs sm:text-sm font-semibold text-[var(--ink)] uppercase tracking-wider pt-1">
                          {part.title}
                        </h4>
                      )}

                      <div className="divide-y divide-[var(--hairline)] border border-[var(--hairline)] bg-[var(--surface)]">
                        {part.articles.map((article) => (
                          <div
                            key={article.code}
                            className="p-4 flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-4"
                          >
                            <span className="font-mono text-xs font-semibold text-[var(--stamp)] tabular-nums shrink-0 sm:w-14">
                              {article.code}
                            </span>
                            <p className="font-serif text-[15px] leading-[1.72] text-[var(--ink)]">
                              {article.text}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            ))
          )}
        </div>

        {/* Footer with Jump to TOC */}
        <div className="px-5 sm:px-6 py-3.5 border-t border-[var(--hairline)] bg-[var(--surface)] flex items-center justify-between gap-4 shrink-0">
          <button
            type="button"
            onClick={() => {
              setSelectedChapterId('all');
              setSearchQuery('');
              scrollToTop();
            }}
            className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--ink)] hover:text-[var(--stamp)] cursor-pointer"
          >
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            <span>К оглавлению</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="min-h-[36px] px-4 py-1.5 text-xs font-mono border border-[var(--hairline-strong)] bg-[var(--canvas)] text-[var(--ink)] hover:border-[var(--stamp)] cursor-pointer"
          >
            Закрыть
          </button>
        </div>
      </div>
    </div>
  );
}
