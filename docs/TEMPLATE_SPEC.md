# Academic Report & Presentation Template Specification

## 1. Academic Report Presets

| Preset ID | Standard | Margins (T-B-L-R) | Font & Spacing | Default Structure |
|---|---|---|---|---|
| `academic-id` | Standar Laporan Kuliah Indonesia | 4-3-4-3 cm | Times New Roman / Inter, 1.5x | Cover, Kata Pengantar, Daftar Isi, Bab I Pendahuluan, Bab II Kajian Teori, Bab III Metodologi, Bab IV Pembahasan, Bab V Penutup, Daftar Pustaka |
| `apa7` | APA 7th Edition | 2.54 cm all sides | Inter / Times 12pt, 2.0x | Title Page, Abstract, Introduction, Method, Results, Discussion, References (no vertical table borders) |
| `ieee` | IEEE Two-Column Paper | 1.9-2.54-1.6-1.6 cm | Serif 10pt, 2 columns | Title & Authors, Abstract & Index Terms, I. Introduction, II. Related Work, III. Methodology, IV. Results, V. Conclusion, References `[1]` |
| `executive` | Executive Business Report | 2.5 cm all sides | Inter 11pt, 1.35x | Executive Summary, Company Profile, Environmental Analysis, SWOT & Strategic Matrix, Implementation & Recommendations |
| `coding-lab` | Laporan Praktikum Koding | 3-3-3-3 cm | Inter 11pt + JetBrains Mono 9.5pt | Identitas Praktikum, Tujuan, Dasar Teori, Implementasi Kode (Syntax Block), Hasil Eksekusi (Input/Output), Analisis Kompleksitas, Kesimpulan |

## 2. Custom Section Builder

Users can extend or override any preset by:
- Adding custom narrative, table, KPI, or code-block sections.
- Reordering sections up or down.
- Removing optional sections to match an exact lecturer rubric.

## 3. Presentation Layout Catalog (16:9 Widescreen)

- `cover`: Asymmetric hero with proportional visual card and author roster.
- `split`: Left visual/metadata card paired with right custom key-value specification grid.
- `kpi`: 3-card headline metric strip above two balanced analytical columns.
- `statement`: Monumental 3-word vision/thesis statement paired with pillars and milestone cards.
- `comparison`: Custom rounded comparison grid with dark header band and alternating row tint (zero native blue tables).
- `matrix`: 2x2 balanced strategic grid (PESTEL, SWOT Matrix, Ansoff).
- `quadrant`: Coordinate quadrant chart with highlighted active quadrant and plotted marker.
- `code`: Monospace code listing paired with execution output and Big-O complexity callouts.
- `closing`: Executive summary, top recommendations, and group task allocation card.
