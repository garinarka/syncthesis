# Technical Flowcharts: SyncThesis

## 1. Client-Side OOXML Morph Injection Pipeline

```mermaid
flowchart TD
    S1["Canonical SlideItem[] + Resolved Theme Tokens"] --> S2["Compute 5 Persistent Kinetic Anchors per Slide"]
    S2 --> S3["Run Morph Gate (dx >= 5cm or area delta >= 30% for >= 3 anchors)"]
    S3 --> S4["Build Native Shapes & Custom Cards via PptxGenJS (0 Native Tables)"]
    S4 --> S5["Serialize .pptx ArrayBuffer"]
    S5 --> S6["Open Buffer in JSZip"]
    S6 --> S7["For Slide 2..N: Inject p159:morph (byObject) + p:fade Fallback XML"]
    S7 --> S8["Assign Unique Names to All Non-Morph Shapes (Prevent Text Collisions)"]
    S8 --> S9["Repack Valid .pptx Blob & Trigger Download"]
```

## 2. Single-Source Dual-Engine Compilation

```mermaid
flowchart LR
    Src["Canonical SyncThesisProject"] --> Rep["Report Compiler"]
    Src --> Sld["Slide Compiler"]
    Src --> Scr["Speaker Script Compiler"]

    Rep --> D1[".docx (docx.js)"]
    Rep --> D2[".pdf (A4 Print CSS)"]
    Rep --> D3[".md (Markdown)"]
    Rep --> D4[".tex (LaTeX)"]

    Sld --> P1[".pptx (PptxGenJS + Morph)"]
    Sld --> P2[".pdf (16:9 Print CSS)"]
    Scr --> P3["Presenter Script (.md / .pdf)"]
```
