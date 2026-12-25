import { Download, FilePlus2, PanelRight, RefreshCw } from 'lucide-react';
import { SyncThesisProject } from '../types/project';

export type WorkspaceViewMode = 'write' | 'slides' | 'report' | 'split';

interface TopNavProps {
  project: SyncThesisProject;
  viewMode: WorkspaceViewMode;
  inspectorOpen: boolean;
  savedLabel: string;
  onChangeView: (mode: WorkspaceViewMode) => void;
  onToggleInspector: () => void;
  onSyncSlides: () => void;
  onOpenNewProject: () => void;
  onOpenExport: () => void;
}

export function TopNav({
  project,
  viewMode,
  inspectorOpen,
  savedLabel,
  onChangeView,
  onToggleInspector,
  onSyncSlides,
  onOpenNewProject,
  onOpenExport,
}: TopNavProps) {
  return (
    <header className="h-14 border-b border-[#E4E4E7] bg-white px-4 flex items-center justify-between gap-3 sticky top-0 z-30">
      <div className="flex items-center gap-3 min-w-0">
        <div className="flex items-center gap-2 shrink-0">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="w-6 h-6 text-[#2447D8]"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="3" y="4" width="12" height="14" rx="2" />
            <path d="M9 20h10a2 2 0 0 0 2-2V8" />
          </svg>
          <span className="font-semibold tracking-tight text-[#18181B] text-[15px] whitespace-nowrap">
            syncthesis
          </span>
        </div>

        <span className="hidden md:inline text-[#E4E4E7] select-none">/</span>

        <div className="hidden md:flex items-center gap-2 min-w-0">
          <span className="text-[14px] font-medium text-[#18181B] truncate max-w-[240px] lg:max-w-[340px]">
            {project.metadata.title}
          </span>
          <span className="text-[12px] text-[#5F5F68] shrink-0">{savedLabel}</span>
        </div>
      </div>

      <nav
        aria-label="Mode tampilan"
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

      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={onOpenNewProject}
          title="Buat proyek baru atau pilih template"
          className="px-2.5 py-1.5 rounded-[6px] bg-white hover:bg-[#F4F4F5] border border-[#E4E4E7] text-[#18181B] text-[13px] font-medium flex items-center gap-1.5"
        >
          <FilePlus2 className="w-4 h-4 text-[#5F5F68]" />
          <span className="hidden sm:inline">Proyek baru</span>
        </button>

        <button
          type="button"
          onClick={onSyncSlides}
          title="Perbarui slide dari isi laporan tanpa menghapus catatan pembicara"
          className="hidden xl:flex px-2.5 py-1.5 rounded-[6px] bg-white hover:bg-[#F4F4F5] border border-[#E4E4E7] text-[#18181B] text-[13px] font-medium items-center gap-1.5"
        >
          <RefreshCw className="w-3.5 h-3.5 text-[#5F5F68]" />
          Sinkronkan
        </button>

        <button
          type="button"
          onClick={onToggleInspector}
          aria-pressed={inspectorOpen}
          title="Buka atau tutup panel tema dan bantuan tulis"
          className={`p-1.5 rounded-[6px] border ${
            inspectorOpen
              ? 'bg-[#EEF2FF] border-[#2447D8]/30 text-[#2447D8]'
              : 'bg-white hover:bg-[#F4F4F5] border-[#E4E4E7] text-[#5F5F68]'
          }`}
        >
          <PanelRight className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={onOpenExport}
          className="px-3.5 py-1.5 rounded-[6px] bg-[#2447D8] hover:bg-[#1D3AB8] text-white text-[13px] font-medium flex items-center gap-1.5"
        >
          <Download className="w-4 h-4" />
          <span>Ekspor</span>
        </button>
      </div>
    </header>
  );
}
