import { useState } from 'react';
import type { RankInsignia } from '../data/factionData';

export function NsraEmblem({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer archival seal ring */}
      <circle cx="32" cy="32" r="29" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="32" cy="32" r="24" stroke="currentColor" strokeWidth="0.9" strokeDasharray="2 2" />
      {/* Five-pointed star at crest */}
      <polygon
        points="32,10 33.9,15.5 39.7,15.5 35,18.9 36.8,24.4 32,21 27.2,24.4 29,18.9 24.3,15.5 30.1,15.5"
        fill="var(--stamp)"
      />
      {/* Stylized minimalist twin-headed eagle geometric crest */}
      <path
        d="M32 25 L32 49 M24 29 L32 34 L40 29 M20 35 L32 39 L44 35 M23 43 L32 45 L41 43 M26 26 L23 23 M38 26 L41 23"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      {/* Base ribbon line */}
      <line x1="20" y1="52" x2="44" y2="52" stroke="var(--stamp)" strokeWidth="1.5" />
    </svg>
  );
}

export function RankEpaulette({ insignia }: { insignia: RankInsignia }) {
  return (
    <svg
      viewBox="0 0 72 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-[72px] h-[28px] shrink-0"
      aria-hidden="true"
    >
      {/* Shoulder board outline */}
      <path
        d="M2 3 H60 L70 14 L60 25 H2 Z"
        fill="var(--surface-elevated)"
        stroke="var(--hairline-strong)"
        strokeWidth="1.2"
      />
      {/* Longitudinal officer stripes */}
      {insignia.stripe === 'thin' && (
        <line x1="6" y1="14" x2="58" y2="14" stroke="var(--stamp)" strokeWidth="1.2" />
      )}
      {insignia.stripe === 'double' && (
        <>
          <line x1="6" y1="10" x2="58" y2="10" stroke="var(--stamp)" strokeWidth="1.2" />
          <line x1="6" y1="18" x2="58" y2="18" stroke="var(--stamp)" strokeWidth="1.2" />
        </>
      )}
      {insignia.stripe === 'wreath' && (
        <rect
          x="6"
          y="7"
          width="50"
          height="14"
          stroke="var(--stamp)"
          strokeWidth="1.2"
          strokeDasharray="3 2"
        />
      )}
      {/* Enlisted & NCO vertical bars */}
      {Array.from({ length: insignia.bars }).map((_, i) => (
        <rect
          key={`bar-${i}`}
          x={12 + i * 7}
          y="6"
          width="3.2"
          height="16"
          fill="currentColor"
        />
      ))}
      {/* Officer & Command stars */}
      {Array.from({ length: insignia.stars }).map((_, i) => {
        const cx = insignia.stars === 1 ? 30 : insignia.stars === 2 ? 22 + i * 16 : 16 + i * 14;
        const cy = 14;
        return (
          <polygon
            key={`star-${i}`}
            points={`${cx},${cy - 4.5} ${cx + 1.4},${cy - 1.4} ${cx + 4.5},${cy - 1.4} ${cx + 2},${cy + 0.8} ${cx + 2.9},${cy + 4} ${cx},${cy + 2.1} ${cx - 2.9},${cy + 4} ${cx - 2},${cy + 0.8} ${cx - 4.5},${cy - 1.4} ${cx - 1.4},${cy - 1.4}`}
            fill="currentColor"
          />
        );
      })}
      {/* Brass button at pointed end */}
      <circle cx="62" cy="14" r="2" fill="var(--hairline-strong)" />
    </svg>
  );
}

interface ArchivalImageProps {
  src: string;
  alt: string;
  caption?: string;
  aspectClass?: string;
  className?: string;
}

export function ArchivalImage({
  src,
  alt,
  caption,
  aspectClass = 'aspect-[4/3]',
  className = '',
}: ArchivalImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className={`flex flex-col ${className}`}>
      <div
        className={`relative overflow-hidden border border-[var(--hairline)] bg-[var(--surface)] ${aspectClass}`}
      >
        {!hasError ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className="w-full h-full object-cover archival-photo"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[var(--surface)] text-[var(--ink-muted)]">
            <NsraEmblem className="w-12 h-12 mb-3 opacity-70" />
            <span className="text-xs font-mono uppercase tracking-wider">
              Фотопленка на проявке · Архив НСРА
            </span>
          </div>
        )}
      </div>
      {caption && (
        <figcaption className="mt-2.5 text-xs font-serif italic text-[var(--ink-muted)] leading-snug">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

export function RedactedText({ text }: { text: string }) {
  const [revealed, setRevealed] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setRevealed((prev) => !prev)}
      aria-pressed={revealed}
      title={revealed ? 'Скрыть фрагмент' : 'Нажмите, чтобы рассекретить фрагмент'}
      className={`inline-block px-1.5 py-0.5 mx-0.5 align-baseline font-mono text-[0.9em] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--stamp)] cursor-pointer ${
        revealed
          ? 'bg-[var(--surface)] text-[var(--stamp)] border border-[var(--hairline-strong)]'
          : 'bg-[var(--redacted-bg)] text-transparent hover:opacity-85 select-none'
      }`}
    >
      {text}
    </button>
  );
}
