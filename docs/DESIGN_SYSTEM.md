# Design System Specification: SyncThesis

SyncThesis implements a **Topic-Adaptive Design System** grounded in `gemini-frontend-design`, `ui-ux-pro-max`, and `wcag-theme-guardian`. Rather than forcing every presentation into one generic template, the default palette adapts to the subject matter while remaining fully customizable by the user.

## 1. Topic-Adaptive Domain Presets

| Domain Key | Trigger Keywords | Dark Canvas | Light Canvas | Accent (Light) | Accent (Dark) |
|---|---|---|---|---|---|
| `coffee-culinary` | kopi, coffee, cafe, kuliner, food, resto | `#16110F` | `#F7F4EF` | `#B83B14` | `#EE6C3B` |
| `software-coding` | coding, algoritma, web, software, ai, c++, python, sql | `#0F1117` | `#F5F7FA` | `#3730A3` | `#818CF8` |
| `finance-business` | keuangan, bisnis, fintech, ekonomi, akuntansi, strategi | `#0E1513` | `#F4F7F5` | `#166534` | `#34D399` |
| `health-science` | kesehatan, medis, biologi, farmasi, klinik | `#0D151A` | `#F3F8FA` | `#0F766E` | `#2DD4BF` |
| `law-policy` | hukum, regulasi, kebijakan, pemerintahan, pidana | `#151114` | `#F8F5F6` | `#881337` | `#FB7185` |
| `sustainability-agri` | lingkungan, pertanian, energi, iklim, hijau | `#111712` | `#F5F7F2` | `#3F6212` | `#A3E635` |
| `academic-general` | fallback default | `#111318` | `#F6F7F9` | `#1D4ED8` | `#60A5FA` |

## 2. Typography Discipline (Strict 2-Family, 3-Size Scale)

- **Primary Sans (`Inter`):** Used across UI, slide titles, body text, and KPI figures (`font-variant-numeric: tabular-nums`).
- **Code Monospace (`JetBrains Mono`):** Used exclusively inside `coding-lab` code blocks and terminal output panels.
- **Slide Body Scale:**
  - Action Title (`H1`): `24pt` Bold (Cover Hero: `40pt-44pt` Bold).
  - Section / Card Heading (`H2`): `13.5pt-14pt` SemiBold/Bold.
  - Body Text (`Body`): `11.5pt-12pt` Regular (uniform across paragraphs and lists).
  - Caption / Meta / Source (`Sm`): `9.5pt-10pt` Regular.

## 3. Concentric Border-Radius System

To eliminate boxy, rigid shapes while keeping nested elements optically harmonious:
- Outer Card / Stage Panel: `R_CARD = 14px` (`0.18 in` in 16:9 PPTX)
- Inner Card / Photo / Comparison Header: `R_INNER = 10px` (`0.12 in` in 16:9 PPTX)
- Accent Bar / Pill Indicator: `full` (`min(w, h) / 2`)

## 4. WCAG AA Accessibility Floor

- Normal text contrast ratio: `>= 4.5:1`
- Large text & UI accent contrast ratio: `>= 3.0:1`
- Alternating Dark (Odd Slides) / Light (Even Slides) rhythm maintains distinct surface tokens (`bg`, `surface`, `card`, `border`, `textPrimary`, `textMuted`, `accent`, `positive`, `negative`) on every slide.
