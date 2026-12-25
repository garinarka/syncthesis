import {
  BrandLogoMark,
  IconExport,
  IconNewDoc,
  IconPanel,
  IconUndo,
} from '../icons/SyncThesisIcons';
import { SyncThesisProject } from '../types/project';

export type WorkspaceViewMode = 'write' | 'slides' | 'report' | 'split';

interface TopNavProps {
  project: SyncThesisProject;
  viewMode: WorkspaceViewMode;
  inspectorOpen: boolean;
  savedLabel: string;
  canUndo: boolean;
  onUndo: () => void;
  onChangeView: (mode: WorkspaceViewMode) => void;
  onToggleInspector: () => void;
  onOpenNewProject: () => void;
  onOpenExport: () => void;
}

export function TopNav({
  project,
  viewMode,
  inspectorOpen,
  savedLabel,
  canUndo,
  onUndo,
  onChangeView,
  onToggleInspector,
  onOpenNewProject,
  onOpenExport,
}: TopNavProps) {
  return (
    <header className="h-14 border-b border-[#E4E4E7] bg-white px-4 flex items-center justify-between gap-3 sticky top-0 z-30">
      <div className="flex items-center gap-3 min-w-0">
        <div className="flex items-center gap-2 shrink-0">
          <BrandLogoMark size={24} />
          <span className="font-semibold tracking-tight text-[#18181B] text-[15px] whitespace-nowrap">
            syncthesis
          </span>
        </div>

        <span className="hidden md:inline text-[#E4E4E7] select-none">/</span>

        <div className="hidden md:flex items-center gap-2 min-w-0">
          <span className="text-[14px] font-medium text-[#18181B] truncate max-w-[220px] lg:max-w-[320px]">
            {project.metadata.title}
          </span>
          <span className="text-[12px] text-[#5F5F68] shrink-0">{savedLabel}</span>
        </div>
      </div>

      <nav
        aria-label="Mode tampilan"
        role="tablist"
        className="hidden lg:flex items-center bg-[#F4F4F5] border border-[#E4E4E7] rounded-[6px] p-0.5"
      >
        {(
          [
            { id: 'write', label: 'Tulis' },
            { id: 'slides', label: 'Slide' },
            { id: 'report', label: 'Laporan' },
            { id: 'split', label: 'Split' },
          ] as Array<{ id: WorkspaceViewMode; label: string }>
        ).map((tab) => {
          const active = viewMode === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onChangeView(tab.id)}
              className={`px-3 py-1 text-[13px] font-medium rounded-[5px] ${
                active
                  ? 'bg-white text-[#18181B] shadow-sm'
                  : 'text-[#5F5F68] hover:text-[#18181B]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </nav>

      <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
        {canUndo && (
          <button
            type="button"
            onClick={onUndo}
            title="Urungkan perubahan terakhir (Ctrl+Z)"
            aria-label="Urungkan perubahan terakhir"
            className="min-w-[36px] min-h-[36px] px-2.5 rounded-[6px] bg-white hover:bg-[#F4F4F5] border border-[#E4E4E7] text-[#18181B] text-[13px] font-medium flex items-center justify-center gap-1.5"
          >
            <IconUndo size={15} className="text-[#5F5F68]" />
            <span className="hidden xl:inline">Urungkan</span>
          </button>
        )}

        <button
          type="button"
          onClick={onOpenNewProject}
          title="Buat proyek baru atau pilih template"
          className="min-w-[36px] min-h-[36px] px-2.5 rounded-[6px] bg-white hover:bg-[#F4F4F5] border border-[#E4E4E7] text-[#18181B] text-[13px] font-medium flex items-center justify-center gap-1.5"
        >
          <IconNewDoc size={16} className="text-[#5F5F68]" />
          <span className="hidden sm:inline">Proyek baru</span>
        </button>

        <button
          type="button"
          onClick={onToggleInspector}
          aria-pressed={inspectorOpen}
          aria-label="Buka atau tutup panel tema dan bantuan tulis"
          title="Panel tema dan info dokumen"
          className={`min-w-[36px] min-h-[36px] flex items-center justify-center rounded-[6px] border ${
            inspectorOpen
              ? 'bg-[#EEF2FF] border-[#2447D8]/30 text-[#2447D8]'
              : 'bg-white hover:bg-[#F4F4F5] border-[#E4E4E7] text-[#5F5F68]'
          }`}
        >
          <IconPanel size={16} />
        </button>

        <button
          type="button"
          onClick={onOpenExport}
          className="min-h-[36px] px-3.5 rounded-[6px] bg-[#2447D8] hover:bg-[#1D3AB8] text-white text-[13px] font-medium flex items-center gap-1.5"
        >
          <IconExport size={16} />
          <span>Ekspor</span>
        </button>
      </div>
    </header>
  );
}
