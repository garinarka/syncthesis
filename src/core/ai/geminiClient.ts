import { ReportPresetId, SyncThesisProject } from '../../types/project';
import { sanitizeSlopText } from '../gates/antislopGate';
import { buildSectionsFromPreset, syncSlidesFromSections } from '../templates/reportPresets';
import { detectTopicTheme } from '../themes/topicThemes';

const STORAGE_KEY = 'syncthesis_gemini_api_key';

export function getSavedGeminiKey(): string {
  try {
    return localStorage.getItem(STORAGE_KEY) || '';
  } catch {
    return '';
  }
}

export function saveGeminiKey(key: string): void {
  try {
    if (!key.trim()) {
      localStorage.removeItem(STORAGE_KEY);
    } else {
      localStorage.setItem(STORAGE_KEY, key.trim());
    }
  } catch {
    // Ignore storage errors in restricted contexts.
  }
}

export interface GenerateProjectRequest {
  apiKey: string;
  topic: string;
  course: string;
  institution: string;
  presetId: ReportPresetId;
  notes: string;
}

export async function generateProjectWithGemini(
  req: GenerateProjectRequest
): Promise<SyncThesisProject> {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(req.apiKey)}`;

  const systemPrompt = [
    'Kamu adalah asisten penyusun laporan akademik dan slide presentasi.',
    'Hasilkan JSON valid tanpa markdown fence.',
    'Tulis dengan bahasa padat, faktual, tanpa em dash, tanpa double hyphen, dan tanpa kata klise seperti krusial, holistik, sinergis, seamless, robust, komprehensif.',
    'Format JSON: { "title": string, "subtitle": string, "brandLabel": string, "sections": [{ "code": string, "title": string, "body": string, "bullets": string[] }], "slides": [{ "actionTitle": string, "subtitle": string, "cards": [{ "title": string, "body": string }], "speakerNotes": string }] }',
  ].join('\n');

  const userPrompt = [
    `Topik: ${req.topic}`,
    `Mata Kuliah: ${req.course}`,
    `Institusi: ${req.institution}`,
    `Format Laporan: ${req.presetId}`,
    `Bahan / Catatan:\n${req.notes}`,
  ].join('\n');

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [
        {
          role: 'user',
          parts: [{ text: `${systemPrompt}\n\n${userPrompt}` }],
        },
      ],
      generationConfig: {
        temperature: 0.4,
        responseMimeType: 'application/json',
      },
    }),
  });

  if (!response.ok) {
    throw new Error(`Permintaan gagal (HTTP ${response.status}). Periksa kembali kunci API Anda.`);
  }

  const payload = (await response.json()) as {
    candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
  };
  const rawText = payload.candidates?.[0]?.content?.parts?.[0]?.text || '';
  const parsed = JSON.parse(rawText) as {
    title?: string;
    subtitle?: string;
    brandLabel?: string;
    sections?: Array<{
      code?: string;
      title?: string;
      body?: string;
      bullets?: string[];
    }>;
    slides?: Array<{
      actionTitle?: string;
      subtitle?: string;
      cards?: Array<{ title: string; body: string }>;
      speakerNotes?: string;
    }>;
  };

  const detectedTheme = detectTopicTheme(`${req.topic} ${req.course}`);
  const title = sanitizeSlopText(parsed.title || req.topic);
  const subtitle = sanitizeSlopText(parsed.subtitle || `Ringkasan terstruktur untuk ${req.course}`);

  const sections =
    parsed.sections && parsed.sections.length > 0
      ? parsed.sections.map((s, idx) => ({
          id: `sec-ai-${idx + 1}`,
          code: s.code || `${idx + 1}.`,
          title: sanitizeSlopText(s.title || `Bagian ${idx + 1}`),
          body: sanitizeSlopText(s.body || ''),
          bullets: (s.bullets || []).map(sanitizeSlopText),
        }))
      : buildSectionsFromPreset(req.presetId);

  const slides =
    parsed.slides && parsed.slides.length > 0
      ? [
          {
            id: 'slide-cover',
            index: 1,
            layout: 'cover' as const,
            themeSurface: 'dark' as const,
            actionTitle: title,
            subtitle,
            kicker: req.course,
            speakerNotes: `Pembukaan presentasi ${title}.`,
            morphAnchors: ['!!brand_wordmark', '!!accent_rail', '!!page_counter'],
          },
          ...parsed.slides.map((sl, idx) => ({
            id: `slide-ai-${idx + 2}`,
            index: idx + 2,
            layout: 'split-cards' as const,
            themeSurface: (idx % 2 === 0 ? 'light' : 'dark') as 'dark' | 'light',
            actionTitle: sanitizeSlopText(sl.actionTitle || `Poin ${idx + 1}`),
            subtitle: sanitizeSlopText(sl.subtitle || ''),
            cards: (sl.cards || []).map((c) => ({
              title: sanitizeSlopText(c.title),
              body: sanitizeSlopText(c.body),
            })),
            speakerNotes: sanitizeSlopText(sl.speakerNotes || ''),
            morphAnchors: ['!!brand_wordmark', '!!accent_rail', '!!page_counter'],
          })),
        ]
      : syncSlidesFromSections(sections, title, subtitle, 'alternating');

  return {
    id: `proj-${Date.now()}`,
    presetId: req.presetId,
    metadata: {
      title,
      subtitle,
      topic: req.topic,
      course: req.course,
      institution: req.institution,
      date: new Date().toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }),
      brandLabel: parsed.brandLabel || 'syncthesis',
      authors: [{ name: 'Tim Penyusun', studentId: '00.00.0000' }],
    },
    theme: {
      themeId: detectedTheme,
      autoDetect: true,
      rhythm: 'alternating',
      fontHeading: 'Segoe UI',
      fontBody: 'Segoe UI',
      fontMono: 'Consolas',
      radiusOuter: 10,
    },
    sections,
    slides,
    references: [],
    updatedAt: new Date().toISOString(),
  };
}
