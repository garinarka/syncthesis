import { SyncThesisProject } from '../../types/project';
import { REPORT_PRESETS } from '../templates/reportPresets';
import { resolveActiveTheme } from '../themes/topicThemes';

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function buildPrintableReportHtml(project: SyncThesisProject): string {
  const preset = REPORT_PRESETS[project.presetId];
  const theme = resolveActiveTheme(project.theme);
  const accent = theme.light.accent;

  const sectionsHtml = project.sections
    .map((sec) => {
      const bullets = sec.bullets?.length
        ? `<ul>${sec.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>`
        : '';

      const table = sec.table?.headers.length
        ? `<table><thead><tr>${sec.table.headers
            .map((h) => `<th>${escapeHtml(h)}</th>`)
            .join('')}</tr></thead><tbody>${sec.table.rows
            .map((r) => `<tr>${r.map((c) => `<td>${escapeHtml(c)}</td>`).join('')}</tr>`)
            .join('')}</tbody></table>`
        : '';

      const codes = sec.codeBlocks?.length
        ? sec.codeBlocks
            .map(
              (cb) => `
              <div class="code-box">
                <div class="code-head">${escapeHtml(cb.filename)} (${escapeHtml(cb.language)})</div>
                <pre><code>${escapeHtml(cb.code)}</code></pre>
                <div class="code-meta">
                  Input: ${escapeHtml(cb.sampleInput || '-')} |
                  Output: ${escapeHtml(cb.sampleOutput || '-')} |
                  Time: ${escapeHtml(cb.timeComplexity || '-')} |
                  Space: ${escapeHtml(cb.spaceComplexity || '-')}
                </div>
              </div>`
            )
            .join('')
        : '';

      return `
        <section>
          <h2>${escapeHtml(`${sec.code} ${sec.title}`.trim())}</h2>
          <p>${escapeHtml(sec.body)}</p>
          ${bullets}
          ${table}
          ${codes}
        </section>`;
    })
    .join('');

  const refsHtml = project.references.length
    ? `<section><h2>Daftar Pustaka</h2><ol>${project.references
        .map(
          (r) =>
            `<li>${escapeHtml(r.author)} (${escapeHtml(r.year)}). <em>${escapeHtml(r.title)}</em>. ${escapeHtml(r.source)}</li>`
        )
        .join('')}</ol></section>`
    : '';

  return `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8" />
<title>${escapeHtml(project.metadata.title)}</title>
<style>
  @page { size: ${preset.pageSize}; margin: ${preset.marginsMm.top}mm ${preset.marginsMm.right}mm ${preset.marginsMm.bottom}mm ${preset.marginsMm.left}mm; }
  body { font-family: Inter, system-ui, sans-serif; color: #18181B; line-height: 1.65; font-size: 11pt; max-width: 780px; margin: 0 auto; }
  header { text-align: center; border-bottom: 2px solid ${accent}; padding-bottom: 18px; margin-bottom: 24px; }
  header .course { color: ${accent}; font-weight: 700; font-size: 10pt; letter-spacing: 0.08em; text-transform: uppercase; }
  header h1 { font-size: 20pt; margin: 8px 0; }
  header .sub { color: #52525B; font-size: 11pt; }
  header .meta { margin-top: 12px; font-size: 10pt; color: #3F3F46; }
  h2 { color: ${accent}; font-size: 13.5pt; margin-top: 22px; margin-bottom: 8px; }
  table { width: 100%; border-collapse: collapse; margin: 14px 0; font-size: 10pt; }
  th { background: ${accent}; color: #FFFFFF; text-align: left; padding: 8px 10px; }
  td { border: 1px solid #D4D4D8; padding: 7px 10px; }
  .code-box { border: 1px solid #D4D4D8; border-left: 4px solid ${accent}; border-radius: 6px; margin: 14px 0; overflow: hidden; }
  .code-head { background: #F4F4F5; padding: 6px 10px; font-family: monospace; font-size: 9.5pt; font-weight: 700; }
  pre { margin: 0; padding: 12px; background: #FAFAFA; font-size: 9pt; overflow-x: auto; }
  .code-meta { background: #F4F4F5; padding: 6px 10px; font-size: 9pt; color: #3F3F46; }
</style>
</head>
<body>
  <header>
    <div class="course">${escapeHtml(project.metadata.course)}</div>
    <h1>${escapeHtml(project.metadata.title)}</h1>
    <div class="sub">${escapeHtml(project.metadata.subtitle)}</div>
    <div class="meta">${project.metadata.authors.map((a) => `${escapeHtml(a.name)} (${escapeHtml(a.studentId)})`).join(' • ')}</div>
    <div class="meta">${escapeHtml(project.metadata.institution)} | ${escapeHtml(project.metadata.date)}</div>
  </header>
  ${sectionsHtml}
  ${refsHtml}
</body>
</html>`;
}

export function openPrintPdfDialog(project: SyncThesisProject): void {
  const html = buildPrintableReportHtml(project);
  const win = window.open('', '_blank', 'width=900,height=1000');
  if (!win) return;
  win.document.open();
  win.document.write(html);
  win.document.close();
  win.focus();
  setTimeout(() => win.print(), 250);
}
