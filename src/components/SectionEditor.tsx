import { Code2, Plus, Trash2 } from 'lucide-react';
import { CodeBlockItem, ReportSection } from '../types/project';

interface SectionEditorProps {
  section: ReportSection;
  onUpdate: (patch: Partial<ReportSection>) => void;
}

export function SectionEditor({ section, onUpdate }: SectionEditorProps) {
  const bullets = section.bullets ?? [];
  const codeBlocks = section.codeBlocks ?? [];

  const updateBullet = (idx: number, val: string) => {
    const next = [...bullets];
    next[idx] = val;
    onUpdate({ bullets: next });
  };

  const addBullet = () => {
    onUpdate({ bullets: [...bullets, ''] });
  };

  const removeBullet = (idx: number) => {
    onUpdate({ bullets: bullets.filter((_, i) => i !== idx) });
  };

  const addCodeBlock = () => {
    const nextBlock: CodeBlockItem = {
      id: `cb-${Date.now()}`,
      filename: 'program.cpp',
      language: 'cpp',
      code: '#include <iostream>\nusing namespace std;\n\nint main() {\n  return 0;\n}',
      sampleInput: '',
      sampleOutput: '',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
    };
    onUpdate({ codeBlocks: [...codeBlocks, nextBlock] });
  };

  const updateCodeBlock = (id: string, patch: Partial<CodeBlockItem>) => {
    onUpdate({
      codeBlocks: codeBlocks.map((cb) => (cb.id === id ? { ...cb, ...patch } : cb)),
    });
  };

  const removeCodeBlock = (id: string) => {
    onUpdate({ codeBlocks: codeBlocks.filter((cb) => cb.id !== id) });
  };

  return (
    <div className="flex-1 overflow-y-auto bg-[#F4F4F5] p-4 sm:p-6">
      <div className="max-w-[720px] mx-auto bg-white border border-[#E4E4E7] rounded-[10px] p-5 sm:p-7 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          <div>
            <label className="block text-[13px] font-medium text-[#5F5F68] mb-1">
              Nomor / Bab
            </label>
            <input
              type="text"
              value={section.code}
              onChange={(e) => onUpdate({ code: e.target.value })}
              className="w-full rounded-[6px] border border-[#E4E4E7] bg-white px-3 py-2 text-[14px] text-[#18181B] focus:outline-none focus:border-[#2447D8] focus:ring-2 focus:ring-[#2447D8]/15"
            />
          </div>
          <div className="sm:col-span-3">
            <label className="block text-[13px] font-medium text-[#5F5F68] mb-1">
              Judul Bagian
            </label>
            <input
              type="text"
              value={section.title}
              onChange={(e) => onUpdate({ title: e.target.value })}
              className="w-full rounded-[6px] border border-[#E4E4E7] bg-white px-3 py-2 text-[14px] font-medium text-[#18181B] focus:outline-none focus:border-[#2447D8] focus:ring-2 focus:ring-[#2447D8]/15"
            />
          </div>
        </div>

        <div>
          <label className="block text-[13px] font-medium text-[#5F5F68] mb-1">
            Isi Uraian
          </label>
          <textarea
            rows={7}
            value={section.body}
            onChange={(e) => onUpdate({ body: e.target.value })}
            placeholder="Tulis paragraf analisis, hasil pengamatan, atau argumen utama di sini..."
            className="w-full rounded-[6px] border border-[#E4E4E7] bg-white px-3 py-2.5 text-[14px] leading-relaxed text-[#18181B] focus:outline-none focus:border-[#2447D8] focus:ring-2 focus:ring-[#2447D8]/15"
          />
        </div>

        <div className="space-y-2.5 pt-2 border-t border-[#E4E4E7]">
          <div className="flex items-center justify-between">
            <span className="text-[13px] font-medium text-[#18181B]">Poin Penting</span>
            <button
              type="button"
              onClick={addBullet}
              className="text-[13px] font-medium text-[#2447D8] hover:text-[#1D3AB8] flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" />
              Tambah poin
            </button>
          </div>

          {bullets.length === 0 ? (
            <p className="text-[13px] text-[#5F5F68]">
              Belum ada poin ringkas. Poin yang ditambahkan akan ikut muncul di laporan dan kartu slide.
            </p>
          ) : (
            <div className="space-y-2">
              {bullets.map((bullet, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <input
                    type="text"
                    value={bullet}
                    onChange={(e) => updateBullet(idx, e.target.value)}
                    placeholder={`Poin ${idx + 1}`}
                    className="flex-1 rounded-[6px] border border-[#E4E4E7] bg-white px-3 py-1.5 text-[14px] text-[#18181B] focus:outline-none focus:border-[#2447D8]"
                  />
                  <button
                    type="button"
                    aria-label="Hapus poin"
                    onClick={() => removeBullet(idx)}
                    className="p-1.5 rounded-[6px] text-[#5F5F68] hover:bg-[#F4F4F5] hover:text-red-600"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-3 pt-2 border-t border-[#E4E4E7]">
          <div className="flex items-center justify-between">
            <span className="text-[13px] font-medium text-[#18181B]">Blok Kode Program</span>
            <button
              type="button"
              onClick={addCodeBlock}
              className="text-[13px] font-medium text-[#2447D8] hover:text-[#1D3AB8] flex items-center gap-1"
            >
              <Code2 className="w-3.5 h-3.5" />
              Sisipkan kode
            </button>
          </div>

          {codeBlocks.map((cb) => (
            <div
              key={cb.id}
              className="rounded-[8px] border border-[#E4E4E7] bg-[#FAFAFA] p-3.5 space-y-3"
            >
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={cb.filename}
                  onChange={(e) => updateCodeBlock(cb.id, { filename: e.target.value })}
                  placeholder="Nama file"
                  className="flex-1 rounded-[6px] border border-[#E4E4E7] bg-white px-2.5 py-1.5 text-[13px] text-[#18181B]"
                />
                <input
                  type="text"
                  value={cb.language}
                  onChange={(e) => updateCodeBlock(cb.id, { language: e.target.value })}
                  placeholder="Bahasa (cpp, py)"
                  className="w-28 rounded-[6px] border border-[#E4E4E7] bg-white px-2.5 py-1.5 text-[13px] text-[#18181B]"
                />
                <button
                  type="button"
                  aria-label="Hapus blok kode"
                  onClick={() => removeCodeBlock(cb.id)}
                  className="p-1.5 rounded-[6px] text-[#5F5F68] hover:bg-white hover:text-red-600"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <textarea
                rows={6}
                value={cb.code}
                onChange={(e) => updateCodeBlock(cb.id, { code: e.target.value })}
                className="w-full rounded-[6px] border border-[#E4E4E7] bg-white px-3 py-2 font-mono text-[13px] text-[#18181B] focus:outline-none focus:border-[#2447D8]"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <input
                  type="text"
                  value={cb.sampleInput || ''}
                  onChange={(e) => updateCodeBlock(cb.id, { sampleInput: e.target.value })}
                  placeholder="Contoh input"
                  className="rounded-[6px] border border-[#E4E4E7] bg-white px-2.5 py-1.5 text-[13px] text-[#18181B]"
                />
                <input
                  type="text"
                  value={cb.sampleOutput || ''}
                  onChange={(e) => updateCodeBlock(cb.id, { sampleOutput: e.target.value })}
                  placeholder="Contoh output"
                  className="rounded-[6px] border border-[#E4E4E7] bg-white px-2.5 py-1.5 text-[13px] text-[#18181B]"
                />
                <input
                  type="text"
                  value={cb.timeComplexity || ''}
                  onChange={(e) => updateCodeBlock(cb.id, { timeComplexity: e.target.value })}
                  placeholder="Kompleksitas waktu (mis. O(log n))"
                  className="rounded-[6px] border border-[#E4E4E7] bg-white px-2.5 py-1.5 text-[13px] text-[#18181B]"
                />
                <input
                  type="text"
                  value={cb.spaceComplexity || ''}
                  onChange={(e) => updateCodeBlock(cb.id, { spaceComplexity: e.target.value })}
                  placeholder="Kompleksitas ruang (mis. O(h))"
                  className="rounded-[6px] border border-[#E4E4E7] bg-white px-2.5 py-1.5 text-[13px] text-[#18181B]"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
