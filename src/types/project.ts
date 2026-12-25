export type ReportPresetId =
  | 'academic-id'
  | 'apa7'
  | 'ieee'
  | 'executive'
  | 'coding-lab';

export type TopicThemeId =
  | 'espresso-terracotta'
  | 'carbon-indigo'
  | 'obsidian-emerald'
  | 'slate-cobalt'
  | 'charcoal-teal'
  | 'graphite-amber'
  | 'ink-crimson';

export type SlideRhythmMode = 'alternating' | 'dark' | 'light';

export type SlideLayoutKind =
  | 'cover'
  | 'kpi-strip'
  | 'split-cards'
  | 'comparison-grid'
  | 'quadrant-2x2'
  | 'code-walkthrough'
  | 'timeline'
  | 'closing';

export interface ThemePalette {
  bg: string;
  surface: string;
  surfaceElevated: string;
  border: string;
  textPrimary: string;
  textSecondary: string;
  accent: string;
  accentSoft: string;
  accentText: string;
}

export interface TopicThemeSpec {
  id: TopicThemeId;
  name: string;
  domainLabel: string;
  keywords: string[];
  radiusOuter: number;
  radiusInner: number;
  dark: ThemePalette;
  light: ThemePalette;
}

export interface CustomThemeConfig {
  themeId: TopicThemeId;
  autoDetect: boolean;
  rhythm: SlideRhythmMode;
  customAccentHex?: string;
  fontHeading: string;
  fontBody: string;
  fontMono: string;
  radiusOuter: number;
}

export interface CodeBlockItem {
  id: string;
  filename: string;
  language: string;
  code: string;
  sampleInput?: string;
  sampleOutput?: string;
  timeComplexity?: string;
  spaceComplexity?: string;
}

export interface ReportSection {
  id: string;
  code: string;
  title: string;
  body: string;
  bullets?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
  codeBlocks?: CodeBlockItem[];
  citations?: string[];
}

export interface SlideMetric {
  label: string;
  value: string;
  detail: string;
}

export interface SlideCard {
  title: string;
  body: string;
  tag?: string;
}

export interface SlideItem {
  id: string;
  index: number;
  layout: SlideLayoutKind;
  themeSurface: 'dark' | 'light';
  actionTitle: string;
  subtitle?: string;
  kicker?: string;
  metrics?: SlideMetric[];
  cards?: SlideCard[];
  codeSnippet?: CodeBlockItem;
  speakerNotes: string;
  morphAnchors: string[];
  manuallyEdited?: boolean;
  sourceSectionId?: string;
}

export interface ReferenceItem {
  id: string;
  author: string;
  year: string;
  title: string;
  source: string;
  url?: string;
}

export interface AuthorMeta {
  name: string;
  studentId: string;
  role?: string;
}

export interface ProjectMetadata {
  title: string;
  subtitle: string;
  topic: string;
  course: string;
  institution: string;
  date: string;
  brandLabel: string;
  authors: AuthorMeta[];
}

export interface SyncThesisProject {
  id: string;
  presetId: ReportPresetId;
  metadata: ProjectMetadata;
  theme: CustomThemeConfig;
  sections: ReportSection[];
  slides: SlideItem[];
  references: ReferenceItem[];
  updatedAt: string;
}

export interface QualityIssue {
  id: string;
  gate: 'antislop' | 'wcag' | 'morph';
  severity: 'error' | 'warning';
  location: string;
  message: string;
  suggestion?: string;
}

export interface GateSummary {
  gate: 'antislop' | 'wcag' | 'morph';
  label: string;
  passed: boolean;
  score: number;
  issues: QualityIssue[];
}
