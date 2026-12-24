import { Code2, KeyRound, Palette, Plus, SlidersHorizontal, Sparkles, Trash2 } from 'lucide-react';
import { useState } from 'react';
import {
  generateProjectWithGemini,
  getSavedGeminiKey,
  saveGeminiKey,
} from '../core/ai/geminiClient';
import { REPORT_PRESETS, createCustomSection } from '../core/templates/reportPresets';
import {
  TOPIC_THEMES,
  contrastRatio,
  detectTopicTheme,
  resolveActiveTheme,
} from '../core/themes/topicThemes';
import {
  ReportPresetId,
  ReportSection,
  SlideRhythmMode,
  SyncThesisProject,
  TopicThemeId,
} from '../types/project';

interface WorkspaceSidebarProps {
  project: SyncThesisProject;
  onChangeProject: (next: SyncThesisProject) => void;
  onApplyPreset: (presetId: ReportPresetId) => void;
}

type SidebarTab = 'content' | 'theme' | 'ai';

export function WorkspaceSidebar({
  project,
  onChangeProject,
  onApplyPreset,
}: WorkspaceSidebarProps) {
  const [activeTab, setActiveTab] = useState<SidebarTab>('content');
  const [apiKey, setApiKey] = useState<string>(() => getSavedGeminiKey());
  const [aiNotes, setAiNotes] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState('');

  const resolvedTheme = resolveActiveTheme(project.theme);
  const accentDarkRatio = contrastRatio(resolvedTheme.dark.accent, resolvedTheme.dark.bg);
  const accentLightRatio = contrastRatio(resolvedTheme.light.accent, resolvedTheme.light.bg);

  const updateMetadata = (patch: Partial<SyncThesisProject['metadata']>) => {
    const nextMeta = { ...project.metadata, ...patch };
    let nextTheme = project.theme;
    if (project.theme.autoDetect && (patch.topic !== undefined || patch.title !== undefined)) {
      const detected = detectTopicTheme(`${nextMeta.topic} ${nextMeta.title} ${nextMeta.course}`);
      nextTheme = { ...project.theme, themeId: detected };
    }
    onChangeProject({
      ...project,
      metadata: nextMeta,
      theme: nextTheme,
      updatedAt: new Date().toISOString(),
    });
  };

  const updateSection = (id: string, patch: Partial<ReportSection>) => {
    onChangeProject({
      ...project,
      sections: project.sections.map((s) => (s.id === id ? { ...s, ...patch } : s)),
      updatedAt: new Date().toISOString(),
    });
  };

  const addSection = () => {
    const nextSec = createCustomSection(project.sections.length + 1, 'Bagian Kustom Baru');
    onChangeProject({
      ...project,
      sections: [...project.sections, nextSec],
      updatedAt: new Date().toISOString(),
    });
  };

  const removeSection = (id: string) => {
    if (project.sections.length <= 1) return;
    onChangeProject({
      ...project,
      sections: project.sections.filter((s) => s.id !== id),
      updatedAt: new Date().toISOString(),
    });
  };

  const addCodeBlockToSection = (sectionId: string) => {
    const target = project.sections.find((s) => s.id === sectionId);
    if (!target) return;
    const nextBlocks = [
      ...(target.codeBlocks || []),
      {
        id: `cb-${Date.now()}`,
        filename: 'solution.cpp',
        language: 'cpp',
        code: '// Tulis kode sumber di sini\nint main() {\n  return 0;\n}',
        sampleInput: 'n = 5',
        sampleOutput: '120',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
      },
    ];
    updateSection(sectionId, { codeBlocks: nextBlocks });
  };

  const handleAiGenerate = async () => {
    setAiError('');
    if (!apiKey.trim()) {
      setAiError('Masukkan Gemini API Key terlebih dahulu (disimpan lokal di browser Anda).');
      return;
    }
    if (!aiNotes.trim()) {
      setAiError('Isi catatan singkat, bahan wawancara, atau kode yang ingin disusun.');
      return;
    }
    saveGeminiKey(apiKey);
    setAiLoading(true);
    try {
      const generated = await generateProjectWithGemini({
        apiKey: apiKey.trim(),
        topic: project.metadata.topic || project.metadata.title,
        course: project.metadata.course,
        institution: project.metadata.institution,
        presetId: project.presetId,
        notes: aiNotes,
      });
      onChangeProject(generated);
      setActiveTab('content');
    } catch (err) {
      setAiError(err instanceof Error ? err.message : 'Gagal menghubungi Gemini API.');
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <aside className="w-full lg:w-[340px] xl:w-[370px] border-r border-zinc-800 bg-zinc-950 flex flex-col shrink-0 overflow-hidden">
      <div className="grid grid-cols-3 border-b border-zinc-800 p-1.5 gap-1 bg-zinc-900/50">
        <button
          type="button"
          onClick={() => setActiveTab('content')}
          className={`py-1.5 px-2 rounded-md text-xs font-medium flex items-center justify-center gap-1.5 transition ${
            activeTab === 'content'
              ? 'bg-zinc-800 text-amber-400'
              : 'text-zinc-400 hover:text-zinc-200'
          }`}
        >
          <SlidersHorizontal className="w-3.5 h-3.5" />
          Konten
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('theme')}
          className={`py-1.5 px-2 rounded-md text-xs font-medium flex items-center justify-center gap-1.5 transition ${
            activeTab === 'theme'
              ? 'bg-zinc-800 text-amber-400'
              : 'text-zinc-400 hover:text-zinc-200'
          }`}
        >
          <Palette className="w-3.5 h-3.5" />
          Tema
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('ai')}
          className={`py-1.5 px-2 rounded-md text-xs font-medium flex items-center justify-center gap-1.5 transition ${
            activeTab === 'ai'
              ? 'bg-zinc-800 text-amber-400'
              : 'text-zinc-400 hover:text-zinc-200'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          AI BYOK
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {activeTab === 'content' && (
          <>
            <div className="space-y-2.5">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                Preset Laporan Akademik
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {Object.values(REPORT_PRESETS).map((preset) => {
                  const active = project.presetId === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => onApplyPreset(preset.id)}
                      className={`text-left px-2.5 py-2 rounded-lg border text-xs transition ${
                        active
                          ? 'bg-amber-500/15 border-amber-500 text-amber-200 font-semibold'
                          : 'bg-zinc-900 border-zinc-800 text-zinc-300 hover:border-zinc-700'
                      }`}
                    >
                      <div>{preset.shortLabel}</div>
                      <div className="text-[10px] text-zinc-500 font-normal truncate">
                        {preset.pageSize} • {preset.citationStyle}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2.5 pt-2 border-t border-zinc-800">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                Identitas Proyek
              </div>
              <input
                type="text"
                value={project.metadata.title}
                onChange={(e) => updateMetadata({ title: e.target.value })}
                placeholder="Judul Proyek / Laporan"
                className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-2.5 py-1.5 text-xs text-zinc-100 focus:outline-none focus:border-amber-500"
              />
              <input
                type="text"
                value={project.metadata.topic}
                onChange={(e) => updateMetadata({ topic: e.target.value })}
                placeholder="Topik (otomatis mendeteksi tema warna)"
                className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-2.5 py-1.5 text-xs text-zinc-100 focus:outline-none focus:border-amber-500"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={project.metadata.course}
                  onChange={(e) => updateMetadata({ course: e.target.value })}
                  placeholder="Mata Kuliah"
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-2.5 py-1.5 text-xs text-zinc-100 focus:outline-none focus:border-amber-500"
                />
                <input
                  type="text"
                  value={project.metadata.brandLabel}
                  onChange={(e) => updateMetadata({ brandLabel: e.target.value })}
                  placeholder="Brand pojok kiri"
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-2.5 py-1.5 text-xs text-zinc-100 focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>

            <div className="space-y-2.5 pt-2 border-t border-zinc-800">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                  Struktur Bagian ({project.sections.length})
                </span>
                <button
                  type="button"
                  onClick={addSection}
                  className="text-xs text-amber-400 hover:text-amber-300 flex items-center gap-1 font-medium"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Tambah Bab
                </button>
              </div>

              <div className="space-y-2.5">
                {project.sections.map((section) => (
                  <div
                    key={section.id}
                    className="bg-zinc-900/80 border border-zinc-800 rounded-lg p-2.5 space-y-2"
                  >
                    <div className="flex items-center gap-1.5">
                      <input
                        type="text"
                        value={section.code}
                        onChange={(e) => updateSection(section.id, { code: e.target.value })}
                        className="w-16 bg-zinc-950 border border-zinc-800 rounded px-2 py-1 text-[11px] font-semibold text-amber-400"
                      />
                      <input
                        type="text"
                        value={section.title}
                        onChange={(e) => updateSection(section.id, { title: e.target.value })}
                        className="flex-1 bg-zinc-950 border border-zinc-800 rounded px-2 py-1 text-xs text-zinc-100"
                      />
                      <button
                        type="button"
                        onClick={() => addCodeBlockToSection(section.id)}
                        title="Sisipkan blok kode program"
                        className="p-1 text-zinc-400 hover:text-indigo-400"
                      >
                        <Code2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeSection(section.id)}
                        title="Hapus bagian"
                        className="p-1 text-zinc-500 hover:text-red-400"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <textarea
                      rows={3}
                      value={section.body}
                      onChange={(e) => updateSection(section.id, { body: e.target.value })}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded px-2 py-1.5 text-xs text-zinc-300 focus:outline-none focus:border-amber-500"
                    />
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {activeTab === 'theme' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between bg-zinc-900 border border-zinc-800 rounded-lg p-3">
              <div>
                <div className="text-xs font-semibold text-zinc-100">Deteksi Tema Otomatis</div>
                <div className="text-[11px] text-zinc-400">
                  Warna otomatis mengikuti topik proyek
                </div>
              </div>
              <input
                type="checkbox"
                checked={project.theme.autoDetect}
                onChange={(e) =>
                  onChangeProject({
                    ...project,
                    theme: { ...project.theme, autoDetect: e.target.checked },
                  })
                }
                className="w-4 h-4 accent-amber-500"
              />
            </div>

            <div className="space-y-2">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                Palet Adaptif Topik (WCAG AA)
              </div>
              <div className="space-y-1.5">
                {Object.values(TOPIC_THEMES).map((spec) => {
                  const selected = project.theme.themeId === spec.id;
                  return (
                    <button
                      key={spec.id}
                      type="button"
                      onClick={() =>
                        onChangeProject({
                          ...project,
                          theme: {
                            ...project.theme,
                            themeId: spec.id as TopicThemeId,
                            autoDetect: false,
                            customAccentHex: undefined,
                            radiusOuter: spec.radiusOuter,
                          },
                        })
                      }
                      className={`w-full text-left p-2.5 rounded-lg border flex items-center justify-between gap-2 transition ${
                        selected
                          ? 'bg-zinc-900 border-amber-500 text-zinc-100'
                          : 'bg-zinc-900/50 border-zinc-800 text-zinc-300 hover:border-zinc-700'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-semibold truncate">{spec.name}</div>
                        <div className="text-[10px] text-zinc-500 truncate">{spec.domainLabel}</div>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <span
                          className="w-4 h-4 rounded-full border border-zinc-700"
                          style={{ backgroundColor: spec.dark.bg }}
                        />
                        <span
                          className="w-4 h-4 rounded-full border border-zinc-700"
                          style={{ backgroundColor: spec.light.bg }}
                        />
                        <span
                          className="w-4 h-4 rounded-full border border-zinc-700"
                          style={{ backgroundColor: spec.dark.accent }}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-zinc-800">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                Ritme Permukaan Slide
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {(['alternating', 'dark', 'light'] as SlideRhythmMode[]).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() =>
                      onChangeProject({
                        ...project,
                        theme: { ...project.theme, rhythm: mode },
                      })
                    }
                    className={`py-1.5 rounded-lg border text-xs capitalize ${
                      project.theme.rhythm === mode
                        ? 'bg-amber-500/15 border-amber-500 text-amber-300 font-semibold'
                        : 'bg-zinc-900 border-zinc-800 text-zinc-400'
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-zinc-800">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                  Aksen Kustom & Meter WCAG
                </span>
                {project.theme.customAccentHex && (
                  <button
                    type="button"
                    onClick={() =>
                      onChangeProject({
                        ...project,
                        theme: { ...project.theme, customAccentHex: undefined },
                      })
                    }
                    className="text-[11px] text-amber-400 hover:underline"
                  >
                    Reset
                  </button>
                )}
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={project.theme.customAccentHex || resolvedTheme.dark.accent}
                  onChange={(e) =>
                    onChangeProject({
                      ...project,
                      theme: { ...project.theme, customAccentHex: e.target.value },
                    })
                  }
                  className="w-10 h-9 rounded bg-zinc-900 border border-zinc-700 cursor-pointer"
                />
                <div className="text-[11px] text-zinc-300 space-y-0.5">
                  <div>
                    Dark contrast: <strong>{accentDarkRatio}:1</strong>
                  </div>
                  <div>
                    Light contrast: <strong>{accentLightRatio}:1</strong>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-1.5 pt-2 border-t border-zinc-800">
              <div className="flex justify-between text-xs text-zinc-300">
                <span>Radius Konsentris Kartu</span>
                <span>{project.theme.radiusOuter}px</span>
              </div>
              <input
                type="range"
                min={4}
                max={22}
                value={project.theme.radiusOuter}
                onChange={(e) =>
                  onChangeProject({
                    ...project,
                    theme: { ...project.theme, radiusOuter: Number(e.target.value) },
                  })
                }
                className="w-full accent-amber-500"
              />
            </div>
          </div>
        )}

        {activeTab === 'ai' && (
          <div className="space-y-3">
            <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-3 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-zinc-100">
                <KeyRound className="w-3.5 h-3.5 text-amber-400" />
                Bring Your Own Gemini API Key
              </div>
              <p className="text-[11px] text-zinc-400 leading-relaxed">
                Key disimpan lokal di browser (localStorage) dan dikirim langsung ke Google Gemini API tanpa server perantara.
              </p>
              <input
                type="password"
                value={apiKey}
                onChange={(e) => {
                  setApiKey(e.target.value);
                  saveGeminiKey(e.target.value);
                }}
                placeholder="AIza..."
                className="w-full bg-zinc-950 border border-zinc-800 rounded-md px-2.5 py-1.5 text-xs text-zinc-100 focus:outline-none focus:border-amber-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-zinc-300">
                Tempel Catatan, Transkrip, atau Kode Tugas
              </label>
              <textarea
                rows={8}
                value={aiNotes}
                onChange={(e) => setAiNotes(e.target.value)}
                placeholder="Contoh: Hasil wawancara UMKM, data angka, atau kode praktikum C++/Python yang ingin disusun menjadi laporan akademik sekaligus slide Morph..."
                className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-2.5 text-xs text-zinc-200 focus:outline-none focus:border-amber-500"
              />
            </div>

            {aiError && (
              <div className="text-xs text-red-300 bg-red-500/10 border border-red-500/30 rounded-lg p-2.5">
                {aiError}
              </div>
            )}

            <button
              type="button"
              disabled={aiLoading}
              onClick={handleAiGenerate}
              className="w-full py-2 px-3 rounded-lg bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-zinc-950 text-xs font-semibold flex items-center justify-center gap-1.5 transition"
            >
              <Sparkles className="w-3.5 h-3.5" />
              {aiLoading ? 'Menyusun Laporan & Slide...' : 'Generate Laporan + Slide Morph'}
            </button>
          </div>
        )}
      </div>
    </aside>
  );
}
