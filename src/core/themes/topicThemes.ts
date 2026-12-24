import {
  CustomThemeConfig,
  ThemePalette,
  TopicThemeId,
  TopicThemeSpec,
} from '../../types/project';

export const TOPIC_THEMES: Record<TopicThemeId, TopicThemeSpec> = {
  'espresso-terracotta': {
    id: 'espresso-terracotta',
    name: 'Espresso & Terracotta',
    domainLabel: 'Kuliner, F&B, Kopi, UMKM',
    keywords: [
      'kopi',
      'coffee',
      'cafe',
      'kuliner',
      'f&b',
      'umkm',
      'roastery',
      'restoran',
      'eter',
      'bakery',
      'food',
    ],
    radiusOuter: 14,
    radiusInner: 8,
    dark: {
      bg: '#16110E',
      surface: '#231A15',
      surfaceElevated: '#2E221B',
      border: '#3E2F26',
      textPrimary: '#F7F3EE',
      textSecondary: '#C9BCB0',
      accent: '#E07A47',
      accentSoft: '#3A2318',
      accentText: '#16110E',
    },
    light: {
      bg: '#FAF7F2',
      surface: '#FFFFFF',
      surfaceElevated: '#F2EBE1',
      border: '#E4D8C8',
      textPrimary: '#1C1410',
      textSecondary: '#5A4A3F',
      accent: '#B84A1B',
      accentSoft: '#FBECE4',
      accentText: '#FFFFFF',
    },
  },
  'carbon-indigo': {
    id: 'carbon-indigo',
    name: 'Carbon Ink & Electric Indigo',
    domainLabel: 'Informatika, Pemrograman, AI, Sistem',
    keywords: [
      'coding',
      'algoritma',
      'struktur data',
      'c++',
      'python',
      'javascript',
      'typescript',
      'praktikum',
      'software',
      'ai',
      'machine learning',
      'database',
      'jaringan',
      'tree',
      'bst',
      'api',
    ],
    radiusOuter: 12,
    radiusInner: 8,
    dark: {
      bg: '#0E1117',
      surface: '#161B22',
      surfaceElevated: '#1F2630',
      border: '#2E3746',
      textPrimary: '#F0F4F8',
      textSecondary: '#9FB0C3',
      accent: '#7C8CFF',
      accentSoft: '#1D2240',
      accentText: '#0E1117',
    },
    light: {
      bg: '#F8FAFC',
      surface: '#FFFFFF',
      surfaceElevated: '#EFF3F9',
      border: '#D8E1EC',
      textPrimary: '#0F172A',
      textSecondary: '#475569',
      accent: '#3B49DF',
      accentSoft: '#ECEEFE',
      accentText: '#FFFFFF',
    },
  },
  'obsidian-emerald': {
    id: 'obsidian-emerald',
    name: 'Obsidian & Emerald',
    domainLabel: 'Keuangan, Investasi, Lingkungan, ESG',
    keywords: [
      'keuangan',
      'finance',
      'akuntansi',
      'investasi',
      'saham',
      'bank',
      'ekonomi',
      'lingkungan',
      'esg',
      'hijau',
      'pertanian',
    ],
    radiusOuter: 14,
    radiusInner: 8,
    dark: {
      bg: '#0D1512',
      surface: '#14201C',
      surfaceElevated: '#1B2B25',
      border: '#294037',
      textPrimary: '#F1F7F4',
      textSecondary: '#A8BFB5',
      accent: '#34D399',
      accentSoft: '#143328',
      accentText: '#0D1512',
    },
    light: {
      bg: '#F6FAF8',
      surface: '#FFFFFF',
      surfaceElevated: '#EAF3EE',
      border: '#CFE1D7',
      textPrimary: '#0F1F18',
      textSecondary: '#3E574B',
      accent: '#047857',
      accentSoft: '#E3F5EE',
      accentText: '#FFFFFF',
    },
  },
  'slate-cobalt': {
    id: 'slate-cobalt',
    name: 'Deep Slate & Cobalt',
    domainLabel: 'Manajemen, Strategi Korporat, Kebijakan',
    keywords: [
      'manajemen',
      'strategik',
      'bisnis',
      'korporat',
      'kebijakan',
      'pemasaran',
      'organisasi',
      'operasional',
      'swot',
      'porter',
    ],
    radiusOuter: 12,
    radiusInner: 8,
    dark: {
      bg: '#0F141D',
      surface: '#171F2C',
      surfaceElevated: '#202B3D',
      border: '#30405A',
      textPrimary: '#F4F7FB',
      textSecondary: '#AAB8CC',
      accent: '#60A5FA',
      accentSoft: '#192A44',
      accentText: '#0F141D',
    },
    light: {
      bg: '#F7F9FC',
      surface: '#FFFFFF',
      surfaceElevated: '#EDF2F8',
      border: '#D5DFEC',
      textPrimary: '#111827',
      textSecondary: '#4B5563',
      accent: '#1D4ED8',
      accentSoft: '#E8F0FE',
      accentText: '#FFFFFF',
    },
  },
  'charcoal-teal': {
    id: 'charcoal-teal',
    name: 'Charcoal & Clinical Teal',
    domainLabel: 'Kesehatan, Medis, Bioteknologi, Psikologi',
    keywords: [
      'kesehatan',
      'medis',
      'klinis',
      'rumah sakit',
      'farmasi',
      'biologi',
      'psikologi',
      'nutrisi',
      'gizi',
      'health',
    ],
    radiusOuter: 14,
    radiusInner: 8,
    dark: {
      bg: '#0D1618',
      surface: '#142226',
      surfaceElevated: '#1C2E33',
      border: '#2B454C',
      textPrimary: '#F0F8F9',
      textSecondary: '#A4BFC4',
      accent: '#2DD4BF',
      accentSoft: '#133236',
      accentText: '#0D1618',
    },
    light: {
      bg: '#F5FAFA',
      surface: '#FFFFFF',
      surfaceElevated: '#E8F3F3',
      border: '#CCE0E1',
      textPrimary: '#0E1F22',
      textSecondary: '#3E595E',
      accent: '#0F766E',
      accentSoft: '#E2F5F3',
      accentText: '#FFFFFF',
    },
  },
  'graphite-amber': {
    id: 'graphite-amber',
    name: 'Graphite & Industrial Amber',
    domainLabel: 'Teknik, Manufaktur, Energi, Arsitektur',
    keywords: [
      'teknik',
      'mesin',
      'sipil',
      'elektro',
      'energi',
      'manufaktur',
      'arsitektur',
      'konstruksi',
      'iot',
      'robotika',
    ],
    radiusOuter: 10,
    radiusInner: 6,
    dark: {
      bg: '#141413',
      surface: '#1E1D1B',
      surfaceElevated: '#282623',
      border: '#3C3934',
      textPrimary: '#F7F5F0',
      textSecondary: '#BDB8AE',
      accent: '#F59E0B',
      accentSoft: '#352811',
      accentText: '#141413',
    },
    light: {
      bg: '#FAF9F6',
      surface: '#FFFFFF',
      surfaceElevated: '#F1EFE9',
      border: '#DDD9CE',
      textPrimary: '#191815',
      textSecondary: '#57534E',
      accent: '#B45309',
      accentSoft: '#FEF3DC',
      accentText: '#FFFFFF',
    },
  },
  'ink-crimson': {
    id: 'ink-crimson',
    name: 'Ink & Editorial Crimson',
    domainLabel: 'Hukum, Sosial, Humaniora, Sejarah',
    keywords: [
      'hukum',
      'politik',
      'sejarah',
      'sosial',
      'humaniora',
      'komunikasi',
      'sastra',
      'pendidikan',
      'filsafat',
      'reformasi',
    ],
    radiusOuter: 12,
    radiusInner: 8,
    dark: {
      bg: '#161114',
      surface: '#221A1F',
      surfaceElevated: '#2E232A',
      border: '#44343E',
      textPrimary: '#F8F3F5',
      textSecondary: '#C7B6BF',
      accent: '#F4728A',
      accentSoft: '#3B1C26',
      accentText: '#161114',
    },
    light: {
      bg: '#FBF8F9',
      surface: '#FFFFFF',
      surfaceElevated: '#F4ECEF',
      border: '#E4D4DA',
      textPrimary: '#1D1216',
      textSecondary: '#5B454E',
      accent: '#BE123C',
      accentSoft: '#FDECEF',
      accentText: '#FFFFFF',
    },
  },
};

export function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const cleaned = hex.replace('#', '').trim();
  if (!/^[0-9a-fA-F]{6}$/.test(cleaned)) {
    return null;
  }
  const num = parseInt(cleaned, 16);
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
}

export function relativeLuminance(hex: string): number {
  const rgb = hexToRgb(hex);
  if (!rgb) return 0;
  const toLinear = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return (
    0.2126 * toLinear(rgb.r) +
    0.7152 * toLinear(rgb.g) +
    0.0722 * toLinear(rgb.b)
  );
}

export function contrastRatio(hexA: string, hexB: string): number {
  const lumA = relativeLuminance(hexA);
  const lumB = relativeLuminance(hexB);
  const lighter = Math.max(lumA, lumB);
  const darker = Math.min(lumA, lumB);
  return Number(((lighter + 0.05) / (darker + 0.05)).toFixed(2));
}

export function pickReadableText(bgHex: string): string {
  const whiteContrast = contrastRatio(bgHex, '#FFFFFF');
  const darkContrast = contrastRatio(bgHex, '#111111');
  return whiteContrast >= darkContrast ? '#FFFFFF' : '#111111';
}

export function detectTopicTheme(topicText: string): TopicThemeId {
  const normalized = topicText.toLowerCase();
  let bestId: TopicThemeId = 'slate-cobalt';
  let bestScore = 0;

  for (const spec of Object.values(TOPIC_THEMES)) {
    let score = 0;
    for (const kw of spec.keywords) {
      if (normalized.includes(kw)) {
        score += kw.length > 5 ? 2 : 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestId = spec.id;
    }
  }

  return bestId;
}

export function resolveActiveTheme(config: CustomThemeConfig): TopicThemeSpec {
  const base = TOPIC_THEMES[config.themeId] ?? TOPIC_THEMES['slate-cobalt'];
  const radiusOuter = Math.max(4, Math.min(24, config.radiusOuter || base.radiusOuter));
  const radiusInner = Math.max(4, radiusOuter - 6);

  if (!config.customAccentHex || !hexToRgb(config.customAccentHex)) {
    return {
      ...base,
      radiusOuter,
      radiusInner,
    };
  }

  const customHex = config.customAccentHex.startsWith('#')
    ? config.customAccentHex.toUpperCase()
    : `#${config.customAccentHex.toUpperCase()}`;

  const overridePalette = (palette: ThemePalette): ThemePalette => ({
    ...palette,
    accent: customHex,
    accentText: pickReadableText(customHex),
  });

  return {
    ...base,
    radiusOuter,
    radiusInner,
    dark: overridePalette(base.dark),
    light: overridePalette(base.light),
  };
}
