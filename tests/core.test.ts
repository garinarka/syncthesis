import JSZip from 'jszip';
import { describe, expect, it } from 'vitest';
import {
  buildDocxDocument,
  buildPptxArrayBuffer,
  buildPrintableReportHtml,
  exportLatexSource,
  exportPresenterScriptMarkdown,
  exportReportMarkdown,
} from '../src/core/exporters';
import { runAllQualityGates, runAntislopGate, sanitizeSlopText } from '../src/core/gates';
import { CODING_LAB_BST_DEMO, COFFEE_STUDY_DEMO } from '../src/core/sample/demoProject';
import {
  buildSectionsFromPreset,
  REPORT_PRESETS,
  syncSlidesFromSections,
} from '../src/core/templates/reportPresets';
import {
  contrastRatio,
  detectTopicTheme,
  TOPIC_THEMES,
} from '../src/core/themes/topicThemes';

describe('Topic-Adaptive Design System & WCAG AA', () => {
  it('detects espresso-terracotta for coffee topics and carbon-indigo for coding topics', () => {
    expect(detectTopicTheme('Analisis Strategik Kopi Nusantara Coffee Shop')).toBe(
      'espresso-terracotta'
    );
    expect(detectTopicTheme('Praktikum Struktur Data Binary Search Tree C++')).toBe('carbon-indigo');
    expect(detectTopicTheme('Analisis Keuangan dan Investasi Saham')).toBe('obsidian-emerald');
  });

  it('passes WCAG AA contrast (>= 4.5:1) for primary text on all 7 built-in themes', () => {
    for (const theme of Object.values(TOPIC_THEMES)) {
      expect(contrastRatio(theme.dark.textPrimary, theme.dark.bg)).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio(theme.light.textPrimary, theme.light.bg)).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio(theme.dark.accent, theme.dark.bg)).toBeGreaterThanOrEqual(3.0);
      expect(contrastRatio(theme.light.accent, theme.light.bg)).toBeGreaterThanOrEqual(3.0);
    }
  });
});

describe('Quality Gates & Non-Destructive Sync', () => {
  it('passes all 3 quality gates on both anonymized demo projects', () => {
    for (const demo of [COFFEE_STUDY_DEMO, CODING_LAB_BST_DEMO]) {
      const results = runAllQualityGates(demo);
      expect(results).toHaveLength(3);
      for (const gate of results) {
        expect(gate.passed, `${demo.id} failed ${gate.gate}`).toBe(true);
      }
    }
  });

  it('preserves user-edited speaker notes during slide sync', () => {
    const customNote = 'Catatan khusus pembicara yang tidak boleh hilang.';
    const editedSlides = COFFEE_STUDY_DEMO.slides.map((s, idx) =>
      idx === 1 ? { ...s, speakerNotes: customNote } : s
    );
    const synced = syncSlidesFromSections(
      COFFEE_STUDY_DEMO.sections,
      COFFEE_STUDY_DEMO.metadata.title,
      COFFEE_STUDY_DEMO.metadata.subtitle,
      'alternating',
      editedSlides
    );
    expect(synced[1].speakerNotes).toBe(customNote);
  });

  it('flags em dashes and buzzwords then sanitizes them cleanly', () => {
    const dirty = {
      ...COFFEE_STUDY_DEMO,
      metadata: {
        ...COFFEE_STUDY_DEMO.metadata,
        subtitle: 'Strategi krusial \u2014 solusi holistik dan seamless untuk bisnis.',
      },
    };
    const audit = runAntislopGate(dirty);
    expect(audit.passed).toBe(false);
    expect(audit.issues.length).toBeGreaterThanOrEqual(3);

    const cleaned = sanitizeSlopText(dirty.metadata.subtitle);
    expect(cleaned).not.toContain('\u2014');
    expect(cleaned.toLowerCase()).not.toContain('krusial');
  });
});

describe('Academic Presets & Multi-Format Exporters', () => {
  it('exposes all 5 presets including coding-lab with code block support', () => {
    expect(Object.keys(REPORT_PRESETS)).toEqual([
      'academic-id',
      'apa7',
      'ieee',
      'executive',
      'coding-lab',
    ]);
    const codingSections = buildSectionsFromPreset('coding-lab');
    expect(codingSections.some((s) => (s.codeBlocks?.length ?? 0) > 0)).toBe(true);
  });

  it('exports valid Markdown and Overleaf LaTeX with fenced code blocks for coding-lab', () => {
    const md = exportReportMarkdown(CODING_LAB_BST_DEMO);
    expect(md).toContain('```cpp');
    expect(md).toContain('bst_search.cpp');
    expect(md).toContain('O(log n)');

    const script = exportPresenterScriptMarkdown(COFFEE_STUDY_DEMO);
    expect(script).toContain('# Naskah Pembicara:');

    const tex = exportLatexSource(CODING_LAB_BST_DEMO);
    expect(tex).toContain('\\begin{lstlisting}');
    expect(tex).toContain('\\end{document}');
  });

  it('builds a valid native DOCX Document structure', async () => {
    const doc = await buildDocxDocument(CODING_LAB_BST_DEMO);
    expect(doc).toBeDefined();
  });

  it('generates a valid PPTX archive with p159:morph OOXML transition and !! anchors', async () => {
    const buffer = await buildPptxArrayBuffer(COFFEE_STUDY_DEMO);
    expect(buffer.byteLength).toBeGreaterThan(5000);

    const zip = await JSZip.loadAsync(buffer);
    const slide2Xml = await zip.files['ppt/slides/slide2.xml']?.async('string');
    expect(slide2Xml).toBeDefined();
    expect(slide2Xml).toContain('p159:morph');
    expect(slide2Xml).toContain('!!brand_wordmark');
    expect(slide2Xml).toContain('!!accent_rail');
    expect(slide2Xml).toContain('!!page_counter');
  });
});

describe('Break UI & Security Extreme-Input Stress Tests', () => {
  it('escapes HTML script injection in printable PDF HTML and special chars in LaTeX', () => {
    const hostile = {
      ...COFFEE_STUDY_DEMO,
      metadata: {
        ...COFFEE_STUDY_DEMO.metadata,
        title: '<script>alert("xss")</script> Analisis 100% & $50 #1_test',
      },
    };

    const html = buildPrintableReportHtml(hostile);
    expect(html).not.toContain('<script>alert');
    expect(html).toContain('&lt;script&gt;');

    const tex = exportLatexSource(hostile);
    expect(tex).toContain('100\\%');
    expect(tex).toContain('\\&');
    expect(tex).toContain('\\$50');
    expect(tex).toContain('\\#1\\_test');
  });

  it('survives 200-character unbroken titles and empty sections without crashing', async () => {
    const longTitle = 'A'.repeat(200);
    const extreme = {
      ...COFFEE_STUDY_DEMO,
      metadata: { ...COFFEE_STUDY_DEMO.metadata, title: longTitle },
      sections: [],
      slides: [],
    };

    const gates = runAllQualityGates(extreme);
    expect(gates).toHaveLength(3);
    expect(exportReportMarkdown(extreme)).toContain(longTitle);
    const doc = await buildDocxDocument(extreme);
    expect(doc).toBeDefined();
  });
});
