import { Download, FileText, Layers, Presentation, RefreshCw, Sparkles } from 'lucide-react';
import { SyncThesisProject } from '../types/project';

export type WorkspaceViewMode = 'split' | 'slides' | 'report';

interface TopNavProps {
  project: SyncThesisProject;
  demoProjects: SyncThesisProject[];
  viewMode: WorkspaceViewMode;
  onSelectDemo: (id: string) => void;
  onChangeView: (mode: WorkspaceViewMode) => void;
  onSyncSlides: () => void;
  onOpenExport: () => void;
}

export function TopNav({
  project,
  demoProjects,
  viewMode,
  onSelectDemo,
  onChangeView,
  onSyncSlides,
  onOpenExport,
}: TopNavProps) {
  return (
    <header className="h-14 border-b border-zinc-800 bg-zinc-950/95 px-4 flex items-center justify-between gap-3 sticky top-0 z-30">
      <div className="flex items-center gap-3 min-w-0">
        <div className="w-8 h-8 rounded-lg bg-amber-500/15 border border-amber-500/40 flex items-center justify-center text-amber-400 shrink-0">
          <Sparkles className="w-4 h-4" />
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="font-bold tracking-tight text-zinc-100 text-sm">syncthesis.</span>
            <span className="text-[11px] px-1.5 py-0.5 rounded bg-zinc-800 text-zinc-400 hidden sm:inline">
              Dual-Engine Studio
            </span>
          </div>
          <p className="text-[11px] text-zinc-500 truncate max-w-[220px] sm:max-w-[320px]">
            {project.metadata.title}
          </p>
        </div>
      </div>

      <div className="hidden md:flex items-center bg-zinc-900 border border-zinc-800 rounded-lg p-0.5">
        <button
          type="button"
          onClick={() => onChangeView('split')}
          className={`px-3 py-1 text-xs font-medium rounded-md flex items-center gap-1.5 transition ${
            viewMode === 'split'
              ? 'bg-zinc-800 text-zinc-100'
              : 'text-zinc-400 hover:text-zinc-200'
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          Split
        </button>
        <button
          type="button"
          onClick={() => onChangeView('slides')}
          className={`px-3 py-1 text-xs font-medium rounded-md flex items-center gap-1.5 transition ${
            viewMode === 'slides'
              ? 'bg-zinc-800 text-zinc-100'
              : 'text-zinc-400 hover:text-zinc-200'
          }`}
        >
          <Presentation className="w-3.5 h-3.5" />
          Slide 16:9
        </button>
        <button
          type="button"
          onClick={() => onChangeView('report')}
          className={`px-3 py-1 text-xs font-medium rounded-md flex items-center gap-1.5 transition ${
            viewMode === 'report'
              ? 'bg-zinc-800 text-zinc-100'
              : 'text-zinc-400 hover:text-zinc-200'
          }`}
        >
          <FileText className="w-3.5 h-3.5" />
          Laporan A4
        </button>
      </div>

      <div className="flex items-center gap-2">
        <select
          aria-label="Pilih proyek demo"
          value={project.id}
          onChange={(e) => onSelectDemo(e.target.value)}
          className="bg-zinc-900 border border-zinc-800 text-zinc-200 text-xs rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-amber-500 max-w-[155px]"
        >
          {demoProjects.map((demo) => (
            <option key={demo.id} value={demo.id}>
              Demo: {demo.presetId === 'coding-lab' ? 'Coding Lab BST' : 'Eter Coffee'}
            </option>
          ))}
          {!demoProjects.some((d) => d.id === project.id) && (
            <option value={project.id}>Proyek Aktif</option>
          )}
        </select>

        <button
          type="button"
          onClick={onSyncSlides}
          title="Sinkronkan ulang slide dari struktur laporan"
          className="px-2.5 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-200 text-xs font-medium flex items-center gap-1.5 transition"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span className="hidden lg:inline">Sync Slide</span>
        </button>

        <button
          type="button"
          onClick={onOpenExport}
          className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-zinc-950 text-xs font-semibold flex items-center gap-1.5 transition"
        >
          <Download className="w-3.5 h-3.5" />
          Export
        </button>
      </div>
    </header>
  );
}
