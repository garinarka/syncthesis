import { useEffect } from 'react';
import { DEMO_PROJECTS } from '../core/sample/demoProject';
import { REPORT_PRESETS } from '../core/templates/reportPresets';
import { IconClose } from '../icons/SyncThesisIcons';
import { ReportPresetId, SyncThesisProject } from '../types/project';

interface NewProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateFromPreset: (presetId: ReportPresetId) => void;
  onLoadDemo: (demo: SyncThesisProject) => void;
}

export function NewProjectModal({
  isOpen,
  onClose,
  onCreateFromPreset,
  onLoadDemo,
}: NewProjectModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="new-project-modal-title"
      className="fixed inset-0 z-50 bg-black/35 flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="animate-modal-in bg-white border border-[#E4E4E7] rounded-[10px] max-w-xl w-full p-6 shadow-xl space-y-5 max-h-[90vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="new-project-modal-title" className="text-[18px] font-semibold text-[#18181B]">
              Mulai Proyek Baru
            </h2>
            <p className="text-[13px] text-[#5F5F68] mt-1">
              Memilih template baru akan mengganti draf yang sedang dibuka. Anda tetap bisa mengurungkannya lewat tombol Urungkan atau Ctrl+Z.
            </p>
          </div>
          <button
            type="button"
            aria-label="Tutup dialog proyek baru"
            onClick={onClose}
            className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-[6px] text-[#5F5F68] hover:bg-[#F4F4F5] hover:text-[#18181B]"
          >
            <IconClose size={16} />
          </button>
        </div>

        <div className="space-y-2.5">
          <h3 className="text-[13px] font-semibold text-[#18181B]">Pilih Format Laporan</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {Object.values(REPORT_PRESETS).map((preset, idx) => (
              <button
                key={preset.id}
                type="button"
                style={{ animationDelay: `${idx * 40}ms` }}
                onClick={() => {
                  onCreateFromPreset(preset.id);
                  onClose();
                }}
                className="animate-card-stagger text-left p-3.5 rounded-[8px] border border-[#E4E4E7] hover:border-[#2447D8] hover:bg-[#F8FAFF]"
              >
                <div className="text-[14px] font-semibold text-[#18181B]">
                  {preset.shortLabel}
                </div>
                <p className="text-[12px] text-[#5F5F68] mt-1 leading-relaxed">
                  {preset.description}
                </p>
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2.5 pt-3 border-t border-[#E4E4E7]">
          <h3 className="text-[13px] font-semibold text-[#18181B]">Atau Buka Contoh Proyek</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {DEMO_PROJECTS.map((demo, idx) => (
              <button
                key={demo.id}
                type="button"
                style={{ animationDelay: `${(idx + 5) * 40}ms` }}
                onClick={() => {
                  onLoadDemo(demo);
                  onClose();
                }}
                className="animate-card-stagger text-left p-3.5 rounded-[8px] border border-[#E4E4E7] bg-[#FAFAFA] hover:border-[#2447D8] hover:bg-[#F8FAFF]"
              >
                <div className="text-[14px] font-semibold text-[#18181B]">
                  {demo.presetId === 'coding-lab'
                    ? 'Contoh Praktikum Coding (BST C++)'
                    : 'Contoh Studi Kasus (Kopi Nusantara)'}
                </div>
                <p className="text-[12px] text-[#5F5F68] mt-1">
                  {demo.sections.length} bab laporan dan {demo.slides.length} slide siap ekspor.
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
