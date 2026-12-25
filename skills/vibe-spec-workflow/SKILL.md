---
name: vibe-spec-workflow
description: Execute software and web app builds using a disciplined 4-step engineering workflow: PRD with explicit Goals and Non-Goals, token-locked DESIGN.md before UI coding, minimal focused implementation, and automated unit plus Break UI verification before git push. Use when starting a new app, adding a major feature, or refactoring a repository.
---
# Vibe Spec Workflow

A disciplined 4-stage engineering workflow that prevents scope drift, generic AI layouts, bloated code, and untested pushes.

## Workflow Steps

1. **Tight PRD**: Define concrete Goals, explicit Non-Goals, and measurable Acceptance Criteria before coding.
2. **Token-Locked `DESIGN.md`**: Lock color palette, typography scale, motion timings, and accessibility contract before editing UI.
3. **Minimal Implementation & Atomic Commits**: Write only what the spec requires and commit with Conventional Commits.
4. **Automated Verification & Break UI Stress Tests**: Run `typecheck`, `test`, and `build` before every push.
