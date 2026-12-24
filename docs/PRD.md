# Product Requirements Document (PRD): SyncThesis

- **Product Name:** SyncThesis
- **Version:** 1.0.0
- **Status:** Active Production Baseline
- **Repository:** Public (`syncthesis`)
- **Hosting:** GitHub Pages (100% Client-Side Static Deployment)

## 1. Problem Statement

Students, researchers, and professionals frequently face overlapping deadlines where a single assignment or field study requires two distinct deliverables: a structured academic report (Word, PDF, LaTeX, or Markdown) and an executive slide deck (PowerPoint with smooth transitions and presenter notes). Building both artifacts separately causes duplicated work, inconsistent numbers between report and slides, default office-template visuals (such as mismatched blue tables), and verbose AI-generated prose.

## 2. Product Vision & Goals

SyncThesis is a **Single-Source Dual-Engine Studio** running 100% in the browser at zero hosting cost. Users provide their source brief, rubric, data, and photos once. SyncThesis maintains a canonical project model and compiles it into:

1. **Academic Reports** in `.docx` (native Microsoft Word), `.pdf` (A4 print vector), `.tex` (Overleaf-ready LaTeX), and `.md` (clean Markdown), backed by 5 formal presets (`academic-id`, `apa7`, `ieee`, `executive`, `coding-lab`) plus a Custom Section Builder.
2. **Executive Presentations** in `.pptx` (native editable shapes with genuine OOXML `p159:morph` transitions and zero default blue tables), `.pdf` (16:9), and **Presenter Scripts** (`.md` / `.pdf`).

### Success Metrics

- **Zero Server Cost:** 100% static deployment on GitHub Pages with zero cold starts.
- **Data Consistency:** 100% parity of metrics, entity names, and member rosters between report and slides via one canonical state.
- **Quality Gate Compliance:** Real-time PASS validation across Anti-Slop (0 em dashes, 0 banned buzzwords), WCAG AA contrast (`>= 4.5:1` body, `>= 3.0:1` display), and Morph transition readiness (`>= 3` moving named anchors per transition).
- **Topic-Adaptive Aesthetics:** Automatic domain palette detection derived from the project topic (for example, Espresso & Terracotta for coffee studies, Carbon & Indigo for coding labs) with full user override controls.

## 3. Target Personas

1. **University Student (Coursework & Practicum):** Needs rapid Bab I-V reports, Coding Lab reports with code blocks and complexity analysis, and polished group slides before tight deadlines.
2. **Researcher & Thesis Writer:** Needs APA 7th or IEEE two-column drafts plus clean defense slides grounded strictly in verified findings.
3. **Business / Case Study Analyst:** Needs executive case reports paired with scannable McKinsey-style decks and speaker scripts.

## 4. Functional Requirements

| ID | Module | Requirement | Priority |
|---|---|---|---|
| FR-01 | Canonical Input | Support project metadata, authors/NIM, brief, rubric, and structured content blocks (text, KPIs, comparison grids, code blocks, images). | P0 |
| FR-02 | Topic-Adaptive Theme | Automatically derive Dark and Light WCAG AA palettes from the project topic, with manual override for domain preset, custom accent hex, theme rhythm (Alternating / Dark / Light), and border radius. | P0 |
| FR-03 | Academic Report Engine | Support 5 presets (`academic-id`, `apa7`, `ieee`, `executive`, `coding-lab`) and a Custom Section Builder (add, edit, reorder, delete sections, attach code blocks). | P0 |
| FR-04 | Presentation Engine | Render live 16:9 slide previews with alternating Dark/Light rhythm, concentric rounded custom components (zero native blue tables), and speaker notes. | P0 |
| FR-05 | OOXML Morph Exporter | Export native `.pptx` via PptxGenJS and inject `<mc:AlternateContent><mc:Choice Requires="p159"><p159:morph option="byObject"/>` via JSZip with unique non-morph shape names. | P0 |
| FR-06 | Multi-Format Export | Export `.pptx` (Morph), `.docx` (Word), `.pdf` (A4 Report & 16:9 Slides), `.md` (Markdown), `.tex` (LaTeX), and Presenter Script. | P0 |
| FR-07 | Quality Gates | Run real-time Anti-Slop Gate, WCAG AA Contrast Gate, and Morph Gate before export. | P0 |
| FR-08 | Hybrid AI (BYOK) | Allow direct browser calls to Gemini API using a user-supplied key stored exclusively in `localStorage`, plus full offline/no-key editing and instant demo projects. | P1 |

## 5. Non-Functional Requirements

- **Privacy & Security:** API keys and user documents never leave the browser (except direct HTTPS calls to Google Gemini API when BYOK generation is triggered by the user).
- **Accessibility:** All generated Light and Dark themes enforce WCAG AA (`>= 4.5:1` for normal text).
- **Typography:** Strictly capped at 2 font families (`Inter` for UI/body/headings, `JetBrains Mono` strictly for `coding-lab` code blocks).
- **Maintainability:** Modular TypeScript codebase, Vitest automated unit tests, and GitHub Actions CI/CD.
