import { useRef, useState } from 'react';
import {
  Compass,
  Eye,
  EyeOff,
  MapPin,
  Maximize2,
  Minimize2,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  FW2_LEGEND,
  FW2_MAP_MARKERS,
  FW3_LEGEND,
  WAR_MAPS,
  type WarMapMarker,
} from '../data/factionData';
import type { Language, Translations } from '../data/i18n';

type WarMapTab = 'fw2' | 'fw3';

interface WarMapSectionProps {
  language: Language;
  t: Translations['warMap'];
}

const MIN_ZOOM = 1;
const MAX_ZOOM = 4;

export function WarMapSection({ language, t }: WarMapSectionProps) {
  const [activeTab, setActiveTab] = useState<WarMapTab>('fw2');
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [showMarkers, setShowMarkers] = useState(true);
  const [selectedMarker, setSelectedMarker] = useState<WarMapMarker | null>(FW2_MAP_MARKERS[0]);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [cursorCoords, setCursorCoords] = useState<{ x: number; y: number } | null>(null);

  const dragStartRef = useRef({ x: 0, y: 0, panX: 0, panY: 0 });
  const viewportRef = useRef<HTMLDivElement>(null);

  const clampPan = (nextX: number, nextY: number, currentZoom: number) => {
    if (currentZoom <= 1) return { x: 0, y: 0 };
    const maxOffset = ((currentZoom - 1) / currentZoom) * 50;
    return {
      x: Math.max(-maxOffset, Math.min(maxOffset, nextX)),
      y: Math.max(-maxOffset, Math.min(maxOffset, nextY)),
    };
  };

  const applyZoom = (targetZoom: number) => {
    const clamped = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, Number(targetZoom.toFixed(2))));
    setZoom(clamped);
    setPan((prev) => clampPan(prev.x, prev.y, clamped));
  };

  const focusOnPoint = (xPercent: number, yPercent: number, targetZoom: number) => {
    const clampedZoom = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, targetZoom));
    const desiredPanX = 50 - xPercent;
    const desiredPanY = 50 - yPercent;
    setZoom(clampedZoom);
    setPan(clampPan(desiredPanX, desiredPanY, clampedZoom));
  };

  const resetView = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const handleSwitchTab = (tab: WarMapTab) => {
    setActiveTab(tab);
    resetView();
    if (tab === 'fw3') {
      setSelectedMarker(null);
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    setIsDragging(true);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      panX: pan.x,
      panY: pan.y,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = viewportRef.current?.getBoundingClientRect();
    if (rect && rect.width > 0 && rect.height > 0) {
      const relX = ((e.clientX - rect.left) / rect.width) * 100;
      const relY = ((e.clientY - rect.top) / rect.height) * 100;
      setCursorCoords({
        x: Math.max(0, Math.min(100, Math.round(relX))),
        y: Math.max(0, Math.min(100, Math.round(relY))),
      });
    }

    if (!isDragging || !rect || zoom <= 1) return;
    const dxPercent = ((e.clientX - dragStartRef.current.x) / rect.width) * (100 / zoom);
    const dyPercent = ((e.clientY - dragStartRef.current.y) / rect.height) * (100 / zoom);
    setPan(
      clampPan(dragStartRef.current.panX + dxPercent, dragStartRef.current.panY + dyPercent, zoom)
    );
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDragging) {
      setIsDragging(false);
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore release errors
      }
    }
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (!e.ctrlKey && !isFullscreen) return;
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.35 : -0.35;
    applyZoom(zoom + delta);
  };

  const currentMap = activeTab === 'fw2' ? WAR_MAPS.fw2 : WAR_MAPS.fw3;
  const currentLegend = activeTab === 'fw2' ? FW2_LEGEND : FW3_LEGEND;

  const getLegendLabel = (item: (typeof FW2_LEGEND)[number]) => {
    if (language === 'en') return item.labelEn;
    if (language === 'ua') return item.labelUa;
    return item.labelRu;
  };

  return (
    <section
      id="war-map"
      className={
        isFullscreen
          ? 'fixed inset-0 z-50 bg-[var(--canvas)] overflow-y-auto py-6 px-4 sm:px-8'
          : 'py-16 lg:py-24'
      }
    >
      <div className={isFullscreen ? 'max-w-[1440px] mx-auto' : 'max-w-[1200px] mx-auto px-6 lg:px-10'}>
        {/* Section header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 mb-8 border-b border-[var(--hairline)]">
          <div>
            <div className="text-xs font-mono text-[var(--ink-muted)] mb-2">{t.kicker}</div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--ink)] tracking-tight">
              {t.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setIsFullscreen((fs) => !fs)}
            className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 text-xs font-mono border border-[var(--hairline-strong)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--stamp)] hover:text-[var(--stamp)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isFullscreen ? (
              <>
                <Minimize2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{t.exitFullscreen}</span>
              </>
            ) : (
              <>
                <Maximize2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{t.fullscreen}</span>
              </>
            )}
          </button>
        </div>

        {/* Map Switcher Tabs: FW-2 vs Blank FW-3 */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-5">
          <div className="flex flex-wrap items-center gap-2.5" role="tablist" aria-label={t.title}>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'fw2'}
              onClick={() => handleSwitchTab('fw2')}
              className={`min-h-[42px] px-4 py-2 text-xs sm:text-sm font-mono border transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === 'fw2'
                  ? 'bg-[var(--stamp)] text-[#F7F4EC] border-[var(--stamp)]'
                  : 'bg-[var(--surface)] text-[var(--ink)] border-[var(--hairline-strong)] hover:border-[var(--stamp)]'
              }`}
            >
              {t.fw2Tab}
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'fw3'}
              onClick={() => handleSwitchTab('fw3')}
              className={`min-h-[42px] px-4 py-2 text-xs sm:text-sm font-mono border transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === 'fw3'
                  ? 'bg-[var(--stamp)] text-[#F7F4EC] border-[var(--stamp)]'
                  : 'bg-[var(--surface)] text-[var(--ink)] border-[var(--hairline-strong)] hover:border-[var(--stamp)]'
              }`}
            >
              {t.fw3Tab}
            </button>
          </div>

          {/* Quick Region Focus + Zoom Controls */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => resetView()}
              className="min-h-[36px] px-3 py-1.5 text-xs font-mono border border-[var(--hairline-strong)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--stamp)] cursor-pointer whitespace-nowrap"
            >
              {t.focusAll}
            </button>
            <button
              type="button"
              onClick={() => focusOnPoint(49.5, 80.5, 2.8)}
              className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 text-xs font-mono border border-[var(--hairline-strong)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--stamp)] cursor-pointer whitespace-nowrap"
            >
              <Compass className="w-3.5 h-3.5 text-[var(--stamp)] shrink-0" aria-hidden="true" />
              <span>{t.focusBalkans}</span>
            </button>
            <button
              type="button"
              onClick={() => focusOnPoint(36.5, 55, 2.3)}
              className="min-h-[36px] px-3 py-1.5 text-xs font-mono border border-[var(--hairline-strong)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--stamp)] cursor-pointer whitespace-nowrap"
            >
              {t.focusCentral}
            </button>

            {activeTab === 'fw2' && (
              <button
                type="button"
                onClick={() => setShowMarkers((m) => !m)}
                className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 text-xs font-mono border border-[var(--hairline-strong)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--stamp)] cursor-pointer whitespace-nowrap"
              >
                {showMarkers ? (
                  <>
                    <EyeOff className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{t.hideMarkers}</span>
                  </>
                ) : (
                  <>
                    <Eye className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{t.showMarkers}</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        {/* Interactive Map Container */}
        <div className="win-panel border border-[var(--hairline-strong)] bg-[var(--surface)] p-3 sm:p-4">
          {/* Map subtitle & Zoom Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 mb-3 border-b border-[var(--hairline)] text-xs font-mono">
            <span className="text-[var(--ink-muted)]">
              {activeTab === 'fw2' ? t.fw2Subtitle : t.fw3Subtitle}
            </span>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => applyZoom(zoom - 0.5)}
                disabled={zoom <= MIN_ZOOM}
                aria-label={t.zoomOut}
                title={t.zoomOut}
                className="inline-flex items-center justify-center w-8 h-8 border border-[var(--hairline-strong)] bg-[var(--canvas)] text-[var(--ink)] hover:border-[var(--stamp)] disabled:opacity-40 cursor-pointer"
              >
                <ZoomOut className="w-3.5 h-3.5" aria-hidden="true" />
              </button>

              <span className="min-w-[50px] text-center text-[11px] font-mono text-[var(--ink)] tabular-nums">
                {Math.round(zoom * 100)}%
              </span>

              <button
                type="button"
                onClick={() => applyZoom(zoom + 0.5)}
                disabled={zoom >= MAX_ZOOM}
                aria-label={t.zoomIn}
                title={t.zoomIn}
                className="inline-flex items-center justify-center w-8 h-8 border border-[var(--hairline-strong)] bg-[var(--canvas)] text-[var(--ink)] hover:border-[var(--stamp)] disabled:opacity-40 cursor-pointer"
              >
                <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={resetView}
                aria-label={t.resetView}
                title={t.resetView}
                className="inline-flex items-center justify-center w-8 h-8 border border-[var(--hairline-strong)] bg-[var(--canvas)] text-[var(--ink)] hover:border-[var(--stamp)] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Interactive Pan & Zoom Viewport */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            <div className="lg:col-span-8">
              <div
                ref={viewportRef}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerLeave={() => {
                  setIsDragging(false);
                  setCursorCoords(null);
                }}
                onWheel={handleWheel}
                className={`relative w-full aspect-[1016/839] overflow-hidden border border-[var(--hairline-strong)] bg-[#3d454c] select-none touch-none ${
                  zoom > 1 ? (isDragging ? 'cursor-grabbing' : 'cursor-grab') : 'cursor-crosshair'
                }`}
              >
                {/* Transformable Map Layer */}
                <div
                  className="relative w-full h-full origin-center transition-transform duration-150 ease-out"
                  style={{
                    transform: `scale(${zoom}) translate(${pan.x}%, ${pan.y}%)`,
                  }}
                >
                  <img
                    src={currentMap.image}
                    alt={currentMap.alt}
                    draggable={false}
                    className="w-full h-full object-contain pointer-events-none select-none"
                  />

                  {/* Interactive Tactical Sector Pins for FW-2 */}
                  {activeTab === 'fw2' &&
                    showMarkers &&
                    FW2_MAP_MARKERS.map((marker) => {
                      const isSelected = selectedMarker?.id === marker.id;
                      const pinColor =
                        marker.tone === 'pact'
                          ? 'bg-[#B81D1D] border-[#F3D37A] text-[#F7F4EC]'
                          : marker.tone === 'naval'
                            ? 'bg-[#1D4ED8] border-[#E0F2FE] text-white'
                            : 'bg-[#D97706] border-[#FEF3C7] text-white';

                      return (
                        <button
                          key={marker.id}
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedMarker(marker);
                            focusOnPoint(marker.x, marker.y, Math.max(zoom, 2.2));
                          }}
                          style={{
                            left: `${marker.x}%`,
                            top: `${marker.y}%`,
                            transform: `translate(-50%, -50%) scale(${1 / Math.sqrt(zoom)})`,
                          }}
                          aria-label={marker.label}
                          title={marker.label}
                          className={`no-win-bevel absolute z-10 flex items-center justify-center w-6 h-6 sm:w-7 sm:h-7 rounded-full border-2 shadow-md transition-transform duration-150 cursor-pointer ${pinColor} ${
                            isSelected ? 'ring-3 ring-white scale-115 z-20' : 'hover:scale-115'
                          }`}
                        >
                          <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      );
                    })}
                </div>

                {/* Live Sector Coordinate Readout */}
                {cursorCoords && (
                  <div className="pointer-events-none absolute bottom-2.5 left-2.5 px-2.5 py-1 bg-black/75 text-[#E7E2D5] text-[11px] font-mono tabular-nums">
                    {t.coordsLabel}: {String(cursorCoords.x).padStart(2, '0')}E ·{' '}
                    {String(100 - cursorCoords.y).padStart(2, '0')}N
                  </div>
                )}
              </div>

              <div className="mt-2.5 text-[11px] font-mono text-[var(--ink-muted)]">
                {t.dragHint}
              </div>
            </div>

            {/* Right Column: Sector Intel Card (FW-2) or FW-3 Notice + Legend */}
            <div className="lg:col-span-4 space-y-5">
              {activeTab === 'fw2' ? (
                <div className="border border-[var(--hairline-strong)] bg-[var(--canvas)] p-5">
                  {selectedMarker ? (
                    <div>
                      <div className="flex items-start justify-between gap-2 pb-3 mb-3 border-b border-[var(--hairline)]">
                        <div>
                          <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--stamp)] mb-1">
                            {t.sectorLabel}
                          </div>
                          <h3 className="font-display text-xl font-semibold text-[var(--ink)] leading-snug">
                            {selectedMarker.label}
                          </h3>
                        </div>
                        <button
                          type="button"
                          onClick={() => setSelectedMarker(null)}
                          aria-label={t.closeDossier}
                          className="inline-flex items-center justify-center w-7 h-7 border border-[var(--hairline)] bg-[var(--surface)] text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer shrink-0"
                        >
                          <X className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      <dl className="space-y-3 text-xs font-mono mb-4">
                        <div>
                          <dt className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)] mb-0.5">
                            {t.statusLabel}
                          </dt>
                          <dd className="text-[var(--stamp)] font-semibold">
                            {selectedMarker.status}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-[11px] uppercase tracking-wider text-[var(--ink-muted)] mb-0.5">
                            {t.forcesLabel}
                          </dt>
                          <dd className="text-[var(--ink)]">{selectedMarker.forces}</dd>
                        </div>
                      </dl>

                      <p className="font-serif text-[14.5px] leading-[1.7] text-[var(--ink-muted)]">
                        {selectedMarker.description}
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <div className="text-xs font-mono uppercase tracking-wider text-[var(--ink-muted)]">
                        {t.sectorLabel}
                      </div>
                      <div className="divide-y divide-[var(--hairline)]">
                        {FW2_MAP_MARKERS.map((m) => (
                          <button
                            key={m.id}
                            type="button"
                            onClick={() => {
                              setSelectedMarker(m);
                              focusOnPoint(m.x, m.y, 2.3);
                            }}
                            className="w-full text-left py-2 text-xs font-mono text-[var(--ink)] hover:text-[var(--stamp)] transition-colors flex items-center gap-2 cursor-pointer"
                          >
                            <MapPin className="w-3.5 h-3.5 text-[var(--stamp)] shrink-0" aria-hidden="true" />
                            <span className="truncate">{m.label}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Quick list of pins below active pin */}
                  {selectedMarker && (
                    <div className="mt-4 pt-4 border-t border-[var(--hairline)]">
                      <div className="flex flex-wrap gap-1.5">
                        {FW2_MAP_MARKERS.map((m) => (
                          <button
                            key={m.id}
                            type="button"
                            onClick={() => {
                              setSelectedMarker(m);
                              focusOnPoint(m.x, m.y, 2.3);
                            }}
                            className={`px-2 py-1 text-[11px] font-mono border transition-colors cursor-pointer ${
                              selectedMarker.id === m.id
                                ? 'bg-[var(--ink)] text-[var(--canvas)] border-[var(--ink)]'
                                : 'bg-[var(--surface)] text-[var(--ink-muted)] border-[var(--hairline)] hover:text-[var(--ink)]'
                            }`}
                          >
                            {m.label.split('(')[0].trim()}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="border border-dashed border-[var(--hairline-strong)] bg-[var(--canvas)] p-5">
                  <div className="text-xs font-mono uppercase tracking-wider text-[var(--stamp)] mb-2">
                    {t.fw3NoticeTitle}
                  </div>
                  <p className="font-serif text-[14.5px] leading-[1.72] text-[var(--ink-muted)]">
                    {t.fw3NoticeText}
                  </p>
                </div>
              )}

              {/* Map Color Legend */}
              <div className="border border-[var(--hairline)] bg-[var(--canvas)] p-5">
                <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--ink-muted)] mb-3">
                  {t.legendTitle}
                </div>
                <ul className="space-y-2.5 text-xs font-mono text-[var(--ink)]">
                  {currentLegend.map((item) => (
                    <li key={item.color} className="flex items-center gap-2.5">
                      <span
                        className="w-3.5 h-3.5 border border-black/30 shrink-0"
                        style={{ backgroundColor: item.color }}
                        aria-hidden="true"
                      />
                      <span>{getLegendLabel(item)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
