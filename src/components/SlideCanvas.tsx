import { ChevronLeft, ChevronRight, Code2, MessageSquareText } from 'lucide-react';
import { SlideItem, SyncThesisProject, ThemePalette } from '../types/project';
import { resolveActiveTheme } from '../core/themes/topicThemes';

interface SlideCanvasProps {
  project: SyncThesisProject;
  activeSlideIndex: number;
  onSelectSlide: (idx: number) => void;
  onUpdateSpeakerNotes: (slideId: string, notes: string) => void;
}

function getPaletteForSlide(slide: SlideItem, project: SyncThesisProject): ThemePalette {
  const theme = resolveActiveTheme(project.theme);
  if (project.theme.rhythm === 'dark') return theme.dark;
  if (project.theme.rhythm === 'light') return theme.light;
  return slide.themeSurface === 'dark' ? theme.dark : theme.light;
}

export function SlideCanvas({
  project,
  activeSlideIndex,
  onSelectSlide,
  onUpdateSpeakerNotes,
}: SlideCanvasProps) {
  const slides = project.slides;
  const safeIndex = Math.min(Math.max(0, activeSlideIndex), Math.max(0, slides.length - 1));
  const activeSlide = slides[safeIndex];
  const theme = resolveActiveTheme(project.theme);

  if (!activeSlide) {
    return (
      <div className="p-6 text-sm text-zinc-400">
        Belum ada slide. Klik Sync Slide untuk membuat deck dari struktur laporan.
      </div>
    );
  }

  const palette = getPaletteForSlide(activeSlide, project);
  const outerRadius = `${theme.radiusOuter}px`;
  const innerRadius = `${theme.radiusInner}px`;

  return (
    <div className="flex flex-col h-full bg-zinc-950/60 p-4 gap-3 overflow-y-auto">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
            Slide Preview (16:9 Morph)
          </span>
          <span className="text-[11px] px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-300">
            {theme.name}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={safeIndex === 0}
            onClick={() => onSelectSlide(safeIndex - 1)}
            className="p-1 rounded-md bg-zinc-900 border border-zinc-800 text-zinc-300 disabled:opacity-40 hover:bg-zinc-800"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-xs text-zinc-300 font-medium px-2">
            {safeIndex + 1} / {slides.length}
          </span>
          <button
            type="button"
            disabled={safeIndex === slides.length - 1}
            onClick={() => onSelectSlide(safeIndex + 1)}
            className="p-1 rounded-md bg-zinc-900 border border-zinc-800 text-zinc-300 disabled:opacity-40 hover:bg-zinc-800"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div
        className="w-full aspect-video shadow-2xl border overflow-hidden relative flex flex-col justify-between transition-colors duration-300"
        style={{
          backgroundColor: palette.bg,
          borderColor: palette.border,
          color: palette.textPrimary,
          borderRadius: outerRadius,
        }}
      >
        {activeSlide.layout === 'cover' ? (
          <div className="p-6 sm:p-8 flex-1 grid grid-cols-12 gap-5 items-center">
            <div className="col-span-8 flex flex-col gap-3">
              <div className="text-[11px] tracking-wide" style={{ color: palette.textSecondary }}>
                {project.metadata.course} | {project.metadata.institution}
              </div>
              <div
                className="w-12 h-1 rounded-full"
                style={{ backgroundColor: palette.accent }}
              />
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold leading-tight">
                {activeSlide.actionTitle}
              </h2>
              {activeSlide.subtitle && (
                <p className="text-xs sm:text-sm leading-relaxed" style={{ color: palette.textSecondary }}>
                  {activeSlide.subtitle}
                </p>
              )}
              <div className="pt-2 grid grid-cols-2 gap-x-4 gap-y-1 text-[11px]">
                {project.metadata.authors.slice(0, 6).map((author) => (
                  <div key={author.studentId} className="truncate">
                    <span className="font-semibold">{author.name}</span>{' '}
                    <span style={{ color: palette.textSecondary }}>{author.studentId}</span>
                  </div>
                ))}
              </div>
            </div>
            <div
              className="col-span-4 h-full flex flex-col items-center justify-center p-4 border text-center"
              style={{
                backgroundColor: palette.accentSoft,
                borderColor: palette.border,
                borderRadius: innerRadius,
              }}
            >
              <span
                className="text-2xl sm:text-3xl font-extrabold tracking-tight"
                style={{ color: palette.accent }}
              >
                {project.metadata.brandLabel || 'syncthesis.'}
              </span>
              <span className="text-[11px] mt-2" style={{ color: palette.textSecondary }}>
                {project.metadata.date}
              </span>
            </div>
          </div>
        ) : (
          <div className="p-5 sm:p-6 flex-1 flex flex-col gap-3.5 overflow-hidden">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold tracking-tight" style={{ color: palette.accent }}>
                {project.metadata.brandLabel || 'syncthesis.'}
              </span>
              <span className="text-[11px] font-semibold" style={{ color: palette.textSecondary }}>
                {activeSlide.index} / {slides.length}
              </span>
            </div>

            <div>
              <h2 className="text-base sm:text-xl font-bold leading-snug">
                {activeSlide.actionTitle}
              </h2>
              <div
                className="h-0.5 w-full mt-2 rounded-full"
                style={{ backgroundColor: palette.accent }}
              />
            </div>

            {activeSlide.codeSnippet ? (
              <div className="grid grid-cols-12 gap-3 flex-1 min-h-0">
                <div
                  className="col-span-8 bg-[#0D1117] text-zinc-100 p-3 border overflow-auto font-mono text-[10px] sm:text-[11px] leading-relaxed"
                  style={{ borderColor: palette.border, borderRadius: innerRadius }}
                >
                  <div className="flex items-center gap-1.5 mb-2 font-semibold" style={{ color: palette.accent }}>
                    <Code2 className="w-3.5 h-3.5" />
                    {activeSlide.codeSnippet.filename} ({activeSlide.codeSnippet.language})
                  </div>
                  <pre className="whitespace-pre-wrap">{activeSlide.codeSnippet.code}</pre>
                </div>
                <div
                  className="col-span-4 p-3 border text-[11px] flex flex-col gap-2 overflow-auto"
                  style={{
                    backgroundColor: palette.surface,
                    borderColor: palette.border,
                    borderRadius: innerRadius,
                  }}
                >
                  <div>
                    <div className="text-[10px] uppercase font-bold" style={{ color: palette.accent }}>
                      Kompleksitas
                    </div>
                    <div className="mt-0.5">Time: {activeSlide.codeSnippet.timeComplexity || '-'}</div>
                    <div>Space: {activeSlide.codeSnippet.spaceComplexity || '-'}</div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase font-bold" style={{ color: palette.accent }}>
                      Sample Input
                    </div>
                    <div className="font-mono text-[10px] mt-0.5" style={{ color: palette.textSecondary }}>
                      {activeSlide.codeSnippet.sampleInput || '-'}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase font-bold" style={{ color: palette.accent }}>
                      Sample Output
                    </div>
                    <div className="font-mono text-[10px] mt-0.5" style={{ color: palette.textSecondary }}>
                      {activeSlide.codeSnippet.sampleOutput || '-'}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex flex-col gap-3 flex-1 min-h-0 overflow-hidden">
                {activeSlide.metrics && activeSlide.metrics.length > 0 && (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {activeSlide.metrics.slice(0, 4).map((m, idx) => (
                      <div
                        key={idx}
                        className="p-2.5 border"
                        style={{
                          backgroundColor: palette.surface,
                          borderColor: palette.border,
                          borderRadius: innerRadius,
                        }}
                      >
                        <div className="text-[9px] uppercase font-bold tracking-wider" style={{ color: palette.textSecondary }}>
                          {m.label}
                        </div>
                        <div className="text-base sm:text-lg font-extrabold mt-0.5" style={{ color: palette.accent }}>
                          {m.value}
                        </div>
                        <div className="text-[10px] leading-tight mt-0.5 line-clamp-2" style={{ color: palette.textSecondary }}>
                          {m.detail}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {activeSlide.cards && activeSlide.cards.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 flex-1 min-h-0">
                    {activeSlide.cards.slice(0, 4).map((card, idx) => (
                      <div
                        key={idx}
                        className="p-3 border flex flex-col gap-1 overflow-hidden"
                        style={{
                          backgroundColor: palette.surface,
                          borderColor: palette.border,
                          borderRadius: innerRadius,
                        }}
                      >
                        <div className="text-xs font-bold" style={{ color: palette.accent }}>
                          {card.title}
                        </div>
                        <p className="text-[11px] leading-relaxed line-clamp-4">
                          {card.body}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        <div className="h-1.5 w-full" style={{ backgroundColor: palette.accent }} />
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {slides.map((slide, idx) => {
          const isSelected = idx === safeIndex;
          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => onSelectSlide(idx)}
              className={`shrink-0 w-36 text-left p-2 rounded-lg border text-[11px] transition ${
                isSelected
                  ? 'bg-amber-500/15 border-amber-500 text-zinc-100'
                  : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-zinc-700'
              }`}
            >
              <div className="font-semibold text-[10px] text-amber-400 mb-0.5">
                Slide {slide.index} ({slide.themeSurface})
              </div>
              <div className="truncate">{slide.actionTitle}</div>
            </button>
          );
        })}
      </div>

      <div className="bg-zinc-900/90 border border-zinc-800 rounded-lg p-3">
        <label className="flex items-center gap-1.5 text-xs font-medium text-zinc-300 mb-1.5">
          <MessageSquareText className="w-3.5 h-3.5 text-amber-400" />
          Catatan Pembicara (ikut diekspor ke PPTX & Naskah .md)
        </label>
        <textarea
          rows={2}
          value={activeSlide.speakerNotes}
          onChange={(e) => onUpdateSpeakerNotes(activeSlide.id, e.target.value)}
          className="w-full bg-zinc-950 border border-zinc-800 rounded-md px-2.5 py-1.5 text-xs text-zinc-200 focus:outline-none focus:border-amber-500"
        />
      </div>
    </div>
  );
}
