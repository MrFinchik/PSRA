import { useState } from 'react';
import type { RankInsignia } from '../data/factionData';

export function NsraEmblem({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 210"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Subtle parchment inner medallion so the black Albanian eagle stays crisp in both Light & Dark themes */}
      <ellipse
        cx="100"
        cy="108"
        rx="57"
        ry="62"
        fill="#EFE9D8"
        stroke="#C4932E"
        strokeWidth="2"
      />

      {/* Golden Wheat Wreath — Left & Right Sheaves */}
      <g stroke="#7D5612" strokeWidth="1.2" strokeLinejoin="round">
        {/* Left outer & inner wheat stem */}
        <path
          d="M92 178 C46 168, 22 132, 26 84 C29 55, 48 34, 72 24"
          stroke="#C8962C"
          strokeWidth="6.5"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M92 178 C54 166, 34 134, 38 88 C41 62, 56 42, 76 32"
          stroke="#E8BD52"
          strokeWidth="3.5"
          strokeLinecap="round"
          fill="none"
        />
        {/* Right outer & inner wheat stem */}
        <path
          d="M108 178 C154 168, 178 132, 174 84 C171 55, 152 34, 128 24"
          stroke="#C8962C"
          strokeWidth="6.5"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M108 178 C146 166, 166 134, 162 88 C159 62, 144 42, 124 32"
          stroke="#E8BD52"
          strokeWidth="3.5"
          strokeLinecap="round"
          fill="none"
        />

        {/* Left wheat grains */}
        <ellipse cx="66" cy="30" rx="5.5" ry="10" transform="rotate(-48 66 30)" fill="#E6B949" />
        <ellipse cx="52" cy="43" rx="5.5" ry="10.5" transform="rotate(-38 52 43)" fill="#F0CA65" />
        <ellipse cx="40" cy="59" rx="5.5" ry="11" transform="rotate(-26 40 59)" fill="#E6B949" />
        <ellipse cx="32" cy="77" rx="5.5" ry="11" transform="rotate(-14 32 77)" fill="#F0CA65" />
        <ellipse cx="29" cy="96" rx="5.5" ry="11" transform="rotate(-4 29 96)" fill="#E6B949" />
        <ellipse cx="31" cy="115" rx="5.5" ry="11" transform="rotate(10 31 115)" fill="#F0CA65" />
        <ellipse cx="37" cy="133" rx="5.5" ry="11" transform="rotate(24 37 133)" fill="#E6B949" />
        <ellipse cx="48" cy="150" rx="5.5" ry="10.5" transform="rotate(38 48 150)" fill="#F0CA65" />
        <ellipse cx="63" cy="164" rx="5.5" ry="10" transform="rotate(52 63 164)" fill="#E6B949" />
        {/* Inner left grains */}
        <ellipse cx="47" cy="69" rx="4.5" ry="9" transform="rotate(-22 47 69)" fill="#D9A83B" />
        <ellipse cx="41" cy="88" rx="4.5" ry="9" transform="rotate(-8 41 88)" fill="#E6B949" />
        <ellipse cx="42" cy="108" rx="4.5" ry="9" transform="rotate(8 42 108)" fill="#D9A83B" />
        <ellipse cx="49" cy="127" rx="4.5" ry="9" transform="rotate(24 49 127)" fill="#E6B949" />

        {/* Right wheat grains */}
        <ellipse cx="134" cy="30" rx="5.5" ry="10" transform="rotate(48 134 30)" fill="#E6B949" />
        <ellipse cx="148" cy="43" rx="5.5" ry="10.5" transform="rotate(38 148 43)" fill="#F0CA65" />
        <ellipse cx="160" cy="59" rx="5.5" ry="11" transform="rotate(26 160 59)" fill="#E6B949" />
        <ellipse cx="168" cy="77" rx="5.5" ry="11" transform="rotate(14 168 77)" fill="#F0CA65" />
        <ellipse cx="171" cy="96" rx="5.5" ry="11" transform="rotate(4 171 96)" fill="#E6B949" />
        <ellipse cx="169" cy="115" rx="5.5" ry="11" transform="rotate(-10 169 115)" fill="#F0CA65" />
        <ellipse cx="163" cy="133" rx="5.5" ry="11" transform="rotate(-24 163 133)" fill="#E6B949" />
        <ellipse cx="152" cy="150" rx="5.5" ry="10.5" transform="rotate(-38 152 150)" fill="#F0CA65" />
        <ellipse cx="137" cy="164" rx="5.5" ry="10" transform="rotate(-52 137 164)" fill="#E6B949" />
        {/* Inner right grains */}
        <ellipse cx="153" cy="69" rx="4.5" ry="9" transform="rotate(22 153 69)" fill="#D9A83B" />
        <ellipse cx="159" cy="88" rx="4.5" ry="9" transform="rotate(8 159 88)" fill="#E6B949" />
        <ellipse cx="158" cy="108" rx="4.5" ry="9" transform="rotate(-8 158 108)" fill="#D9A83B" />
        <ellipse cx="151" cy="127" rx="4.5" ry="9" transform="rotate(-24 151 127)" fill="#E6B949" />
      </g>

      {/* Crimson Ribbon Coils Wrapping Left & Right Wheat Sheaves */}
      <g fill="#B81D1D" stroke="#6E0E0E" strokeWidth="1.2">
        {/* Left wraps */}
        <path d="M23 76 Q36 68 48 75 L45 86 Q34 80 21 87 Z" />
        <path d="M22 114 Q36 107 49 115 L46 126 Q34 119 23 126 Z" />
        <path d="M34 146 Q49 140 62 149 L57 160 Q45 152 33 157 Z" />
        {/* Right wraps */}
        <path d="M177 76 Q164 68 152 75 L155 86 Q166 80 179 87 Z" />
        <path d="M178 114 Q164 107 151 115 L154 126 Q166 119 177 126 Z" />
        <path d="M166 146 Q151 140 138 149 L143 160 Q155 152 167 157 Z" />
      </g>

      {/* Iconic Black Double-Headed Albanian Eagle */}
      <g fill="#121210" stroke="#121210" strokeWidth="0.6" strokeLinejoin="round">
        {/* Central torso & shield chest */}
        <path d="M100 72 C108 74, 113 88, 111 112 C110 124, 105 133, 100 138 C95 133, 90 124, 89 112 C87 88, 92 74, 100 72 Z" />

        {/* Left neck & head */}
        <path d="M97 80 C93 70, 91 63, 86 60 C82 57, 76 58, 72 62 C76 62, 79 63, 81 65 C77 66, 74 68, 73 70 C77 69, 81 69, 84 68 C86 73, 88 80, 91 87 Z" />
        {/* Left crest feather */}
        <path d="M84 58 L89 54 L88 60 Z" />

        {/* Right neck & head */}
        <path d="M103 80 C107 70, 109 63, 114 60 C118 57, 124 58, 128 62 C124 62, 121 63, 119 65 C123 66, 126 68, 127 70 C123 69, 119 69, 116 68 C114 73, 112 80, 109 87 Z" />
        {/* Right crest feather */}
        <path d="M116 58 L111 54 L112 60 Z" />

        {/* Left outstretched serrated wing (7 primary feathers) */}
        <path d="M91 86 L54 67 L61 77 L50 78 L60 86 L49 89 L61 95 L51 100 L64 103 L55 110 L69 111 L61 119 L76 117 L71 124 L89 116 Z" />
        {/* Right outstretched serrated wing (7 primary feathers) */}
        <path d="M109 86 L146 67 L139 77 L150 78 L140 86 L151 89 L139 95 L149 100 L136 103 L145 110 L131 111 L139 119 L124 117 L129 124 L111 116 Z" />

        {/* Left leg & spread talons */}
        <path d="M92 121 L80 132 L72 130 L78 135 L71 139 L79 138 L77 145 L83 138 L94 129 Z" />
        {/* Right leg & spread talons */}
        <path d="M108 121 L120 132 L128 130 L122 135 L129 139 L121 138 L123 145 L117 138 L106 129 Z" />

        {/* Fanned heraldic tail feathers */}
        <path d="M100 134 L91 148 L95 147 L93 155 L98 151 L100 159 L102 151 L107 155 L105 147 L109 148 Z" />
      </g>

      {/* Eagle eye highlights */}
      <circle cx="83" cy="62" r="1.1" fill="#EFE9D8" />
      <circle cx="117" cy="62" r="1.1" fill="#EFE9D8" />

      {/* Bottom Crimson State Banner: "24 MAJ 1944" */}
      <g>
        <path
          d="M52 167 Q100 184 148 167 L142 191 Q100 205 58 191 Z"
          fill="#B81D1D"
          stroke="#6E0E0E"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M56 171 Q100 187 144 171"
          stroke="#E8BD52"
          strokeWidth="1"
          fill="none"
          opacity="0.8"
        />
        <path
          d="M60 188 Q100 201 140 188"
          stroke="#E8BD52"
          strokeWidth="1"
          fill="none"
          opacity="0.8"
        />
        <text
          x="100"
          y="186"
          textAnchor="middle"
          fill="#F2CA5E"
          fontSize="11.5"
          fontWeight="700"
          fontFamily="Oswald, sans-serif"
          letterSpacing="1.1"
        >
          24 MAJ 1944
        </text>
      </g>

      {/* Gold-Outlined Crimson Five-Pointed Star at Crest */}
      <polygon
        points="100,6 105.5,21.5 122,21.5 108.6,31.2 113.8,46.8 100,37.2 86.2,46.8 91.4,31.2 78,21.5 94.5,21.5"
        fill="#C91E1E"
        stroke="#E8BD52"
        strokeWidth="2.4"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

export function RankEpaulette({ insignia }: { insignia: RankInsignia }) {
  const starPositions = (count: number) => {
    if (count === 1) return [31];
    if (count === 2) return [22, 40];
    if (count === 3) return [16, 31, 46];
    return [13, 25, 37, 49];
  };

  return (
    <svg
      viewBox="0 0 72 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-[72px] h-[28px] shrink-0"
      aria-hidden="true"
    >
      <path
        d="M2 3 H60 L70 14 L60 25 H2 Z"
        fill="var(--surface-elevated)"
        stroke="var(--hairline-strong)"
        strokeWidth="1.2"
      />

      {insignia.stripe === 'thin' && (
        <line x1="6" y1="14" x2="58" y2="14" stroke="var(--stamp)" strokeWidth="1.2" />
      )}

      {insignia.stripe === 'double' && (
        <>
          <line x1="6" y1="9.5" x2="58" y2="9.5" stroke="var(--stamp)" strokeWidth="1.2" />
          <line x1="6" y1="18.5" x2="58" y2="18.5" stroke="var(--stamp)" strokeWidth="1.2" />
        </>
      )}

      {insignia.stripe === 'wreath' && (
        <rect
          x="6"
          y="6.5"
          width="50"
          height="15"
          stroke="var(--stamp)"
          strokeWidth="1.2"
          strokeDasharray="3 2"
        />
      )}

      {insignia.stripe === 'armyGeneral' && (
        <>
          <rect
            x="5.5"
            y="5.5"
            width="51"
            height="17"
            stroke="var(--stamp)"
            strokeWidth="1.5"
          />
          <rect
            x="7.5"
            y="7.5"
            width="47"
            height="13"
            stroke="var(--stamp)"
            strokeWidth="0.8"
            strokeDasharray="2 2"
          />
        </>
      )}

      {insignia.stripe === 'cadet' && (
        <>
          <line x1="6" y1="5.5" x2="57" y2="5.5" stroke="var(--stamp)" strokeWidth="1.4" />
          <line x1="6" y1="22.5" x2="57" y2="22.5" stroke="var(--stamp)" strokeWidth="1.4" />
          <text
            x="31"
            y="18"
            textAnchor="middle"
            fill="currentColor"
            fontSize="11"
            fontWeight="700"
            fontFamily="monospace"
          >
            К
          </text>
        </>
      )}

      {Array.from({ length: insignia.bars }).map((_, i) => (
        <rect
          key={`bar-${i}`}
          x={11 + i * 7}
          y="6"
          width="3.2"
          height="16"
          fill="currentColor"
        />
      ))}

      {starPositions(insignia.stars)
        .slice(0, insignia.stars)
        .map((cx, i) => {
          const cy = 14;
          const r =
            insignia.stripe === 'wreath' ||
            insignia.stripe === 'double' ||
            insignia.stripe === 'armyGeneral'
              ? 4.4
              : 3.8;
          const ri = r * 0.42;
          const points = Array.from({ length: 10 })
            .map((_, idx) => {
              const angle = (Math.PI / 5) * idx - Math.PI / 2;
              const rad = idx % 2 === 0 ? r : ri;
              return `${(cx + Math.cos(angle) * rad).toFixed(1)},${(cy + Math.sin(angle) * rad).toFixed(1)}`;
            })
            .join(' ');
          return <polygon key={`star-${i}`} points={points} fill="currentColor" />;
        })}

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
  vignette?: boolean;
}

export function ArchivalImage({
  src,
  alt,
  caption,
  aspectClass = 'aspect-[4/3]',
  className = '',
  vignette = false,
}: ArchivalImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className={`flex flex-col ${className}`}>
      <div
        className={`relative overflow-hidden border border-[var(--hairline)] bg-[var(--surface)] ${aspectClass}`}
      >
        {!hasError ? (
          <>
            <img
              src={src}
              alt={alt}
              referrerPolicy="no-referrer"
              onError={() => setHasError(true)}
              className="w-full h-full object-cover archival-photo"
            />
            {vignette && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 archival-vignette"
              />
            )}
          </>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[var(--surface)] text-[var(--ink-muted)]">
            <NsraEmblem className="w-12 h-12 mb-3 opacity-70" />
            <span className="text-xs font-mono uppercase tracking-wider">
              Архив НСРА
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
