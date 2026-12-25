---
name: frontend-craft-audit
description: Audit and polish web applications against modern Chrome web standards, UX edge-state checklists, natural micro-motion rules, keyboard accessibility, and Break UI extreme-data stress tests. Use when building, reviewing, polishing, or auditing any frontend UI, web app, landing page, or interactive dashboard before shipping.
---
# Frontend Craft Audit

A focused pre-ship audit and polish workflow that eliminates generic AI frontend habits and enforces modern web standards, accessible UX, crisp motion, and layout resilience under extreme data.

## Workflow Steps

1. **Enforce Code Minimalism**: Remove dead components and lazy-load heavy client libraries via dynamic `import()`.
2. **Run the 7-Point UX Edge-State Check**: Visible `<label>` on every input, specific error messages, actionable empty states, explicit destructive verbs or Undo toast, upfront validation hints, `>= 36px` icon targets, and inline skeleton/progress states.
3. **Apply the 5 Purposeful Motion Rules**: `ease-out` (`cubic-bezier(0.16, 1, 0.3, 1)`), `200-280ms` duration, `scale(0.96)` press feedback, `40-50ms` mount stagger only, origin-anchored dialogs, and `prefers-reduced-motion` support.
4. **Verify Keyboard & Screen-Reader Accessibility**: Skip-to-content link, `:focus-visible` ring, `Escape` / Arrow keys, semantic ARIA roles.
5. **Run a Break UI Stress Test**: Extreme 180+ char titles, empty arrays, and HTML/LaTeX special characters.
