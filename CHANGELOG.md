# Changelog

Seluruh perubahan penting pada proyek **SyncThesis** dicatat di berkas ini mengikuti format Keep a Changelog dan Conventional Commits.

## [1.0.0] - 2026-12-24

### Added
- Fondasi proyek Vite + React + TypeScript + Tailwind CSS yang dikonfigurasi untuk GitHub Pages (`/syncthesis/`).
- Dokumentasi lengkap di `/docs`: PRD, ARD, Topic-Adaptive Design System, User Flow, Flowchart, Template Spec, ADR-001, dan ADR-002.
- 10 AI workflow skills terkurasi di direktori `/skills`.
- Mesin Tema Adaptif Topik (7 palet WCAG AA) dengan deteksi otomatis topik, ritme Dark/Light/Alternating, dan kustomisasi aksen hex.
- 3 Quality Gates real-time: Anti-Slop Gate, WCAG AA Contrast Gate, dan Morph Transition Gate.
- 5 Preset Laporan Akademik (`academic-id`, `apa7`, `ieee`, `executive`, `coding-lab`) + Custom Section Builder.
- 5 Exporter Client-Side: PPTX native dengan injektor OOXML `p159:morph`, DOCX native, Markdown (`.md`), LaTeX Overleaf (`.tex`), Cetak PDF Vektor A4, dan Naskah Pembicara (`.md`).
- Klien BYOK Gemini API + 2 proyek demo instan (*Eter Coffee* dan *Praktikum Coding BST C++*).
- Rangkaian uji Vitest (`tests/core.test.ts`) dan workflow CI/CD GitHub Pages (`.github/workflows/deploy.yml`).
