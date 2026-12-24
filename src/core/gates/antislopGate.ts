import { GateSummary, QualityIssue, SyncThesisProject } from '../../types/project';

const BANNED_BUZZWORDS = [
  'krusial',
  'holistik',
  'sinergis',
  'seamless',
  'robust',
  'elegan',
  'komprehensif',
  'mendalam',
  'signifikan',
  'revolusioner',
  'transformatif',
  'game-changer',
  'delve',
  'leverage',
  'utilize',
  'synergistic',
  'di era digital',
  'bukan hanya sekadar',
  'tidak bisa dipungkiri',
];

function auditText(text: string, location: string): QualityIssue[] {
  const issues: QualityIssue[] = [];
  if (!text) return issues;

  if (text.includes('\u2014') || text.includes('--')) {
    issues.push({
      id: `slop-dash-${location}-${issues.length}`,
      gate: 'antislop',
      severity: 'error',
      location,
      message: 'Ditemukan em dash atau double hyphen yang memicu pola tulisan generik AI.',
      suggestion: 'Ganti dengan koma, titik, atau tanda kurung biasa.',
    });
  }

  const lower = text.toLowerCase();
  for (const word of BANNED_BUZZWORDS) {
    const pattern = new RegExp(`\\b${word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
    if (pattern.test(lower)) {
      issues.push({
        id: `slop-word-${location}-${word}`,
        gate: 'antislop',
        severity: 'warning',
        location,
        message: `Kata atau frasa klise terdeteksi: "${word}".`,
        suggestion: 'Ganti dengan fakta konkret, angka, atau kata kerja langsung.',
      });
    }
  }

  return issues;
}

export function sanitizeSlopText(text: string): string {
  return text
    .replace(/\s*\u2014\s*/g, ', ')
    .replace(/\s*--\s*/g, ', ')
    .replace(/\bkrusial\b/gi, 'penting')
    .replace(/\bholistik\b/gi, 'menyeluruh')
    .replace(/\bsinergis\b/gi, 'selaras')
    .replace(/\bseamless\b/gi, 'lancar')
    .replace(/\brobust\b/gi, 'kuat')
    .replace(/\bkomprehensif\b/gi, 'lengkap')
    .replace(/\bsignifikan\b/gi, 'nyata');
}

export function runAntislopGate(project: SyncThesisProject): GateSummary {
  const issues: QualityIssue[] = [];

  issues.push(...auditText(project.metadata.title, 'Judul Proyek'));
  issues.push(...auditText(project.metadata.subtitle, 'Subjudul Proyek'));

  for (const sec of project.sections) {
    issues.push(...auditText(sec.title, `Laporan ${sec.code}`));
    issues.push(...auditText(sec.body, `Laporan ${sec.code}`));
    if (sec.bullets) {
      sec.bullets.forEach((b, idx) => {
        issues.push(...auditText(b, `Laporan ${sec.code} poin ${idx + 1}`));
      });
    }
  }

  for (const slide of project.slides) {
    issues.push(...auditText(slide.actionTitle, `Slide ${slide.index}`));
    if (slide.subtitle) {
      issues.push(...auditText(slide.subtitle, `Slide ${slide.index} subjudul`));
    }
    issues.push(...auditText(slide.speakerNotes, `Catatan Pembicara Slide ${slide.index}`));
    if (slide.cards) {
      slide.cards.forEach((c, idx) => {
        issues.push(...auditText(c.title, `Slide ${slide.index} kartu ${idx + 1}`));
        issues.push(...auditText(c.body, `Slide ${slide.index} kartu ${idx + 1}`));
      });
    }
  }

  const errorCount = issues.filter((i) => i.severity === 'error').length;
  const warningCount = issues.filter((i) => i.severity === 'warning').length;
  const score = Math.max(0, 100 - errorCount * 15 - warningCount * 5);

  return {
    gate: 'antislop',
    label: 'Anti-Slop Gate',
    passed: errorCount === 0 && warningCount === 0,
    score,
    issues,
  };
}
