import { SyncThesisProject } from '../../types/project';

export function exportReportMarkdown(project: SyncThesisProject): string {
  const lines: string[] = [];

  lines.push(`# ${project.metadata.title}`);
  if (project.metadata.subtitle) {
    lines.push(`_${project.metadata.subtitle}_`);
  }
  lines.push('');
  lines.push(`- **Mata Kuliah / Kategori**: ${project.metadata.course}`);
  lines.push(`- **Institusi**: ${project.metadata.institution}`);
  lines.push(`- **Tanggal**: ${project.metadata.date}`);
  if (project.metadata.authors.length > 0) {
    lines.push(
      `- **Penyusun**: ${project.metadata.authors
        .map((a) => `${a.name} (${a.studentId})`)
        .join(', ')}`
    );
  }
  lines.push('');

  for (const section of project.sections) {
    lines.push(`## ${section.code} ${section.title}`.trim());
    lines.push('');
    lines.push(section.body);
    lines.push('');

    if (section.bullets && section.bullets.length > 0) {
      for (const bullet of section.bullets) {
        lines.push(`- ${bullet}`);
      }
      lines.push('');
    }

    if (section.table && section.table.headers.length > 0) {
      lines.push(`| ${section.table.headers.join(' | ')} |`);
      lines.push(`| ${section.table.headers.map(() => '---').join(' | ')} |`);
      for (const row of section.table.rows) {
        lines.push(`| ${row.join(' | ')} |`);
      }
      lines.push('');
    }

    if (section.codeBlocks && section.codeBlocks.length > 0) {
      for (const cb of section.codeBlocks) {
        lines.push(`### Kode: \`${cb.filename}\``);
        lines.push('');
        lines.push(`\`\`\`${cb.language}`);
        lines.push(cb.code);
        lines.push('```');
        lines.push('');
        if (cb.sampleInput) {
          lines.push(`- **Sample Input**: \`${cb.sampleInput}\``);
        }
        if (cb.sampleOutput) {
          lines.push(`- **Sample Output**: \`${cb.sampleOutput}\``);
        }
        if (cb.timeComplexity || cb.spaceComplexity) {
          lines.push(
            `- **Kompleksitas**: Time \`${cb.timeComplexity || '-'}\`, Space \`${cb.spaceComplexity || '-'}\``
          );
        }
        lines.push('');
      }
    }
  }

  if (project.references.length > 0) {
    lines.push('## Daftar Pustaka');
    lines.push('');
    project.references.forEach((ref, idx) => {
      lines.push(
        `${idx + 1}. ${ref.author} (${ref.year}). *${ref.title}*. ${ref.source}${ref.url ? ` (${ref.url})` : ''}`
      );
    });
    lines.push('');
  }

  return lines.join('\n');
}

export function exportPresenterScriptMarkdown(project: SyncThesisProject): string {
  const lines: string[] = [];
  lines.push(`# Naskah Pembicara: ${project.metadata.title}`);
  lines.push('');
  for (const slide of project.slides) {
    lines.push(`## Slide ${slide.index}: ${slide.actionTitle}`);
    lines.push('');
    lines.push(slide.speakerNotes || '(Belum ada catatan pembicara)');
    lines.push('');
  }
  return lines.join('\n');
}
