import { IconCode } from '../icons/SyncThesisIcons';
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
    <div className="flex-1 overflow-y-auto bg-[#F4F4F5] p-4 sm:p-6">
      <div className="max-w-[780px] mx-auto space-y-3">
        <div className="flex items-center justify-between text-[13px] text-[#5F5F68]">
          <span>Format: {preset.shortLabel}</span>
          <span>
            {preset.pageSize}, margin {preset.marginsMm.top}-{preset.marginsMm.left}-
            {preset.marginsMm.bottom}-{preset.marginsMm.right} mm
          </span>
        </div>

        <article className="bg-white text-[#18181B] rounded-[10px] border border-[#E4E4E7] shadow-sm p-6 sm:p-10 space-y-6">
          <header className="text-center pb-5 border-b" style={{ borderColor: '#E4E4E7' }}>
            <div className="text-[13px] font-semibold" style={{ color: accent }}>
              {project.metadata.course}
            </div>
            <h1 className="text-[22px] sm:text-[26px] font-bold mt-2 leading-snug text-[#18181B]">
              {project.metadata.title}
            </h1>
            <p className="text-[14px] text-[#5F5F68] mt-2 leading-relaxed">
              {project.metadata.subtitle}
            </p>
            <div className="mt-4 text-[13px] text-[#18181B] flex flex-wrap justify-center gap-x-4 gap-y-1">
              {project.metadata.authors.map((a) => (
                <span key={a.studentId}>
                  <strong>{a.name}</strong> ({a.studentId})
                </span>
              ))}
            </div>
            <div className="mt-1.5 text-[13px] text-[#5F5F68]">
              {project.metadata.institution}, {project.metadata.date}
            </div>
          </header>

          <div className="space-y-6">
            {project.sections.map((section) => (
              <section key={section.id} className="space-y-2.5">
                <h2 className="text-[17px] font-bold" style={{ color: accent }}>
                  {section.code} {section.title}
                </h2>
                <p className="text-[14px] leading-[1.7] text-[#18181B] whitespace-pre-line">
                  {section.body}
                </p>

                {section.bullets && section.bullets.length > 0 && (
                  <ul className="list-disc pl-5 space-y-1.5 text-[14px] leading-[1.65] text-[#18181B]">
                    {section.bullets.map((b, idx) => (
                      <li key={idx}>{b}</li>
                    ))}
                  </ul>
                )}

                {section.table && section.table.headers.length > 0 && (
                  <div className="overflow-x-auto pt-1">
                    <table className="w-full text-[13px] border-collapse">
                      <thead>
                        <tr>
                          {section.table.headers.map((h, idx) => (
                            <th
                              key={idx}
                              className="text-left px-3 py-2 text-white font-semibold border border-[#E4E4E7]"
                              style={{ backgroundColor: accent }}
                            >
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {section.table.rows.map((row, rIdx) => (
                          <tr key={rIdx} className={rIdx % 2 === 1 ? 'bg-[#FAFAFA]' : 'bg-white'}>
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className="px-3 py-2 border border-[#E4E4E7] text-[#18181B]"
                              >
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
                        className="rounded-[8px] border border-[#E4E4E7] overflow-hidden"
                      >
                        <div className="bg-[#F4F4F5] px-3.5 py-2 text-[13px] font-medium text-[#18181B] flex items-center justify-between border-b border-[#E4E4E7]">
                          <span className="flex items-center gap-1.5">
                            <IconCode size={15} style={{ color: accent }} />
                            {cb.filename}
                          </span>
                          <span className="text-[12px] text-[#5F5F68]">{cb.language}</span>
                        </div>
                        <pre className="bg-[#18181B] text-[#F4F4F5] p-3.5 text-[13px] font-mono overflow-x-auto leading-relaxed">
                          <code>{cb.code}</code>
                        </pre>
                        <div className="bg-[#FAFAFA] px-3.5 py-2.5 text-[13px] text-[#5F5F68] grid grid-cols-1 sm:grid-cols-2 gap-1.5 border-t border-[#E4E4E7]">
                          <div>
                            <strong className="text-[#18181B]">Input:</strong>{' '}
                            {cb.sampleInput || '-'}
                          </div>
                          <div>
                            <strong className="text-[#18181B]">Output:</strong>{' '}
                            {cb.sampleOutput || '-'}
                          </div>
                          <div>
                            <strong className="text-[#18181B]">Waktu:</strong>{' '}
                            {cb.timeComplexity || '-'}
                          </div>
                          <div>
                            <strong className="text-[#18181B]">Ruang:</strong>{' '}
                            {cb.spaceComplexity || '-'}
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
            <section className="pt-5 border-t border-[#E4E4E7] space-y-2">
              <h2 className="text-[17px] font-bold" style={{ color: accent }}>
                Daftar Pustaka
              </h2>
              <ol className="list-decimal pl-5 space-y-1.5 text-[13px] leading-relaxed text-[#5F5F68]">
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
    </div>
  );
}
