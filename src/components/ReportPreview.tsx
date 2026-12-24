import { BookOpen, Code2 } from 'lucide-react';
import { REPORT_PRESETS } from '../core/templates/reportPresets';
import { resolveActiveTheme } from '../core/themes/topicThemes';
import { SyncThesisProject } from '../types/project';

interface ReportPreviewProps {
  project: SyncThesisProject;
}

export function ReportPreview({ project }: ReportPreviewProps) {
  const preset = REPORT_PRESETS[project.presetId];
  const theme = resolveActiveTheme(project.theme);
  const accent = theme.light.accent;

  return (
    <div className="flex flex-col h-full bg-zinc-900/40 p-4 gap-3 overflow-y-auto">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-amber-400" />
          <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
            Laporan Akademik ({preset.shortLabel})
          </span>
        </div>
        <span className="text-[11px] text-zinc-400">
          {preset.pageSize} | Margin {preset.marginsMm.top}-{preset.marginsMm.left}-
          {preset.marginsMm.bottom}-{preset.marginsMm.right} mm
        </span>
      </div>

      <article className="bg-white text-zinc-900 rounded-xl shadow-xl border border-zinc-200 p-6 sm:p-8 max-w-[760px] w-full mx-auto space-y-6">
        <header className="text-center pb-5 border-b-2" style={{ borderColor: accent }}>
          <div className="text-[11px] font-bold uppercase tracking-widest" style={{ color: accent }}>
            {project.metadata.course}
          </div>
          <h1 className="text-xl sm:text-2xl font-bold mt-2 leading-snug text-zinc-950">
            {project.metadata.title}
          </h1>
          <p className="text-xs sm:text-sm text-zinc-600 mt-2">{project.metadata.subtitle}</p>
          <div className="mt-3 text-xs text-zinc-700 flex flex-wrap justify-center gap-x-3 gap-y-1">
            {project.metadata.authors.map((a) => (
              <span key={a.studentId}>
                <strong>{a.name}</strong> ({a.studentId})
              </span>
            ))}
          </div>
          <div className="mt-1 text-xs font-medium text-zinc-500">
            {project.metadata.institution} | {project.metadata.date}
          </div>
        </header>

        <div className="space-y-5">
          {project.sections.map((section) => (
            <section key={section.id} className="space-y-2.5">
              <h2 className="text-base font-bold" style={{ color: accent }}>
                {section.code} {section.title}
              </h2>
              <p className="text-sm leading-relaxed text-zinc-800 whitespace-pre-line">
                {section.body}
              </p>

              {section.bullets && section.bullets.length > 0 && (
                <ul className="list-disc pl-5 space-y-1 text-sm text-zinc-800">
                  {section.bullets.map((b, idx) => (
                    <li key={idx}>{b}</li>
                  ))}
                </ul>
              )}

              {section.table && section.table.headers.length > 0 && (
                <div className="overflow-x-auto pt-1">
                  <table className="w-full text-xs border-collapse">
                    <thead>
                      <tr>
                        {section.table.headers.map((h, idx) => (
                          <th
                            key={idx}
                            className="text-left px-3 py-2 text-white font-semibold border border-zinc-300"
                            style={{ backgroundColor: accent }}
                          >
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {section.table.rows.map((row, rIdx) => (
                        <tr key={rIdx} className={rIdx % 2 === 1 ? 'bg-zinc-50' : 'bg-white'}>
                          {row.map((cell, cIdx) => (
                            <td key={cIdx} className="px-3 py-2 border border-zinc-300 text-zinc-800">
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {section.codeBlocks && section.codeBlocks.length > 0 && (
                <div className="space-y-3 pt-1">
                  {section.codeBlocks.map((cb) => (
                    <div
                      key={cb.id}
                      className="rounded-lg border border-zinc-300 overflow-hidden"
                      style={{ borderLeftWidth: '4px', borderLeftColor: accent }}
                    >
                      <div className="bg-zinc-100 px-3 py-1.5 text-xs font-mono font-semibold text-zinc-800 flex items-center justify-between">
                        <span className="flex items-center gap-1.5">
                          <Code2 className="w-3.5 h-3.5" style={{ color: accent }} />
                          {cb.filename}
                        </span>
                        <span className="text-[10px] uppercase text-zinc-500">{cb.language}</span>
                      </div>
                      <pre className="bg-zinc-950 text-zinc-100 p-3 text-xs font-mono overflow-x-auto leading-relaxed">
                        <code>{cb.code}</code>
                      </pre>
                      <div className="bg-zinc-50 px-3 py-2 text-[11px] text-zinc-700 grid grid-cols-1 sm:grid-cols-2 gap-1 border-t border-zinc-200">
                        <div>
                          <strong>Input:</strong> {cb.sampleInput || '-'}
                        </div>
                        <div>
                          <strong>Output:</strong> {cb.sampleOutput || '-'}
                        </div>
                        <div>
                          <strong>Time:</strong> {cb.timeComplexity || '-'}
                        </div>
                        <div>
                          <strong>Space:</strong> {cb.spaceComplexity || '-'}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          ))}
        </div>

        {project.references.length > 0 && (
          <section className="pt-4 border-t border-zinc-200 space-y-2">
            <h2 className="text-base font-bold" style={{ color: accent }}>
              Daftar Pustaka
            </h2>
            <ol className="list-decimal pl-5 space-y-1 text-xs text-zinc-700">
              {project.references.map((ref) => (
                <li key={ref.id}>
                  {ref.author} ({ref.year}). <em>{ref.title}</em>. {ref.source}
                </li>
              ))}
            </ol>
          </section>
        )}
      </article>
    </div>
  );
}
