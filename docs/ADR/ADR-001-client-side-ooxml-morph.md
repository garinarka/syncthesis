# ADR-001: Client-Side OOXML Morph Injection vs. Python Backend

- **Status:** Accepted
- **Date:** 2026-12-24

## Context

GitHub Pages serves static assets only and cannot run a Python (`python-pptx`) server. Hosting a separate free-tier Python backend introduces cold starts (30-60 seconds), operational maintenance, and privacy concerns when users upload private coursework.

## Decision

Generate native `.pptx` files directly in the browser using `PptxGenJS` for shapes, text, and charts, followed by a client-side `JSZip` OOXML post-processor that injects `<mc:AlternateContent><mc:Choice Requires="p159"><p159:morph option="byObject"/>` with a `<p:fade/>` fallback on slides 2..N and enforces unique names on all non-morph shapes. Avoid `slide.addTable()` completely in favor of custom rounded-rectangle components to prevent PowerPoint/Google Slides default blue table style overrides.

## Consequences

- Zero hosting cost and instant generation with zero cold starts.
- Full data privacy (files stay in the browser).
- Morph transitions work natively in PowerPoint 2019/365, Keynote, and WPS, while gracefully falling back to fade in older viewers.
