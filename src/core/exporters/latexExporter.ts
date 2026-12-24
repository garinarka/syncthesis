import { SyncThesisProject } from '../../types/project';
import { REPORT_PRESETS } from '../templates/reportPresets';

function escapeLatex(text: string): string {
  return text
    .replace(/\\/g, '\\textbackslash{}')
    .replace(/&/g, '\\&')
    .replace(/%/g, '\\%')
    .replace(/\$/g, '\\$')
    .replace(/#/g, '\\#')
    .replace(/_/g, '\\_')
    .replace(/\{/g, '\\{')
    .replace(/\}/g, '\\}')
    .replace(/~/g, '\\textasciitilde{}')
    .replace(/\^/g, '\\textasciicircum{}');
}

export function exportLatexSource(project: SyncThesisProject): string {
  const preset = REPORT_PRESETS[project.presetId];
  const docClass = project.presetId === 'ieee' ? 'IEEEtran' : 'article';
  const margin = preset.marginsMm;

  const lines: string[] = [
    `\\documentclass[11pt,${preset.pageSize === 'A4' ? 'a4paper' : 'letterpaper'}]{${docClass}}`,
    '\\usepackage[utf8]{inputenc}',
    '\\usepackage[T1]{fontenc}',
    `\\usepackage[top=${margin.top}mm,right=${margin.right}mm,bottom=${margin.bottom}mm,left=${margin.left}mm]{geometry}`,
    '\\usepackage{booktabs}',
    '\\usepackage{listings}',
    '\\usepackage{xcolor}',
    '\\usepackage{hyperref}',
    '\\lstset{basicstyle=\\ttfamily\\small,breaklines=true,frame=single,backgroundcolor=\\color{gray!8}}',
    '',
    `\\title{${escapeLatex(project.metadata.title)}}`,
    `\\author{${project.metadata.authors.map((a) => `${escapeLatex(a.name)} (${escapeLatex(a.studentId)})`).join(' \\and ')}}`,
    `\\date{${escapeLatex(project.metadata.date)}}`,
    '',
    '\\begin{document}',
    '\\maketitle',
    '',
  ];

  for (const section of project.sections) {
    lines.push(`\\section{${escapeLatex(`${section.code} ${section.title}`.trim())}}`);
    lines.push(escapeLatex(section.body));
    lines.push('');

    if (section.bullets && section.bullets.length > 0) {
      lines.push('\\begin{itemize}');
      for (const bullet of section.bullets) {
        lines.push(`  \\item ${escapeLatex(bullet)}`);
      }
      lines.push('\\end{itemize}');
      lines.push('');
    }

    if (section.table && section.table.headers.length > 0) {
      const colSpec = section.table.headers.map(() => 'l').join('');
      lines.push('\\begin{table}[h]');
      lines.push('\\centering');
      lines.push(`\\begin{tabular}{${colSpec}}`);
      lines.push('\\toprule');
      lines.push(`${section.table.headers.map(escapeLatex).join(' & ')} \\\\`);
      lines.push('\\midrule');
      for (const row of section.table.rows) {
        lines.push(`${row.map(escapeLatex).join(' & ')} \\\\`);
      }
      lines.push('\\bottomrule');
      lines.push('\\end{tabular}');
      lines.push('\\end{table}');
      lines.push('');
    }

    if (section.codeBlocks && section.codeBlocks.length > 0) {
      for (const cb of section.codeBlocks) {
        lines.push(`\\subsection*{Kode: ${escapeLatex(cb.filename)}}`);
        lines.push('\\begin{lstlisting}');
        lines.push(cb.code);
        lines.push('\\end{lstlisting}');
        if (cb.timeComplexity || cb.spaceComplexity) {
          lines.push(
            `\\noindent\\textit{Kompleksitas Waktu: ${escapeLatex(cb.timeComplexity || '-')}, Ruang: ${escapeLatex(cb.spaceComplexity || '-')}.}`
          );
        }
        lines.push('');
      }
    }
  }

  if (project.references.length > 0) {
    lines.push('\\begin{thebibliography}{9}');
    project.references.forEach((ref, idx) => {
      lines.push(
        `\\bibitem{ref${idx + 1}} ${escapeLatex(ref.author)} (${escapeLatex(ref.year)}). \\textit{${escapeLatex(ref.title)}}. ${escapeLatex(ref.source)}.`
      );
    });
    lines.push('\\end{thebibliography}');
  }

  lines.push('\\end{document}');
  return lines.join('\n');
}
