import JSZip from 'jszip';
import PptxGenJS from 'pptxgenjs';
import { SlideItem, SyncThesisProject, ThemePalette } from '../../types/project';
import { resolveActiveTheme } from '../themes/topicThemes';

const MORPH_TRANSITION_XML =
  '<mc:AlternateContent xmlns:mc="http://schemas.openxmlformats.org/markup-compatibility/2006">' +
  '<mc:Choice xmlns:p159="http://schemas.microsoft.com/office/powerpoint/2015/09/main" Requires="p159">' +
  '<p:transition spd="med" advClick="1"><p159:morph option="byObject"/></p:transition>' +
  '</mc:Choice>' +
  '<mc:Fallback>' +
  '<p:transition spd="med" advClick="1"><p:fade/></p:transition>' +
  '</mc:Fallback>' +
  '</mc:AlternateContent>';

function stripHash(hex: string): string {
  return hex.replace('#', '').toUpperCase();
}

function getSlidePalette(
  slide: SlideItem,
  project: SyncThesisProject
): ThemePalette {
  const theme = resolveActiveTheme(project.theme);
  if (project.theme.rhythm === 'dark') return theme.dark;
  if (project.theme.rhythm === 'light') return theme.light;
  return slide.themeSurface === 'dark' ? theme.dark : theme.light;
}

export async function injectMorphXml(pptxBuffer: ArrayBuffer): Promise<ArrayBuffer> {
  const zip = await JSZip.loadAsync(pptxBuffer);
  const slideFiles = Object.keys(zip.files)
    .filter((name) => /^ppt\/slides\/slide\d+\.xml$/.test(name))
    .sort((a, b) => {
      const numA = parseInt(a.match(/slide(\d+)\.xml$/)?.[1] ?? '0', 10);
      const numB = parseInt(b.match(/slide(\d+)\.xml$/)?.[1] ?? '0', 10);
      return numA - numB;
    });

  for (let i = 0; i < slideFiles.length; i++) {
    const filePath = slideFiles[i];
    const slideNumber = i + 1;
    let xml = await zip.files[filePath].async('string');

    let shapeSeq = 0;
    xml = xml.replace(/<p:cNvPr\s+([^>]*?)name="([^"]*)"([^>]*?)\/>/g, (_match, pre, name, post) => {
      shapeSeq += 1;
      if (name.startsWith('!!')) {
        return `<p:cNvPr ${pre}name="${name}"${post}/>`;
      }
      return `<p:cNvPr ${pre}name="s${slideNumber}_shape_${shapeSeq}"${post}/>`;
    });

    if (slideNumber >= 2 && !xml.includes('p159:morph')) {
      if (xml.includes('<p:clrMapOvr>')) {
        xml = xml.replace('</p:clrMapOvr>', `</p:clrMapOvr>${MORPH_TRANSITION_XML}`);
      } else {
        xml = xml.replace('</p:sld>', `${MORPH_TRANSITION_XML}</p:sld>`);
      }
    }

    zip.file(filePath, xml);
  }

  return zip.generateAsync({ type: 'arraybuffer' });
}

export async function buildPptxArrayBuffer(project: SyncThesisProject): Promise<ArrayBuffer> {
  const pptx = new PptxGenJS();
  pptx.layout = 'LAYOUT_WIDE';
  pptx.author = project.metadata.authors.map((a) => a.name).join(', ') || 'SyncThesis Studio';
  pptx.title = project.metadata.title;
  pptx.subject = project.metadata.topic;

  const fontHeading = project.theme.fontHeading || 'Segoe UI';
  const fontBody = project.theme.fontBody || 'Segoe UI';
  const fontMono = project.theme.fontMono || 'Consolas';
  const totalSlides = project.slides.length;

  for (const slide of project.slides) {
    const palette = getSlidePalette(slide, project);
    const s = pptx.addSlide();
    s.background = { color: stripHash(palette.bg) };

    if (slide.speakerNotes) {
      s.addNotes(slide.speakerNotes);
    }

    s.addShape(pptx.ShapeType.rect, {
      x: 0,
      y: 7.42,
      w: 13.333,
      h: 0.08,
      fill: { color: stripHash(palette.accent) },
      line: { type: 'none' },
      objectName: '!!accent_rail',
    });

    if (slide.layout === 'cover') {
      s.addText(project.metadata.course ? `${project.metadata.course}  |  ${project.metadata.institution}` : project.metadata.institution, {
        x: 0.72,
        y: 0.65,
        w: 8.5,
        h: 0.35,
        fontFace: fontBody,
        fontSize: 11,
        color: stripHash(palette.textSecondary),
        objectName: '!!brand_wordmark',
      });

      s.addText(`1 / ${totalSlides}`, {
        x: 11.7,
        y: 0.65,
        w: 0.95,
        h: 0.35,
        align: 'right',
        fontFace: fontBody,
        fontSize: 10,
        color: stripHash(palette.textSecondary),
        objectName: '!!page_counter',
      });

      s.addShape(pptx.ShapeType.roundRect, {
        x: 0.72,
        y: 1.45,
        w: 0.75,
        h: 0.07,
        rectRadius: 0.5,
        fill: { color: stripHash(palette.accent) },
        line: { type: 'none' },
      });

      s.addText(slide.actionTitle, {
        x: 0.72,
        y: 1.75,
        w: 8.1,
        h: 2.1,
        fontFace: fontHeading,
        fontSize: 36,
        bold: true,
        color: stripHash(palette.textPrimary),
        valign: 'top',
      });

      if (slide.subtitle) {
        s.addText(slide.subtitle, {
          x: 0.72,
          y: 3.95,
          w: 7.8,
          h: 1.0,
          fontFace: fontBody,
          fontSize: 14,
          color: stripHash(palette.textSecondary),
          valign: 'top',
        });
      }

      const authorLines = project.metadata.authors.map(
        (a) => `${a.name}  (${a.studentId})`
      );
      if (authorLines.length > 0) {
        s.addText(authorLines.join('\n'), {
          x: 0.72,
          y: 5.35,
          w: 7.5,
          h: 1.5,
          fontFace: fontBody,
          fontSize: 11,
          color: stripHash(palette.textPrimary),
          lineSpacingMultiple: 1.3,
        });
      }

      s.addShape(pptx.ShapeType.roundRect, {
        x: 9.15,
        y: 0.85,
        w: 3.45,
        h: 5.95,
        rectRadius: 0.08,
        fill: { color: stripHash(palette.accentSoft) },
        line: { color: stripHash(palette.border), width: 1 },
      });

      s.addText(project.metadata.brandLabel || 'syncthesis.', {
        x: 9.4,
        y: 3.15,
        w: 2.95,
        h: 0.8,
        align: 'center',
        fontFace: fontHeading,
        fontSize: 28,
        bold: true,
        color: stripHash(palette.accent),
      });

      s.addText(project.metadata.date, {
        x: 9.4,
        y: 3.95,
        w: 2.95,
        h: 0.4,
        align: 'center',
        fontFace: fontBody,
        fontSize: 11,
        color: stripHash(palette.textSecondary),
      });
      continue;
    }

    s.addText(project.metadata.brandLabel || 'syncthesis.', {
      x: 0.65,
      y: 0.42,
      w: 3.5,
      h: 0.35,
      fontFace: fontHeading,
      fontSize: 13,
      bold: true,
      color: stripHash(palette.accent),
      objectName: '!!brand_wordmark',
    });

    s.addText(`${slide.index} / ${totalSlides}`, {
      x: 11.7,
      y: 0.42,
      w: 0.98,
      h: 0.35,
      align: 'right',
      fontFace: fontBody,
      fontSize: 10.5,
      bold: true,
      color: stripHash(palette.textSecondary),
      objectName: '!!page_counter',
    });

    s.addText(slide.actionTitle, {
      x: 0.65,
      y: 1.0,
      w: 12.0,
      h: 0.72,
      fontFace: fontHeading,
      fontSize: 24,
      bold: true,
      color: stripHash(palette.textPrimary),
    });

    s.addShape(pptx.ShapeType.roundRect, {
      x: 0.65,
      y: 1.78,
      w: 12.0,
      h: 0.04,
      rectRadius: 0.5,
      fill: { color: stripHash(palette.accent) },
      line: { type: 'none' },
    });

    if (slide.codeSnippet) {
      s.addShape(pptx.ShapeType.roundRect, {
        x: 0.65,
        y: 2.08,
        w: 7.8,
        h: 4.9,
        rectRadius: 0.06,
        fill: { color: '11161F' },
        line: { color: stripHash(palette.border), width: 1 },
      });

      s.addText(`${slide.codeSnippet.filename} (${slide.codeSnippet.language})`, {
        x: 0.88,
        y: 2.22,
        w: 7.3,
        h: 0.32,
        fontFace: fontMono,
        fontSize: 10,
        bold: true,
        color: stripHash(palette.accent),
      });

      s.addText(slide.codeSnippet.code, {
        x: 0.88,
        y: 2.6,
        w: 7.35,
        h: 4.15,
        fontFace: fontMono,
        fontSize: 9.5,
        color: 'E6EDF3',
        valign: 'top',
      });

      s.addShape(pptx.ShapeType.roundRect, {
        x: 8.75,
        y: 2.08,
        w: 3.9,
        h: 4.9,
        rectRadius: 0.06,
        fill: { color: stripHash(palette.surface) },
        line: { color: stripHash(palette.border), width: 1 },
      });

      const metaLines = [
        `Time Complexity: ${slide.codeSnippet.timeComplexity || '-'}`,
        `Space Complexity: ${slide.codeSnippet.spaceComplexity || '-'}`,
        '',
        'Sample Input:',
        slide.codeSnippet.sampleInput || '-',
        '',
        'Sample Output:',
        slide.codeSnippet.sampleOutput || '-',
      ].join('\n');

      s.addText(metaLines, {
        x: 8.98,
        y: 2.28,
        w: 3.45,
        h: 4.5,
        fontFace: fontBody,
        fontSize: 11,
        color: stripHash(palette.textPrimary),
        valign: 'top',
      });
      continue;
    }

    if (slide.metrics && slide.metrics.length > 0) {
      const count = Math.min(slide.metrics.length, 4);
      const gap = 0.25;
      const cardW = (12.0 - gap * (count - 1)) / count;
      slide.metrics.slice(0, 4).forEach((m, idx) => {
        const x = 0.65 + idx * (cardW + gap);
        s.addShape(pptx.ShapeType.roundRect, {
          x,
          y: 2.1,
          w: cardW,
          h: 1.75,
          rectRadius: 0.08,
          fill: { color: stripHash(palette.surface) },
          line: { color: stripHash(palette.border), width: 1 },
        });
        s.addText(m.label.toUpperCase(), {
          x: x + 0.2,
          y: 2.25,
          w: cardW - 0.4,
          h: 0.3,
          fontFace: fontBody,
          fontSize: 9,
          bold: true,
          color: stripHash(palette.textSecondary),
        });
        s.addText(m.value, {
          x: x + 0.2,
          y: 2.58,
          w: cardW - 0.4,
          h: 0.55,
          fontFace: fontHeading,
          fontSize: 22,
          bold: true,
          color: stripHash(palette.accent),
        });
        s.addText(m.detail, {
          x: x + 0.2,
          y: 3.18,
          w: cardW - 0.4,
          h: 0.52,
          fontFace: fontBody,
          fontSize: 10,
          color: stripHash(palette.textSecondary),
        });
      });
    }

    const cards = slide.cards ?? [];
    if (cards.length > 0) {
      const topY = slide.metrics && slide.metrics.length > 0 ? 4.1 : 2.12;
      const availH = slide.metrics && slide.metrics.length > 0 ? 2.85 : 4.85;
      const cols = cards.length >= 2 ? 2 : 1;
      const rows = Math.ceil(Math.min(cards.length, 4) / cols);
      const gapX = 0.28;
      const gapY = 0.24;
      const cardW = (12.0 - gapX * (cols - 1)) / cols;
      const cardH = (availH - gapY * (rows - 1)) / rows;

      cards.slice(0, 4).forEach((card, idx) => {
        const col = idx % cols;
        const row = Math.floor(idx / cols);
        const x = 0.65 + col * (cardW + gapX);
        const y = topY + row * (cardH + gapY);

        s.addShape(pptx.ShapeType.roundRect, {
          x,
          y,
          w: cardW,
          h: cardH,
          rectRadius: 0.08,
          fill: { color: stripHash(palette.surface) },
          line: { color: stripHash(palette.border), width: 1 },
        });

        s.addText(card.title, {
          x: x + 0.24,
          y: y + 0.18,
          w: cardW - 0.48,
          h: 0.36,
          fontFace: fontHeading,
          fontSize: 13.5,
          bold: true,
          color: stripHash(palette.accent),
        });

        s.addText(card.body, {
          x: x + 0.24,
          y: y + 0.58,
          w: cardW - 0.48,
          h: cardH - 0.74,
          fontFace: fontBody,
          fontSize: 11.5,
          color: stripHash(palette.textPrimary),
          valign: 'top',
        });
      });
    } else if (slide.subtitle) {
      s.addText(slide.subtitle, {
        x: 0.65,
        y: 2.2,
        w: 11.8,
        h: 3.5,
        fontFace: fontBody,
        fontSize: 14,
        color: stripHash(palette.textPrimary),
        valign: 'top',
      });
    }
  }

  const rawBuffer = (await pptx.write({ outputType: 'arraybuffer' })) as ArrayBuffer;
  return injectMorphXml(rawBuffer);
}

export async function exportPptxBlob(project: SyncThesisProject): Promise<Blob> {
  const buffer = await buildPptxArrayBuffer(project);
  return new Blob([buffer], {
    type: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  });
}
