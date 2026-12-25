import { useEffect, useRef, useState } from 'react';
import { resolveActiveTheme } from '../core/themes/topicThemes';
import {
  IconChevronLeft,
  IconChevronRight,
  IconClose,
  IconCode,
  IconExpand,
  IconSync,
} from '../icons/SyncThesisIcons';
import { SlideItem, SyncThesisProject, ThemePalette } from '../types/project';

interface SlideCanvasProps {
  project: SyncThesisProject;
  activeSlideIndex: number;
  onSelectSlide: (idx: number) => void;
  onUpdateSpeakerNotes: (slideId: string, notes: string) => void;
  onSyncSlides: () => void;
  onResetSlide: (slideId: string) => void;
}

const STAGE_WIDTH = 960;
const STAGE_HEIGHT = 540;

function getPaletteForSlide(slide: SlideItem, project: SyncThesisProject): ThemePalette {
  const theme = resolveActiveTheme(project.theme);
  if (project.theme.rhythm === 'dark') return theme.dark;
  if (project.theme.rhythm === 'light') return theme.light;
  return slide.themeSurface === 'dark' ? theme.dark : theme.light;
}

function SlideStageContent({
  project,
  activeSlide,
  palette,
  totalSlides,
  radiusInner,
  useTransitionNames,
}: {
  project: SyncThesisProject;
  activeSlide: SlideItem;
  palette: ThemePalette;
  totalSlides: number;
  radiusInner: number;
  useTransitionNames: boolean;
}) {
  const brandCls = useTransitionNames ? 'slide-brand' : '';
  const railCls = useTransitionNames ? 'slide-rail' : '';
  const titleCls = useTransitionNames ? 'slide-title' : '';
  const counterCls = useTransitionNames ? 'slide-counter' : '';

  if (activeSlide.layout === 'cover') {
    return (
      <div className="flex-1 px-12 py-10 grid grid-cols-12 gap-8 items-center">
        <div className="col-span-8 flex flex-col gap-4 min-w-0">
          <div
            className={`${brandCls} text-[14px] font-medium truncate`}
            style={{ color: palette.textSecondary }}
          >
            {project.metadata.course} / {project.metadata.institution}
          </div>
          <div
            className={`${railCls} w-14 h-1 rounded-full`}
            style={{ backgroundColor: palette.accent }}
          />
          <h2
            className={`${titleCls} text-[34px] font-bold leading-[1.18] tracking-tight break-words line-clamp-3`}
          >
            {activeSlide.actionTitle}
          </h2>
          {activeSlide.subtitle && (
            <p
              className="text-[16px] leading-[1.55] break-words line-clamp-3"
              style={{ color: palette.textSecondary }}
            >
              {activeSlide.subtitle}
            </p>
          )}
          <div className="pt-3 grid grid-cols-2 gap-x-6 gap-y-1.5 text-[13px]">
            {project.metadata.authors.slice(0, 6).map((author) => (
              <div key={author.studentId} className="truncate">
                <span className="font-semibold">{author.name}</span>{' '}
                <span style={{ color: palette.textSecondary }}>{author.studentId}</span>
              </div>
            ))}
          </div>
        </div>

        <div
          className="col-span-4 h-[400px] flex flex-col items-center justify-center p-6 border text-center"
          style={{
            backgroundColor: palette.accentSoft,
            borderColor: palette.border,
            borderRadius: `${radiusInner}px`,
          }}
        >
          <span
            className="text-[32px] font-bold tracking-tight break-all"
            style={{ color: palette.accent }}
          >
            {project.metadata.brandLabel || 'syncthesis'}
          </span>
          <span className="text-[13px] mt-2" style={{ color: palette.textSecondary }}>
            {project.metadata.date}
          </span>
          <span
            className={`${counterCls} text-[12px] mt-6`}
            style={{ color: palette.textSecondary }}
          >
            1 / {totalSlides}
          </span>
        </div>
      </div>
    );
  }

  const hasMetrics = Boolean(activeSlide.metrics && activeSlide.metrics.length > 0);
  const singleCard = (activeSlide.cards?.length ?? 0) === 1;

  return (
    <div className="flex-1 px-11 py-8 flex flex-col gap-5 min-h-0">
      <div className="flex items-center justify-between gap-4">
        <span
          className={`${brandCls} text-[15px] font-bold tracking-tight truncate`}
          style={{ color: palette.accent }}
        >
          {project.metadata.brandLabel || 'syncthesis'}
        </span>
        <span
          className={`${counterCls} text-[13px] font-medium shrink-0`}
          style={{ color: palette.textSecondary }}
        >
          {activeSlide.index} / {totalSlides}
        </span>
      </div>

      <div className="space-y-2.5">
        <h2 className={`${titleCls} text-[26px] font-bold leading-[1.24] break-words line-clamp-2`}>
          {activeSlide.actionTitle}
        </h2>
        <div
          className={`${railCls} h-[3px] w-full rounded-full`}
          style={{ backgroundColor: palette.accent }}
        />
      </div>

      {activeSlide.codeSnippet ? (
        <div className="grid grid-cols-12 gap-5 flex-1 min-h-0">
          <div
            className="col-span-8 bg-[#12161F] text-[#E6EDF3] p-4 border font-mono text-[12px] leading-[1.55] overflow-hidden"
            style={{
              borderColor: palette.border,
              borderRadius: `${radiusInner}px`,
            }}
          >
            <div
              className="flex items-center gap-2 mb-2.5 font-semibold text-[12px]"
              style={{ color: palette.accent }}
            >
              <IconCode size={15} />
              <span>
                {activeSlide.codeSnippet.filename} ({activeSlide.codeSnippet.language})
              </span>
            </div>
            <pre className="whitespace-pre-wrap">{activeSlide.codeSnippet.code}</pre>
          </div>
          <div
            className="col-span-4 p-4 border text-[13px] flex flex-col gap-3.5 overflow-hidden"
            style={{
              backgroundColor: palette.surface,
              borderColor: palette.border,
              borderRadius: `${radiusInner}px`,
            }}
          >
            <div>
              <div className="text-[12px] font-semibold" style={{ color: palette.accent }}>
                Kompleksitas
              </div>
              <div className="mt-1">Waktu: {activeSlide.codeSnippet.timeComplexity || '-'}</div>
              <div>Ruang: {activeSlide.codeSnippet.spaceComplexity || '-'}</div>
            </div>
            <div>
              <div className="text-[12px] font-semibold" style={{ color: palette.accent }}>
                Contoh Input
              </div>
              <div
                className="font-mono text-[12px] mt-1 break-words"
                style={{ color: palette.textSecondary }}
              >
                {activeSlide.codeSnippet.sampleInput || '-'}
              </div>
            </div>
            <div>
              <div className="text-[12px] font-semibold" style={{ color: palette.accent }}>
                Contoh Output
              </div>
              <div
                className="font-mono text-[12px] mt-1 break-words"
                style={{ color: palette.textSecondary }}
              >
                {activeSlide.codeSnippet.sampleOutput || '-'}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-5 flex-1 min-h-0 justify-center">
          {hasMetrics && (
            <div className="grid grid-cols-4 gap-3.5">
              {activeSlide.metrics!.slice(0, 4).map((m, idx) => (
                <div
                  key={idx}
                  className="p-4 border min-w-0"
                  style={{
                    backgroundColor: palette.surface,
                    borderColor: palette.border,
                    borderRadius: `${radiusInner}px`,
                  }}
                >
                  <div
                    className="text-[12px] font-medium truncate"
                    style={{ color: palette.textSecondary }}
                  >
                    {m.label}
                  </div>
                  <div
                    className="text-[24px] font-bold mt-1 truncate"
                    style={{ color: palette.accent }}
                  >
                    {m.value}
                  </div>
                  <div
                    className="text-[12px] leading-snug mt-1.5 line-clamp-2"
                    style={{ color: palette.textSecondary }}
                  >
                    {m.detail}
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeSlide.cards && activeSlide.cards.length > 0 && (
            <div
              className={`grid ${singleCard ? 'grid-cols-1' : 'grid-cols-2'} gap-4 ${
                hasMetrics || singleCard ? 'items-start' : 'flex-1 min-h-0 items-stretch'
              }`}
            >
              {activeSlide.cards.slice(0, 4).map((card, idx) => (
                <div
                  key={idx}
                  className="p-5 border flex flex-col gap-2 min-w-0 overflow-hidden"
                  style={{
                    backgroundColor: palette.surface,
                    borderColor: palette.border,
                    borderRadius: `${radiusInner}px`,
                  }}
                >
                  <div
                    className="text-[15px] font-semibold truncate"
                    style={{ color: palette.accent }}
                  >
                    {card.title}
                  </div>
                  <p className="text-[14px] leading-[1.55] break-words line-clamp-4">
                    {card.body}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export function SlideCanvas({
  project,
  activeSlideIndex,
  onSelectSlide,
  onUpdateSpeakerNotes,
  onSyncSlides,
  onResetSlide,
}: SlideCanvasProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const lightboxRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(0.75);
  const [lightboxState, setLightboxState] = useState({ scale: 0.8, rotated: false });
  const [fullscreenOpen, setFullscreenOpen] = useState(false);

  const slides = project.slides;
  const safeIndex = Math.min(Math.max(0, activeSlideIndex), Math.max(0, slides.length - 1));

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;

    const updateScale = () => {
      const availW = el.clientWidth;
      if (availW <= 0) return;
      setScale(Math.min(1, availW / STAGE_WIDTH));
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!fullscreenOpen) return;
    const el = lightboxRef.current;
    if (!el) return;

    const updateLightboxLayout = () => {
      const availW = el.clientWidth - 20;
      const availH = el.clientHeight - 20;
      if (availW <= 0 || availH <= 0) return;
      const shouldRotate = availH > availW && availW < 768;
      if (shouldRotate) {
        const nextScale = Math.min(availH / STAGE_WIDTH, availW / STAGE_HEIGHT, 1.35);
        setLightboxState({ scale: nextScale, rotated: true });
      } else {
        const nextScale = Math.min(availW / STAGE_WIDTH, availH / STAGE_HEIGHT, 1.35);
        setLightboxState({ scale: nextScale, rotated: false });
      }
    };

    updateLightboxLayout();
    const observer = new ResizeObserver(updateLightboxLayout);
    observer.observe(el);
    return () => observer.disconnect();
  }, [fullscreenOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && fullscreenOpen) {
        setFullscreenOpen(false);
        return;
      }
      const tag = (e.target as HTMLElement | null)?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
      if (e.key === 'ArrowRight' && safeIndex < slides.length - 1) {
        e.preventDefault();
        onSelectSlide(safeIndex + 1);
      } else if (e.key === 'ArrowLeft' && safeIndex > 0) {
        e.preventDefault();
        onSelectSlide(safeIndex - 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [safeIndex, slides.length, onSelectSlide, fullscreenOpen]);

  const activeSlide = slides[safeIndex];
  const theme = resolveActiveTheme(project.theme);

  if (!activeSlide) {
    return (
      <div className="flex-1 flex items-center justify-center p-6 bg-[#F4F4F5]">
        <div className="bg-white border border-[#E4E4E7] rounded-[10px] p-6 max-w-sm text-center space-y-3">
          <h2 className="text-[16px] font-semibold text-[#18181B]">Belum ada slide</h2>
          <p className="text-[13px] text-[#5F5F68]">
            Susun slide otomatis dari daftar bab laporan yang sudah Anda tulis.
          </p>
          <button
            type="button"
            onClick={onSyncSlides}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[6px] bg-[#2447D8] hover:bg-[#1D3AB8] text-white text-[13px] font-medium"
          >
            <IconSync size={15} />
            Sinkronkan slide sekarang
          </button>
        </div>
      </div>
    );
  }

  const palette = getPaletteForSlide(activeSlide, project);
  const scaledHeight = Math.round(STAGE_HEIGHT * scale);
  const scaledWidth = Math.round(STAGE_WIDTH * scale);

  const lightboxBoxW = Math.round(
    (lightboxState.rotated ? STAGE_HEIGHT : STAGE_WIDTH) * lightboxState.scale
  );
  const lightboxBoxH = Math.round(
    (lightboxState.rotated ? STAGE_WIDTH : STAGE_HEIGHT) * lightboxState.scale
  );

  return (
    <div className="flex-1 overflow-y-auto bg-[#F4F4F5] p-4 sm:p-6">
      <div className="max-w-[960px] mx-auto space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[13px] font-medium text-[#5F5F68]">
              Slide {safeIndex + 1} dari {slides.length}
            </span>
            <button
              type="button"
              onClick={onSyncSlides}
              title="Sinkronkan bab baru ke slide tanpa menimpa slide buatan tangan"
              className="min-h-[32px] px-2.5 rounded-[6px] bg-white hover:bg-[#FAFAFA] border border-[#E4E4E7] text-[#18181B] text-[12px] font-medium inline-flex items-center gap-1.5"
            >
              <IconSync size={14} className="text-[#5F5F68]" />
              <span>Sinkronkan</span>
            </button>
            {activeSlide.manuallyEdited && (
              <button
                type="button"
                onClick={() => onResetSlide(activeSlide.id)}
                title="Perbarui ulang slide ini agar kembali mengikuti isi bab laporan"
                className="min-h-[32px] px-2.5 rounded-[6px] bg-white hover:bg-[#FAFAFA] border border-[#E4E4E7] text-[#5F5F68] hover:text-[#18181B] text-[12px] font-medium"
              >
                Reset slide dari bab
              </button>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setFullscreenOpen(true)}
              aria-label="Perbesar slide ke layar penuh"
              title="Layar penuh"
              className="min-h-[36px] px-2.5 rounded-[6px] bg-white border border-[#E4E4E7] text-[#18181B] hover:bg-[#FAFAFA] text-[12px] font-medium inline-flex items-center gap-1.5"
            >
              <IconExpand size={15} className="text-[#5F5F68]" />
              <span className="hidden sm:inline">Layar penuh</span>
            </button>
            <button
              type="button"
              aria-label="Slide sebelumnya"
              disabled={safeIndex === 0}
              onClick={() => onSelectSlide(safeIndex - 1)}
              className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-[6px] bg-white border border-[#E4E4E7] text-[#18181B] disabled:opacity-40 hover:bg-[#FAFAFA]"
            >
              <IconChevronLeft size={16} />
            </button>
            <button
              type="button"
              aria-label="Slide berikutnya"
              disabled={safeIndex === slides.length - 1}
              onClick={() => onSelectSlide(safeIndex + 1)}
              className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-[6px] bg-white border border-[#E4E4E7] text-[#18181B] disabled:opacity-40 hover:bg-[#FAFAFA]"
            >
              <IconChevronRight size={16} />
            </button>
          </div>
        </div>

        <div ref={hostRef} className="w-full flex flex-col items-center">
          <div
            style={{ width: `${scaledWidth}px`, height: `${scaledHeight}px` }}
            className="relative shrink-0 cursor-zoom-in lg:cursor-default"
            onClick={() => {
              if (window.innerWidth < 1024) setFullscreenOpen(true);
            }}
          >
            <div
              style={{
                width: `${STAGE_WIDTH}px`,
                height: `${STAGE_HEIGHT}px`,
                transform: `scale(${scale})`,
                transformOrigin: 'top left',
                backgroundColor: palette.bg,
                borderColor: palette.border,
                color: palette.textPrimary,
                borderRadius: `${theme.radiusOuter}px`,
              }}
              className="border shadow-md flex flex-col justify-between overflow-hidden"
            >
              <SlideStageContent
                project={project}
                activeSlide={activeSlide}
                palette={palette}
                totalSlides={slides.length}
                radiusInner={theme.radiusInner}
                useTransitionNames={!fullscreenOpen}
              />
              <div className="h-1.5 w-full" style={{ backgroundColor: palette.accent }} />
            </div>
          </div>
          <p className="lg:hidden text-[12px] text-[#5F5F68] mt-2">
            Ketuk slide untuk layar penuh (otomatis diputar mendatar di ponsel).
          </p>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1">
          {slides.map((slide, idx) => {
            const isSelected = idx === safeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => onSelectSlide(idx)}
                className={`shrink-0 w-44 text-left px-3 py-2 rounded-[8px] border text-[13px] ${
                  isSelected
                    ? 'bg-white border-[#2447D8] text-[#18181B] shadow-sm'
                    : 'bg-white/70 border-[#E4E4E7] text-[#5F5F68] hover:bg-white'
                }`}
              >
                <div className="text-[12px] font-medium text-[#2447D8]">Slide {slide.index}</div>
                <div className="truncate font-medium text-[#18181B] mt-0.5">
                  {slide.actionTitle}
                </div>
              </button>
            );
          })}
        </div>

        <div className="bg-white border border-[#E4E4E7] rounded-[10px] p-4 space-y-2">
          <label
            htmlFor="speaker-notes-input"
            className="block text-[13px] font-medium text-[#18181B]"
          >
            Catatan pembicara
          </label>
          <textarea
            id="speaker-notes-input"
            rows={2}
            value={activeSlide.speakerNotes}
            onChange={(e) => onUpdateSpeakerNotes(activeSlide.id, e.target.value)}
            placeholder="Tulis poin yang ingin disampaikan saat mempresentasikan slide ini..."
            className="w-full rounded-[6px] border border-[#E4E4E7] bg-white px-3 py-2 text-[14px] text-[#18181B] focus:border-[#2447D8]"
          />
        </div>
      </div>

      {fullscreenOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Pratinjau slide layar penuh"
          className="fixed inset-0 z-50 bg-[#18181B] flex flex-col"
        >
          <div className="h-12 px-4 flex items-center justify-between text-white border-b border-white/10">
            <span className="text-[13px] font-medium">
              Slide {safeIndex + 1} dari {slides.length}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Slide sebelumnya"
                disabled={safeIndex === 0}
                onClick={() => onSelectSlide(safeIndex - 1)}
                className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-[6px] bg-white/10 hover:bg-white/20 disabled:opacity-35 text-white"
              >
                <IconChevronLeft size={16} />
              </button>
              <button
                type="button"
                aria-label="Slide berikutnya"
                disabled={safeIndex === slides.length - 1}
                onClick={() => onSelectSlide(safeIndex + 1)}
                className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-[6px] bg-white/10 hover:bg-white/20 disabled:opacity-35 text-white"
              >
                <IconChevronRight size={16} />
              </button>
              <button
                type="button"
                aria-label="Tutup layar penuh"
                onClick={() => setFullscreenOpen(false)}
                className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-[6px] bg-white/10 hover:bg-white/20 text-white"
              >
                <IconClose size={16} />
              </button>
            </div>
          </div>

          <div
            ref={lightboxRef}
            className="flex-1 flex items-center justify-center p-2.5 overflow-hidden"
          >
            <div
              style={{
                width: `${lightboxBoxW}px`,
                height: `${lightboxBoxH}px`,
              }}
              className="relative shrink-0"
            >
              <div
                style={{
                  width: `${STAGE_WIDTH}px`,
                  height: `${STAGE_HEIGHT}px`,
                  transform: lightboxState.rotated
                    ? `translate(-50%, -50%) rotate(90deg) scale(${lightboxState.scale})`
                    : `translate(-50%, -50%) scale(${lightboxState.scale})`,
                  transformOrigin: 'center center',
                  backgroundColor: palette.bg,
                  borderColor: palette.border,
                  color: palette.textPrimary,
                  borderRadius: `${theme.radiusOuter}px`,
                }}
                className="absolute top-1/2 left-1/2 border shadow-2xl flex flex-col justify-between overflow-hidden"
              >
                <SlideStageContent
                  project={project}
                  activeSlide={activeSlide}
                  palette={palette}
                  totalSlides={slides.length}
                  radiusInner={theme.radiusInner}
                  useTransitionNames={false}
                />
                <div className="h-1.5 w-full" style={{ backgroundColor: palette.accent }} />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
