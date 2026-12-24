# User Flow Specification: SyncThesis

## End-to-End Studio Journey

```mermaid
flowchart LR
    A["1. Start / Load Demo or New Brief"] --> B["2. Enter Topic, Rubric, Data & Authors"]
    B --> C["3. Auto-Detect Topic Theme (or Customize Palette & Rhythm)"]
    C --> D{"4. Generation Mode"}
    D -->|"BYOK Gemini API"| E["AI Drafts Synced Report + Slides + Script"]
    D -->|"Offline / Manual"| F["Edit Sections & Slides Directly in Studio"]
    E --> G["5. Review Live A4 Report & 16:9 Slide Canvas"]
    F --> G
    G --> H["6. Verify Real-Time Quality Gates (Anti-Slop, WCAG AA, Morph)"]
    H -->|"Fix Warnings"| G
    H -->|"All PASS"| I["7. One-Click Export (.pptx Morph, .docx, .pdf, .md, .tex)"]
```

## Key User Flows

1. **Instant Exploration (Zero API Key):** User opens SyncThesis on GitHub Pages, switches between built-in demos (*Eter Coffee Strategic Management* and *Data Structures Coding Lab*), tests topic-adaptive theme switching, and exports `.pptx` + `.docx` immediately.
2. **Custom Academic Deadline Workflow:** User pastes lecturer instructions/rubric, picks a report preset (`academic-id`, `apa7`, `ieee`, `executive`, or `coding-lab`), adds or reorders custom sections, optionally runs BYOK Gemini generation, checks the Quality Gates bar, and downloads both the Word/PDF report and Morph PowerPoint deck.
3. **Theme Customization Workflow:** SyncThesis selects a default palette from the project topic (e.g., Espresso & Terracotta for coffee topics). The user can override the domain preset, enter a custom accent hex (validated live against WCAG AA), toggle Dark/Light rhythm (`Alternating`, `Dark`, `Light`), and adjust corner radius.
