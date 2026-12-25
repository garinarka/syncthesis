import { ReportPresetId, ReportSection, SlideItem } from '../../types/project';

export interface ReportPresetDefinition {
  id: ReportPresetId;
  name: string;
  shortLabel: string;
  description: string;
  citationStyle: string;
  pageSize: 'A4' | 'Letter';
  marginsMm: { top: number; right: number; bottom: number; left: number };
  supportsCodeBlocks: boolean;
  defaultSections: Array<{ code: string; title: string; placeholderBody: string }>;
}

export const REPORT_PRESETS: Record<ReportPresetId, ReportPresetDefinition> = {
  'academic-id': {
    id: 'academic-id',
    name: 'Laporan Akademik Indonesia (Bab I sampai V)',
    shortLabel: 'Akademik ID',
    description: 'Standar kampus Indonesia dengan margin 4-4-3-3 cm, struktur Bab I hingga Bab V, dan daftar pustaka formal.',
    citationStyle: 'APA 7th (Indonesia)',
    pageSize: 'A4',
    marginsMm: { top: 40, right: 30, bottom: 30, left: 40 },
    supportsCodeBlocks: false,
    defaultSections: [
      {
        code: 'BAB I',
        title: 'Pendahuluan',
        placeholderBody: 'Uraikan latar belakang objek studi, rumusan masalah, tujuan penelitian, dan ruang lingkup analisis secara ringkas.',
      },
      {
        code: 'BAB II',
        title: 'Landasan Teori',
        placeholderBody: 'Jelaskan kerangka teori, definisi operasional, dan referensi utama yang dipakai untuk membedah kasus.',
      },
      {
        code: 'BAB III',
        title: 'Metode & Objek Pengamatan',
        placeholderBody: 'Paparkan teknik pengumpulan data, profil objek penelitian, serta parameter evaluasi yang diukur.',
      },
      {
        code: 'BAB IV',
        title: 'Hasil & Pembahasan',
        placeholderBody: 'Sajikan temuan lapangan beserta angka terukur, tabel komparatif, dan implikasi praktis terhadap rumusan masalah.',
      },
      {
        code: 'BAB V',
        title: 'Kesimpulan & Saran',
        placeholderBody: 'Tarik kesimpulan yang menjawab langsung rumusan masalah dan susun rekomendasi kerja yang realistis.',
      },
    ],
  },
  apa7: {
    id: 'apa7',
    name: 'APA 7th Edition Paper',
    shortLabel: 'APA 7th',
    description: 'Format artikel ilmiah internasional APA 7th (Abstract, Introduction, Method, Results, Discussion, References).',
    citationStyle: 'APA 7th',
    pageSize: 'Letter',
    marginsMm: { top: 25, right: 25, bottom: 25, left: 25 },
    supportsCodeBlocks: false,
    defaultSections: [
      {
        code: 'ABSTRACT',
        title: 'Abstract',
        placeholderBody: 'Summarize the research objective, method, core quantitative findings, and conclusion in 150 to 250 words.',
      },
      {
        code: '1.',
        title: 'Introduction',
        placeholderBody: 'State the empirical gap, literature context, and concrete research questions addressed by this paper.',
      },
      {
        code: '2.',
        title: 'Method',
        placeholderBody: 'Document participants, instruments, data collection procedure, and analytical model.',
      },
      {
        code: '3.',
        title: 'Results',
        placeholderBody: 'Report observed metrics, statistical outputs, and structured tables without speculative interpretation.',
      },
      {
        code: '4.',
        title: 'Discussion',
        placeholderBody: 'Interpret how results compare to prior studies, note study limitations, and propose practical implications.',
      },
    ],
  },
  ieee: {
    id: 'ieee',
    name: 'IEEE Conference / Technical Paper',
    shortLabel: 'IEEE Tech',
    description: 'Struktur makalah teknik IEEE dengan penomoran Romawi, evaluasi eksperimen, dan siap ekspor ke LaTeX.',
    citationStyle: 'IEEE Numeric [1]',
    pageSize: 'Letter',
    marginsMm: { top: 19, right: 16, bottom: 25, left: 16 },
    supportsCodeBlocks: true,
    defaultSections: [
      {
        code: 'I.',
        title: 'Introduction',
        placeholderBody: 'Define the technical problem, engineering constraints, and main contribution of the proposed system.',
      },
      {
        code: 'II.',
        title: 'System Architecture',
        placeholderBody: 'Detail the modules, data flow, and algorithmic choices used to achieve target throughput or accuracy.',
      },
      {
        code: 'III.',
        title: 'Implementation & Experiments',
        placeholderBody: 'Present hardware/software environment, benchmark datasets, and reproducible code snippets.',
      },
      {
        code: 'IV.',
        title: 'Evaluation & Results',
        placeholderBody: 'Compare baseline versus proposed approach with latency, memory, or accuracy metrics.',
      },
      {
        code: 'V.',
        title: 'Conclusion',
        placeholderBody: 'Summarize verified engineering outcomes and concrete directions for future iterations.',
      },
    ],
  },
  executive: {
    id: 'executive',
    name: 'Ringkasan Eksekutif & Studi Kasus',
    shortLabel: 'Eksekutif',
    description: 'Format ringkas untuk studi kasus manajemen, audit bisnis, dan proposal keputusan yang langsung ke inti.',
    citationStyle: 'Harvard / Inline Source',
    pageSize: 'A4',
    marginsMm: { top: 25, right: 25, bottom: 25, left: 25 },
    supportsCodeBlocks: false,
    defaultSections: [
      {
        code: 'Bagian 1',
        title: 'Ringkasan Keputusan',
        placeholderBody: 'Sampaikan rekomendasi utama, estimasi dampak bisnis, dan prioritas eksekusi di halaman pertama.',
      },
      {
        code: 'Bagian 2',
        title: 'Situasi & Diagnostik',
        placeholderBody: 'Petakan kondisi pasar, posisi finansial, serta hambatan operasional utama berbasis data lapangan.',
      },
      {
        code: 'Bagian 3',
        title: 'Opsi Strategis & Pertimbangan',
        placeholderBody: 'Bandingkan alternatif strategi beserta biaya, risiko, dan prasyarat sumber dayanya.',
      },
      {
        code: 'Bagian 4',
        title: 'Rencana Eksekusi & KPI',
        placeholderBody: 'Susun tahapan implementasi per kuartal, penanggung jawab, dan indikator keberhasilan terukur.',
      },
    ],
  },
  'coding-lab': {
    id: 'coding-lab',
    name: 'Laporan Praktikum Coding & Algoritma',
    shortLabel: 'Praktikum Coding',
    description: 'Khusus tugas pemrograman dan struktur data: blok kode monospace, input/output uji, dan analisis kompleksitas Big-O.',
    citationStyle: 'IEEE / Docs Reference',
    pageSize: 'A4',
    marginsMm: { top: 30, right: 25, bottom: 25, left: 30 },
    supportsCodeBlocks: true,
    defaultSections: [
      {
        code: '1.',
        title: 'Tujuan Praktikum & Spesifikasi Masalah',
        placeholderBody: 'Tuliskan tujuan modul praktikum, batasan input, dan format output yang diminta soal.',
      },
      {
        code: '2.',
        title: 'Dasar Teori & Struktur Data',
        placeholderBody: 'Jelaskan konsep algoritma atau struktur data inti yang dipakai beserta alasan pemilihannya.',
      },
      {
        code: '3.',
        title: 'Implementasi Kode Program',
        placeholderBody: 'Lampirkan kode sumber lengkap dengan penamaan variabel yang jelas dan modular.',
      },
      {
        code: '4.',
        title: 'Pengujian Input/Output & Analisis Kompleksitas',
        placeholderBody: 'Dokumentasikan hasil uji kasus normal serta edge case, lalu hitung kompleksitas waktu dan ruang (Big-O).',
      },
      {
        code: '5.',
        title: 'Kesimpulan',
        placeholderBody: 'Ringkas hasil verifikasi program serta kendala teknis yang berhasil diselesaikan.',
      },
    ],
  },
};

export function createCustomSection(index: number, title = 'Bagian Baru'): ReportSection {
  return {
    id: `sec-custom-${Date.now()}-${index}`,
    code: `${index}.`,
    title,
    body: 'Tulis uraian analisis, data pengamatan, atau argumen utama untuk bagian ini.',
    bullets: [],
  };
}

export function buildSectionsFromPreset(presetId: ReportPresetId): ReportSection[] {
  const preset = REPORT_PRESETS[presetId];
  return preset.defaultSections.map((item, idx) => ({
    id: `sec-${presetId}-${idx + 1}`,
    code: item.code,
    title: item.title,
    body: item.placeholderBody,
    bullets: [],
    codeBlocks:
      preset.supportsCodeBlocks && idx === 2
        ? [
            {
              id: `code-${Date.now()}`,
              filename: 'main.cpp',
              language: 'cpp',
              code: '#include <iostream>\nusing namespace std;\n\nint main() {\n  cout << "Program siap diuji" << endl;\n  return 0;\n}',
              sampleInput: '(tidak ada input)',
              sampleOutput: 'Program siap diuji',
              timeComplexity: 'O(1)',
              spaceComplexity: 'O(1)',
            },
          ]
        : undefined,
  }));
}

export function syncSlidesFromSections(
  sections: ReportSection[],
  title: string,
  subtitle: string,
  rhythm: 'alternating' | 'dark' | 'light',
  existingSlides: SlideItem[] = []
): SlideItem[] {
  const getSurface = (idx: number): 'dark' | 'light' => {
    if (rhythm === 'dark') return 'dark';
    if (rhythm === 'light') return 'light';
    return idx % 2 === 0 ? 'dark' : 'light';
  };

  const existingById = new Map(existingSlides.map((s) => [s.id, s]));
  const existingCover = existingSlides.find((s) => s.layout === 'cover');

  const slides: SlideItem[] = [
    {
      id: existingCover?.id || 'slide-cover',
      index: 1,
      layout: 'cover',
      themeSurface: getSurface(0),
      actionTitle: title,
      subtitle,
      kicker: existingCover?.kicker || 'Presentasi',
      speakerNotes:
        existingCover?.speakerNotes?.trim() ||
        `Perkenalan topik ${title} dan ruang lingkup presentasi.`,
      morphAnchors: ['!!brand_wordmark', '!!accent_rail', '!!page_counter'],
    },
  ];

  sections.forEach((sec, idx) => {
    const hasCode = Boolean(sec.codeBlocks && sec.codeBlocks.length > 0);
    const hasBullets = Boolean(sec.bullets && sec.bullets.length > 0);
    const slideIdx = idx + 2;
    const expectedId = `slide-${sec.id}`;
    const prev = existingById.get(expectedId) || existingSlides[idx + 1];

    slides.push({
      id: expectedId,
      index: slideIdx,
      layout: hasCode ? 'code-walkthrough' : hasBullets ? 'split-cards' : 'kpi-strip',
      themeSurface: getSurface(idx + 1),
      actionTitle: sec.title,
      subtitle: sec.body.slice(0, 140),
      kicker: sec.code,
      metrics: prev?.metrics,
      cards: hasBullets
        ? sec.bullets!.slice(0, 4).map((b, bIdx) => ({
            title: `Poin ${bIdx + 1}`,
            body: b,
          }))
        : [
            {
              title: sec.code,
              body: sec.body,
            },
          ],
      codeSnippet: hasCode ? sec.codeBlocks![0] : undefined,
      speakerNotes:
        prev?.speakerNotes?.trim() ||
        `Jelaskan inti dari ${sec.code} ${sec.title}: ${sec.body}`,
      morphAnchors: ['!!brand_wordmark', '!!accent_rail', '!!page_counter'],
    });
  });

  return slides;
}
