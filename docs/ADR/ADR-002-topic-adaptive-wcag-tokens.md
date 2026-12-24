# ADR-002: Topic-Adaptive Design System with WCAG AA Enforcement

- **Status:** Accepted
- **Date:** 2026-12-24

## Context

Users presenting diverse topics (such as a coffee shop case study vs. a C++ data structures lab) want slides whose color system feels native to the topic rather than looking like a recycled generic template, while retaining the ability to customize colors freely without breaking readability.

## Decision

Build a deterministic Topic-Adaptive Theme Engine (`src/core/themes/topicThemes.ts`) that inspects project topic keywords to select a curated domain palette with separate Dark and Light surface tokens. Whenever the user supplies a custom accent hex, compute relative luminance and enforce WCAG AA contrast (`>= 4.5:1` body, `>= 3.0:1` large display/UI), reporting live contrast status in the Quality Gates bar.

## Consequences

- Presentations immediately match the visual character of their domain by default.
- Users retain full customization without risking unreadable text on alternating Dark/Light slides.
