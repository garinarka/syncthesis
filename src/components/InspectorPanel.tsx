import { useState } from 'react';
import {
  generateProjectWithGemini,
  getSavedGeminiKey,
  saveGeminiKey,
} from '../core/ai/geminiClient';
import {
  TOPIC_THEMES,
  contrastRatio,
  detectTopicTheme,
  resolveActiveTheme,
} from '../core/themes/topicThemes';
import { IconClose } from '../icons/SyncThesisIcons';
import {
  SlideRhythmMode,
  SyncThesisProject,
  TopicThemeId,
} from '../types/project';

interface InspectorPanelProps {
  project: SyncThesisProject;
  onChangeProject: (next: SyncThesisProject) => void;
  onClose: () => void;
}

type InspectorTab = 'identity' | 'theme' | 'assist';

export function InspectorPanel({
  project,
  onChangeProject,
  onClose,
}: InspectorPanelProps) {
  const [activeTab, setActiveTab] = useState<InspectorTab>('theme');
  const [apiKey, setApiKey] = useState<string>(() => getSavedGeminiKey());
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const resolvedTheme = resolveActiveTheme(project.theme);
  const darkContrast = contrastRatio(resolvedTheme.dark.accent, resolvedTheme.dark.bg);
  const lightContrast = contrastRatio(resolvedTheme.light.accent, resolvedTheme.light.bg);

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

  const handleGenerate = async () => {
    setErrorMsg('');
    if (!apiKey.trim()) {
      setErrorMsg('Masukkan kunci API Gemini Anda terlebih dahulu.');
      return;
    }
    if (!notes.trim()) {
      setErrorMsg('Tempelkan catatan singkat, data pengamatan, atau kode tugas Anda.');
      return;
    }
    saveGeminiKey(apiKey);
    setLoading(true);
    try {
      const generated = await generateProjectWithGemini({
        apiKey: apiKey.trim(),
        topic: project.metadata.topic || project.metadata.title,
        course: project.metadata.course,
        institution: project.metadata.institution,
        presetId: project.presetId,
        notes,
      });
      onChangeProject(generated);
      setNotes('');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Gagal menyusun draf.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <aside className="w-full lg:w-[300px] border-l border-[#E4E4E7] bg-white flex flex-col shrink-0">
      <div className="px-4 py-3 border-b border-[#E4E4E7] flex items-center justify-between">
        <div className="flex items-center gap-1 bg-[#F4F4F5] p-0.5 rounded-[6px] border border-[#E4E4E7]">
          {(
            [
              { id: 'theme', label: 'Tema' },
              { id: 'identity', label: 'Info' },
              { id: 'assist', label: 'Bantu Tulis' },
            ] as Array<{ id: InspectorTab; label: string }>
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-2.5 py-1 rounded-[5px] text-[12px] font-medium ${
                activeTab === tab.id
                  ? 'bg-white text-[#18181B] shadow-sm'
                  : 'text-[#5F5F68] hover:text-[#18181B]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          aria-label="Tutup panel pengaturan"
          onClick={onClose}
          className="p-1 rounded-[6px] text-[#5F5F68] hover:bg-[#F4F4F5] hover:text-[#18181B]"
        >
          <IconClose size={16} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-5">
        {activeTab === 'identity' && (
          <div className="space-y-3.5">
            <div>
              <label className="block text-[13px] font-medium text-[#5F5F68] mb-1">
                Judul dokumen
              </label>
              <input
                type="text"
                value={project.metadata.title}
                onChange={(e) => updateMetadata({ title: e.target.value })}
                className="w-full rounded-[6px] border border-[#E4E4E7] px-3 py-2 text-[13px] text-[#18181B] focus:outline-none focus:border-[#2447D8]"
              />
            </div>

            <div>
              <label className="block text-[13px] font-medium text-[#5F5F68] mb-1">
                Subjudul singkat
              </label>
              <textarea
                rows={3}
                value={project.metadata.subtitle}
                onChange={(e) => updateMetadata({ subtitle: e.target.value })}
                className="w-full rounded-[6px] border border-[#E4E4E7] px-3 py-2 text-[13px] text-[#18181B] focus:outline-none focus:border-[#2447D8]"
              />
            </div>

            <div>
              <label className="block text-[13px] font-medium text-[#5F5F68] mb-1">
                Topik utama
              </label>
              <input
                type="text"
                value={project.metadata.topic}
                onChange={(e) => updateMetadata({ topic: e.target.value })}
                className="w-full rounded-[6px] border border-[#E4E4E7] px-3 py-2 text-[13px] text-[#18181B] focus:outline-none focus:border-[#2447D8]"
              />
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="block text-[13px] font-medium text-[#5F5F68] mb-1">
                  Mata kuliah
                </label>
                <input
                  type="text"
                  value={project.metadata.course}
                  onChange={(e) => updateMetadata({ course: e.target.value })}
                  className="w-full rounded-[6px] border border-[#E4E4E7] px-2.5 py-2 text-[13px] text-[#18181B] focus:outline-none focus:border-[#2447D8]"
                />
              </div>
              <div>
                <label className="block text-[13px] font-medium text-[#5F5F68] mb-1">
                  Label sudut slide
                </label>
                <input
                  type="text"
                  value={project.metadata.brandLabel}
                  onChange={(e) => updateMetadata({ brandLabel: e.target.value })}
                  className="w-full rounded-[6px] border border-[#E4E4E7] px-2.5 py-2 text-[13px] text-[#18181B] focus:outline-none focus:border-[#2447D8]"
                />
              </div>
            </div>

            <div>
              <label className="block text-[13px] font-medium text-[#5F5F68] mb-1">
                Institusi
              </label>
              <input
                type="text"
                value={project.metadata.institution}
                onChange={(e) => updateMetadata({ institution: e.target.value })}
                className="w-full rounded-[6px] border border-[#E4E4E7] px-3 py-2 text-[13px] text-[#18181B] focus:outline-none focus:border-[#2447D8]"
              />
            </div>
          </div>
        )}

        {activeTab === 'theme' && (
          <div className="space-y-4">
            <label className="flex items-center justify-between gap-2 cursor-pointer">
              <div>
                <div className="text-[13px] font-medium text-[#18181B]">
                  Sesuaikan tema dengan topik
                </div>
                <div className="text-[12px] text-[#5F5F68]">
                  Warna dipilih otomatis saat topik berubah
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
                className="w-4 h-4 accent-[#2447D8]"
              />
            </label>

            <div className="space-y-1.5">
              <div className="text-[13px] font-medium text-[#18181B]">Palet warna dokumen</div>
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
                          },
                        })
                      }
                      className={`w-full text-left px-3 py-2 rounded-[6px] border flex items-center justify-between gap-2 ${
                        selected
                          ? 'bg-[#EEF2FF] border-[#2447D8] text-[#18181B]'
                          : 'bg-white border-[#E4E4E7] text-[#18181B] hover:bg-[#FAFAFA]'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="text-[13px] font-medium truncate">{spec.name}</div>
                        <div className="text-[12px] text-[#5F5F68] truncate">
                          {spec.domainLabel}
                        </div>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-[#E4E4E7]"
                          style={{ backgroundColor: spec.dark.bg }}
                        />
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-[#E4E4E7]"
                          style={{ backgroundColor: spec.dark.accent }}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2 pt-3 border-t border-[#E4E4E7]">
              <div className="text-[13px] font-medium text-[#18181B]">Pola latar slide</div>
              <div className="grid grid-cols-3 gap-1.5">
                {(
                  [
                    { id: 'alternating', label: 'Selang-seling' },
                    { id: 'dark', label: 'Gelap' },
                    { id: 'light', label: 'Terang' },
                  ] as Array<{ id: SlideRhythmMode; label: string }>
                ).map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() =>
                      onChangeProject({
                        ...project,
                        theme: { ...project.theme, rhythm: mode.id },
                      })
                    }
                    className={`py-1.5 px-2 rounded-[6px] border text-[12px] font-medium ${
                      project.theme.rhythm === mode.id
                        ? 'bg-[#EEF2FF] border-[#2447D8] text-[#2447D8]'
                        : 'bg-white border-[#E4E4E7] text-[#5F5F68] hover:text-[#18181B]'
                    }`}
                  >
                    {mode.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2 pt-3 border-t border-[#E4E4E7]">
              <div className="flex items-center justify-between">
                <span className="text-[13px] font-medium text-[#18181B]">Warna aksen khusus</span>
                {project.theme.customAccentHex && (
                  <button
                    type="button"
                    onClick={() =>
                      onChangeProject({
                        ...project,
                        theme: { ...project.theme, customAccentHex: undefined },
                      })
                    }
                    className="text-[12px] text-[#2447D8] hover:underline"
                  >
                    Reset
                  </button>
                )}
              </div>
              <div className="flex items-center gap-3">
                <input
                  type="color"
                  aria-label="Pilih warna aksen"
                  value={project.theme.customAccentHex || resolvedTheme.light.accent}
                  onChange={(e) =>
                    onChangeProject({
                      ...project,
                      theme: { ...project.theme, customAccentHex: e.target.value },
                    })
                  }
                  className="w-10 h-9 rounded-[6px] border border-[#E4E4E7] cursor-pointer bg-white p-0.5"
                />
                <div className="text-[12px] text-[#5F5F68] space-y-0.5">
                  <div>
                    Kontras gelap: <strong className="text-[#18181B]">{darkContrast}:1</strong>
                  </div>
                  <div>
                    Kontras terang: <strong className="text-[#18181B]">{lightContrast}:1</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'assist' && (
          <div className="space-y-3.5">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-[13px] font-medium text-[#18181B]">
                  Kunci API Gemini (opsional)
                </label>
                {apiKey && (
                  <button
                    type="button"
                    onClick={() => {
                      setApiKey('');
                      saveGeminiKey('');
                    }}
                    className="text-[12px] text-red-600 hover:underline"
                  >
                    Hapus
                  </button>
                )}
              </div>
              <input
                type="password"
                value={apiKey}
                onChange={(e) => {
                  setApiKey(e.target.value);
                  saveGeminiKey(e.target.value);
                }}
                placeholder="Tempel kunci API Anda"
                className="w-full rounded-[6px] border border-[#E4E4E7] px-3 py-2 text-[13px] text-[#18181B] focus:outline-none focus:border-[#2447D8]"
              />
              <p className="text-[12px] text-[#5F5F68] leading-relaxed">
                Kunci hanya disimpan di browser Anda sendiri untuk menyusun draf awal dari catatan mentah.
              </p>
            </div>

            <div className="space-y-1.5">
              <label className="block text-[13px] font-medium text-[#18181B]">
                Bahan atau catatan mentah
              </label>
              <textarea
                rows={7}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Tempel hasil wawancara, data tugas, atau kode praktikum yang ingin disusun menjadi laporan dan slide..."
                className="w-full rounded-[6px] border border-[#E4E4E7] px-3 py-2 text-[13px] text-[#18181B] focus:outline-none focus:border-[#2447D8]"
              />
            </div>

            {errorMsg && (
              <div className="text-[12px] text-red-700 bg-red-50 border border-red-200 rounded-[6px] p-2.5">
                {errorMsg}
              </div>
            )}

            <button
              type="button"
              disabled={loading}
              onClick={handleGenerate}
              className="w-full py-2 px-3 rounded-[6px] bg-[#2447D8] hover:bg-[#1D3AB8] disabled:opacity-50 text-white text-[13px] font-medium"
            >
              {loading ? 'Menyusun draf...' : 'Susun Laporan dan Slide'}
            </button>
          </div>
        )}
      </div>
    </aside>
  );
}
