---
name: pptx-morph
description: Build genuine PowerPoint Morph transitions using persistent named kinetic anchors and OOXML p159:morph injection.
---
# PPTX Morph

- Inject `p159:morph` (`option="byObject"`) with `p:fade` fallback on target slides 2..N.
- Pair persistent kinetic anchors (`morph_stage_panel`, `morph_accent_bar`, `morph_frame_rail`, `morph_brand_dot`, `morph_progress_bar`) across consecutive slides.
- Assign unique names to all non-morph shapes to prevent accidental cross-slide text collisions.
- Validate every transition pair (`>= 3` anchors moving `>= 5 cm` or scaling `>= 30%`).
