import { GateSummary, QualityIssue, SyncThesisProject } from '../../types/project';

const REQUIRED_ANCHORS = ['!!brand_wordmark', '!!accent_rail', '!!page_counter'];

export function runMorphGate(project: SyncThesisProject): GateSummary {
  const issues: QualityIssue[] = [];

  if (project.slides.length < 2) {
    issues.push({
      id: 'morph-min-slides',
      gate: 'morph',
      severity: 'warning',
      location: 'Struktur Deck',
      message: 'Transisi Morph membutuhkan minimal 2 slide berurutan.',
      suggestion: 'Tambahkan minimal 1 slide konten setelah cover.',
    });
  }

  for (const slide of project.slides) {
    const missing = REQUIRED_ANCHORS.filter((anchor) => !slide.morphAnchors.includes(anchor));
    if (missing.length > 0) {
      issues.push({
        id: `morph-anchors-${slide.id}`,
        gate: 'morph',
        severity: 'error',
        location: `Slide ${slide.index}`,
        message: `Anchor Morph wajib belum lengkap: ${missing.join(', ')}.`,
        suggestion: 'Pastikan setiap slide membawa anchor !!brand_wordmark, !!accent_rail, dan !!page_counter.',
      });
    }

    if (slide.actionTitle.trim().length > 88) {
      issues.push({
        id: `morph-title-len-${slide.id}`,
        gate: 'morph',
        severity: 'warning',
        location: `Slide ${slide.index}`,
        message: `Action title terlalu panjang (${slide.actionTitle.length} karakter), berisiko membungkus ke 3 baris.`,
        suggestion: 'Ringkas judul menjadi maksimal 80 karakter agar header tetap bersih.',
      });
    }
  }

  const totalChecks = Math.max(1, project.slides.length);
  const errorSlides = issues.filter((i) => i.severity === 'error').length;
  const warningSlides = issues.filter((i) => i.severity === 'warning').length;
  const score = Math.max(0, Math.round(100 - (errorSlides / totalChecks) * 50 - warningSlides * 5));

  return {
    gate: 'morph',
    label: 'Morph Transition Gate',
    passed: errorSlides === 0,
    score,
    issues,
  };
}
