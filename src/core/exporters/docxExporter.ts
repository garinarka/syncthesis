import {
  AlignmentType,
  BorderStyle,
  Document,
  HeadingLevel,
  Packer,
  Paragraph,
  ShadingType,
  Table,
  TableCell,
  TableRow,
  TextRun,
  WidthType,
} from 'docx';
import { SyncThesisProject } from '../../types/project';
import { REPORT_PRESETS } from '../templates/reportPresets';
import { resolveActiveTheme } from '../themes/topicThemes';

function mmToTwips(mm: number): number {
  return Math.round((mm / 25.4) * 1440);
}

export async function buildDocxDocument(project: SyncThesisProject): Promise<Document> {
  const preset = REPORT_PRESETS[project.presetId];
  const theme = resolveActiveTheme(project.theme);
  const accentHex = theme.light.accent.replace('#', '').toUpperCase();

  const children: Array<Paragraph | Table> = [];

  children.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 120 },
      children: [
        new TextRun({
          text: project.metadata.course.toUpperCase(),
          bold: true,
          size: 22,
          color: accentHex,
        }),
      ],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 180 },
      children: [
        new TextRun({
          text: project.metadata.title,
          bold: true,
          size: 34,
        }),
      ],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 300 },
      children: [
        new TextRun({
          text: project.metadata.subtitle,
          italics: true,
          size: 22,
          color: '4A4A4A',
        }),
      ],
    })
  );

  for (const author of project.metadata.authors) {
    children.push(
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 60 },
        children: [
          new TextRun({
            text: `${author.name} (${author.studentId})${author.role ? ` - ${author.role}` : ''}`,
            size: 22,
          }),
        ],
      })
    );
  }

  children.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 200, after: 400 },
      children: [
        new TextRun({
          text: `${project.metadata.institution}  |  ${project.metadata.date}`,
          bold: true,
          size: 22,
        }),
      ],
    })
  );

  for (const section of project.sections) {
    children.push(
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        spacing: { before: 320, after: 140 },
        children: [
          new TextRun({
            text: `${section.code} ${section.title}`.trim(),
            bold: true,
            size: 28,
            color: accentHex,
          }),
        ],
      }),
      new Paragraph({
        spacing: { after: 160, line: 340 },
        children: [
          new TextRun({
            text: section.body,
            size: 22,
          }),
        ],
      })
    );

    if (section.bullets && section.bullets.length > 0) {
      for (const bullet of section.bullets) {
        children.push(
          new Paragraph({
            bullet: { level: 0 },
            spacing: { after: 80, line: 300 },
            children: [
              new TextRun({
                text: bullet,
                size: 22,
              }),
            ],
          })
        );
      }
    }

    if (section.table && section.table.headers.length > 0) {
      const headerRow = new TableRow({
        tableHeader: true,
        children: section.table.headers.map(
          (header) =>
            new TableCell({
              shading: {
                fill: accentHex,
                type: ShadingType.CLEAR,
                color: 'auto',
              },
              children: [
                new Paragraph({
                  children: [
                    new TextRun({
                      text: header,
                      bold: true,
                      color: 'FFFFFF',
                      size: 20,
                    }),
                  ],
                }),
              ],
            })
        ),
      });

      const bodyRows = section.table.rows.map(
        (row) =>
          new TableRow({
            children: row.map(
              (cell) =>
                new TableCell({
                  children: [
                    new Paragraph({
                      children: [
                        new TextRun({
                          text: cell,
                          size: 20,
                        }),
                      ],
                    }),
                  ],
                })
            ),
          })
      );

      children.push(
        new Table({
          width: { size: 100, type: WidthType.PERCENTAGE },
          rows: [headerRow, ...bodyRows],
        })
      );
    }

    if (section.codeBlocks && section.codeBlocks.length > 0) {
      for (const cb of section.codeBlocks) {
        children.push(
          new Paragraph({
            spacing: { before: 180, after: 60 },
            children: [
              new TextRun({
                text: `File: ${cb.filename} (${cb.language})`,
                bold: true,
                size: 20,
                color: accentHex,
              }),
            ],
          })
        );

        const codeLines = cb.code.split('\n');
        children.push(
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: [
              new TableRow({
                children: [
                  new TableCell({
                    shading: {
                      fill: 'F3F4F6',
                      type: ShadingType.CLEAR,
                      color: 'auto',
                    },
                    borders: {
                      top: { style: BorderStyle.SINGLE, size: 4, color: 'D1D5DB' },
                      bottom: { style: BorderStyle.SINGLE, size: 4, color: 'D1D5DB' },
                      left: { style: BorderStyle.SINGLE, size: 12, color: accentHex },
                      right: { style: BorderStyle.SINGLE, size: 4, color: 'D1D5DB' },
                    },
                    children: codeLines.map(
                      (line) =>
                        new Paragraph({
                          spacing: { after: 20 },
                          children: [
                            new TextRun({
                              text: line || ' ',
                              font: 'Consolas',
                              size: 18,
                            }),
                          ],
                        })
                    ),
                  }),
                ],
              }),
            ],
          })
        );

        if (cb.sampleInput || cb.sampleOutput || cb.timeComplexity) {
          children.push(
            new Paragraph({
              spacing: { before: 80, after: 140 },
              children: [
                new TextRun({
                  text: `Input: ${cb.sampleInput || '-'}  |  Output: ${cb.sampleOutput || '-'}  |  Time: ${cb.timeComplexity || '-'}  |  Space: ${cb.spaceComplexity || '-'}`,
                  size: 19,
                  italics: true,
                  color: '4B5563',
                }),
              ],
            })
          );
        }
      }
    }
  }

  if (project.references.length > 0) {
    children.push(
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        spacing: { before: 320, after: 140 },
        children: [
          new TextRun({
            text: 'Daftar Pustaka',
            bold: true,
            size: 28,
            color: accentHex,
          }),
        ],
      })
    );

    for (const ref of project.references) {
      children.push(
        new Paragraph({
          spacing: { after: 100 },
          children: [
            new TextRun({
              text: `${ref.author} (${ref.year}). ${ref.title}. ${ref.source}${ref.url ? ` ${ref.url}` : ''}`,
              size: 20,
            }),
          ],
        })
      );
    }
  }

  return new Document({
    sections: [
      {
        properties: {
          page: {
            margin: {
              top: mmToTwips(preset.marginsMm.top),
              right: mmToTwips(preset.marginsMm.right),
              bottom: mmToTwips(preset.marginsMm.bottom),
              left: mmToTwips(preset.marginsMm.left),
            },
          },
        },
        children,
      },
    ],
  });
}

export async function exportDocxBlob(project: SyncThesisProject): Promise<Blob> {
  const doc = await buildDocxDocument(project);
  return Packer.toBlob(doc);
}
