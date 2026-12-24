import { GateSummary, QualityIssue, SyncThesisProject } from '../../types/project';
import { contrastRatio, resolveActiveTheme } from '../themes/topicThemes';

const MIN_NORMAL_TEXT = 4.5;
const MIN_LARGE_ACCENT = 3.0;

export function runWcagGate(project: SyncThesisProject): GateSummary {
  const theme = resolveActiveTheme(project.theme);
  const issues: QualityIssue[] = [];

  const checks: Array<{
    surface: string;
    fg: string;
    bg: string;
    min: number;
    label: string;
  }> = [
    {
      surface: 'Dark Theme',
      fg: theme.dark.textPrimary,
      bg: theme.dark.bg,
      min: MIN_NORMAL_TEXT,
      label: 'Teks Utama vs Latar Gelap',
    },
    {
      surface: 'Dark Theme',
      fg: theme.dark.textSecondary,
      bg: theme.dark.surface,
      min: MIN_NORMAL_TEXT,
      label: 'Teks Sekunder vs Kartu Gelap',
    },
    {
      surface: 'Dark Theme',
      fg: theme.dark.accent,
      bg: theme.dark.bg,
      min: MIN_LARGE_ACCENT,
      label: 'Aksen vs Latar Gelap',
    },
    {
      surface: 'Dark Theme',
      fg: theme.dark.accentText,
      bg: theme.dark.accent,
      min: MIN_NORMAL_TEXT,
      label: 'Teks Tombol Aksen Gelap',
    },
    {
      surface: 'Light Theme',
      fg: theme.light.textPrimary,
      bg: theme.light.bg,
      min: MIN_NORMAL_TEXT,
      label: 'Teks Utama vs Latar Terang',
    },
    {
      surface: 'Light Theme',
      fg: theme.light.textSecondary,
      bg: theme.light.surface,
      min: MIN_NORMAL_TEXT,
      label: 'Teks Sekunder vs Kartu Terang',
    },
    {
      surface: 'Light Theme',
      fg: theme.light.accent,
      bg: theme.light.bg,
      min: MIN_LARGE_ACCENT,
      label: 'Aksen vs Latar Terang',
    },
    {
      surface: 'Light Theme',
      fg: theme.light.accentText,
      bg: theme.light.accent,
      min: MIN_NORMAL_TEXT,
      label: 'Teks Tombol Aksen Terang',
    },
  ];

  for (const check of checks) {
    const ratio = contrastRatio(check.fg, check.bg);
    if (ratio < check.min) {
      issues.push({
        id: `wcag-${check.surface}-${check.label}`,
        gate: 'wcag',
        severity: ratio < 3.0 ? 'error' : 'warning',
        location: `${check.surface} (${check.label})`,
        message: `Rasio kontras ${ratio}:1 berada di bawah batas WCAG AA (${check.min}:1).`,
        suggestion: 'Gunakan warna aksen lebih gelap pada tema terang atau lebih terang pada tema gelap.',
      });
    }
  }

  const score = Math.max(0, Math.round(((checks.length - issues.length) / checks.length) * 100));

  return {
    gate: 'wcag',
    label: 'WCAG AA Contrast',
    passed: issues.length === 0,
    score,
    issues,
  };
}
