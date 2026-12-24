# SyncThesis

**Single-Source Dual-Engine Studio** untuk menyusun **Laporan Akademik** (`.docx`, `.pdf`, `.tex`, `.md`) sekaligus **Slide Presentasi Morph** (`.pptx`, `.pdf`, Naskah Pembicara) dari satu sumber data yang sama, berjalan 100% di browser dan di-host gratis di **GitHub Pages**.

## Fitur Utama

1. **Single-Source Sync**: Ubah struktur bab, data tabel, atau blok kode sekali, lalu sinkronkan langsung menjadi laporan formal dan deck presentasi 16:9 beserta catatan pembicara.
2. **5 Preset Laporan Akademik + Custom Section Builder**:
   - `academic-id`: Standar kampus Indonesia (Bab I sampai V, margin 4-4-3-3 cm).
   - `apa7`: Artikel ilmiah internasional APA 7th Edition.
   - `ieee`: Makalah teknik IEEE siap kompilasi LaTeX/Overleaf.
   - `executive`: Studi kasus manajemen dan brief keputusan berbasis Pyramid Principle.
   - `coding-lab`: Laporan praktikum pemrograman dengan blok kode monospace, Sample Input/Output, dan analisis kompleksitas Big-O.
3. **Native PPTX Morph Injector (`p159:morph`)**: Menghasilkan file `.pptx` yang bisa diedit penuh di PowerPoint lengkap dengan transisi Morph OOXML, anchor `!!brand_wordmark`, `!!accent_rail`, `!!page_counter`, serta bebas tabel biru bawaan.
4. **Topic-Adaptive Design System (WCAG AA)**: Mendeteksi topik secara otomatis (misal topik kopi memakai *Espresso & Terracotta*, topik pemrograman memakai *Carbon Ink & Electric Indigo*) dengan 7 palet bawaan, kontrol ritme Dark/Light/Alternating, kustomisasi aksen hex, dan pengukur rasio kontras WCAG 2.1 AA secara langsung.
5. **3 Quality Gates Real-Time**:
   - **Anti-Slop Gate**: Mendeteksi em dash, double hyphen, dan kata klise generik AI lengkap dengan tombol pembersih sekali klik.
   - **WCAG AA Contrast Gate**: Memverifikasi keterbacaan teks utama, teks sekunder, dan aksen pada tema gelap maupun terang.
   - **Morph Transition Gate**: Memastikan kelengkapan anchor Morph dan disiplin panjang judul slide.
6. **Hybrid AI (BYOK Gemini) + Offline Mode**: Bisa dipakai penuh tanpa internet dengan 2 proyek demo instan (*Eter Coffee* dan *Praktikum BST C++*), atau disambungkan ke Gemini API memakai API key milik pengguna yang disimpan lokal di `localStorage`.

## Struktur Repositori

```text
syncthesis/
├── .github/workflows/deploy.yml   # CI typecheck, Vitest, build & GitHub Pages deploy
├── docs/                          # PRD, ARD, Design System, User Flow, Flowchart, Template Spec, ADRs
├── skills/                        # 10 curated AI workflow skills (SKILL.md)
├── src/
│   ├── components/                # TopNav, WorkspaceSidebar, SlideCanvas, ReportPreview, QualityGatesBar, ExportModal
│   ├── core/
│   │   ├── ai/                    # BYOK Gemini API client
│   │   ├── exporters/             # PPTX Morph, DOCX, Markdown, LaTeX, PDF Print
│   │   ├── gates/                 # Anti-Slop, WCAG AA, Morph Transition Gates
│   │   ├── sample/                # Demo proyek Eter Coffee & Coding Lab BST C++
│   │   ├── templates/             # 5 preset laporan & custom section builder
│   │   └── themes/                # 7 tema adaptif topik + kalkulasi kontras WCAG
│   └── types/                     # Tipe data proyek kanonis
└── tests/core.test.ts             # Rangkaian uji Vitest untuk tema, gate, dan semua exporter
```

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Verifikasi penuh sebelum push:

```bash
npm run typecheck
npm run test
npm run build
```

## Dokumentasi Arsitektur

- [Product Requirements Document (PRD)](docs/PRD.md)
- [Architecture Reference Document (ARD)](docs/ARD.md)
- [Topic-Adaptive Design System](docs/DESIGN_SYSTEM.md)
- [User Flows](docs/USER_FLOW.md) & [System Flowcharts](docs/FLOWCHART.md)
- [Academic Template Specification](docs/TEMPLATE_SPEC.md)
- [ADR-001: Client-Side OOXML Morph Injector](docs/ADR/ADR-001-client-side-ooxml-morph.md)
- [ADR-002: Topic-Adaptive WCAG AA Token Engine](docs/ADR/ADR-002-topic-adaptive-wcag-tokens.md)

## Lisensi

Dirilis di bawah lisensi [MIT](LICENSE).
