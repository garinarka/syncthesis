# Architecture Reference Document (ARD): SyncThesis

## 1. Architectural Overview

SyncThesis uses a **Zero-Backend, Client-Side Dual-Engine Architecture** designed for static hosting on GitHub Pages. All state management, AI prompt assembly, quality auditing, OOXML manipulation, and document compilation execute inside the user's browser.

```mermaid
flowchart TB
    User["User Input (Brief, Rubric, Data, Code, Photos)"] --> State["Canonical Project State (TypeScript Store)"]
    AI["BYOK Gemini API Client (Optional)"] <--> State
    Theme["Topic-Adaptive Theme Engine (WCAG AA Validator)"] --> State

    State --> Gates["Real-Time Quality Gates (Anti-Slop, WCAG AA, Morph Gate)"]
    State --> SlideEngine["Presentation Engine (16:9 Canvas + PptxGenJS)"]
    State --> ReportEngine["Academic Report Engine (5 Presets + Custom Builder)"]

    SlideEngine --> MorphPost["JSZip OOXML Morph Injector (p159:morph + Unique Names)"]
    MorphPost --> OutPPTX["Output: .pptx (Native Editable + Morph)"]
    SlideEngine --> OutSlidePDF["Output: 16:9 Slides .pdf & Presenter Script"]

    ReportEngine --> OutDOCX["Output: .docx (Native Word via docx.js)"]
    ReportEngine --> OutPDF["Output: A4 Report .pdf (Vector Print)"]
    ReportEngine --> OutMD["Output: .md (Clean Markdown)"]
    ReportEngine --> OutTEX["Output: .tex (Overleaf-Ready LaTeX)"]
```

## 2. Layer Responsibilities

### 2.1 Canonical State Layer (`src/types/project.ts`)
A single typed JSON document (`SyncThesisProject`) acts as the source of truth for both deliverables:
- `meta`: title, subtitle, topic, course, institution, authors (name + NIM/ID), date.
- `theme`: resolved domain preset, custom accent override, rhythm (`alternating` | `dark` | `light`), corner radius (`0` to `20px`).
- `report`: active preset (`academic-id`, `apa7`, `ieee`, `executive`, `coding-lab`), custom margin/spacing rules, ordered `ReportSection[]` (supporting paragraphs, bullet points, key-value specs, comparison tables, code blocks with language/output/complexity, and citations).
- `slides`: ordered `SlideItem[]` (cover, split, kpi, comparison, matrix, quadrant, code, closing), layout type, concise title, structured blocks, and `speakerNotes`.

### 2.2 Topic-Adaptive Design System (`src/core/themes/topicThemes.ts`)
- Maps project topic keywords (or AI-detected domain tags) to curated real-world palettes:
  - `coffee-culinary` (Espresso & Terracotta)
  - `software-coding` (Carbon Ink & Electric Indigo)
  - `finance-business` (Obsidian Slate & Forest Emerald)
  - `health-science` (Clinical Navy & Teal)
  - `law-policy` (Charcoal & Deep Burgundy)
  - `sustainability-agri` (Deep Forest & Warm Ochre)
  - `academic-general` (Academic Ink & Cobalt)
- Runs luminance calculation (`relativeLuminance` + `contrastRatio`) whenever the user picks a custom accent hex, automatically adjusting Dark-surface accent luminance to maintain WCAG AA compliance (`>= 4.5:1`).

### 2.3 Quality Gate Layer (`src/core/gates/`)
1. **`antislopGate.ts`**: Scans all report sections, slide copy, and speaker notes for em dashes (`—`), double hyphens (`--`), banned AI buzzwords, and overly dense slide word counts (`> 140` words).
2. **`wcagGate.ts`**: Verifies contrast ratio for primary text, muted text, and accent colors on both Dark and Light surfaces.
3. **`morphGate.ts`**: Computes Euclidean displacement (`cm`) and area delta (`%`) of persistent kinetic anchor shapes (`morph_stage_panel`, `morph_accent_bar`, `morph_frame_rail`, `morph_brand_dot`, `morph_progress_bar`) between every consecutive slide pair `(i, i+1)`. Passes only when `>= 3` anchors move `>= 5.0 cm` or scale `>= 30%`.

### 2.4 Client-Side Export Engines (`src/core/exporters/`)
- **`pptxExporter.ts`**:
  - Builds every slide using `PptxGenJS` with custom rounded shapes and hairline dividers (zero native PowerPoint tables, eliminating default blue theme overrides).
  - Unpacks the generated `.pptx` zip buffer via `JSZip`, injects the `<mc:AlternateContent>` block carrying `<p159:morph option="byObject"/>` with `<p:fade/>` fallback into `ppt/slides/slide2.xml` through `slideN.xml`, and assigns deterministic unique shape names to all non-morph shapes.
- **`docxExporter.ts`**: Generates native `.docx` files via `docx` with preset-specific margins (e.g., 4-4-3-3 cm for `academic-id`, 2.54 cm for `apa7`), running headers, styled tables without vertical borders for APA, and shaded monospace blocks for `coding-lab`.
- **`markdownExporter.ts`** & **`latexExporter.ts`**: Deterministic serializers producing clean `.md` and Overleaf-ready `.tex` (including `listings` code blocks and `\documentclass[conference]{IEEEtran}` for IEEE).
- **`pdfPrintExporter.ts`**: Opens a clean, isolated print document with `@page` A4 (report) or landscape 16:9 (slides) rules for crisp vector PDF output.

## 3. Security & Privacy Model (BYOK)

- Zero server-side storage or telemetry.
- Gemini API keys are stored only in `window.localStorage` under `syncthesis_gemini_key` and sent directly over HTTPS to `generativelanguage.googleapis.com`.
- Users can clear their key at any time or operate fully offline using manual editing, JSON import/export, and built-in templates.
