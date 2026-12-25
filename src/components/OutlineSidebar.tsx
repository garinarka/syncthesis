import { AlertCircle, Plus, Trash2, Wand2 } from 'lucide-react';
import { GateSummary, ReportSection } from '../types/project';

interface OutlineSidebarProps {
  sections: ReportSection[];
  activeSectionId: string;
  gates: GateSummary[];
  onSelectSection: (id: string) => void;
  onAddSection: () => void;
  onDeleteSection: (id: string) => void;
  onAutoCleanSlop: () => void;
}

export function OutlineSidebar({
  sections,
  activeSectionId,
  gates,
  onSelectSection,
  onAddSection,
  onDeleteSection,
  onAutoCleanSlop,
}: OutlineSidebarProps) {
  const allIssues = gates.flatMap((g) => g.issues);
  const slopIssues = gates.find((g) => g.gate === 'antislop')?.issues.length ?? 0;

  return (
    <aside className="w-full lg:w-[248px] border-r border-[#E4E4E7] bg-white flex flex-col shrink-0">
      <div className="px-4 py-3 border-b border-[#E4E4E7] flex items-center justify-between">
        <h2 className="text-[13px] font-semibold text-[#18181B]">Daftar Bab</h2>
        <button
          type="button"
          onClick={onAddSection}
          className="text-[13px] font-medium text-[#2447D8] hover:text-[#1D3AB8] flex items-center gap-1"
        >
          <Plus className="w-3.5 h-3.5" />
          Tambah
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-2 space-y-1">
        {sections.map((section) => {
          const active = section.id === activeSectionId;
          return (
            <div
              key={section.id}
              className={`group flex items-center justify-between gap-2 rounded-[6px] px-2.5 py-2 cursor-pointer ${
                active
                  ? 'bg-[#EEF2FF] text-[#18181B]'
                  : 'text-[#5F5F68] hover:bg-[#F4F4F5] hover:text-[#18181B]'
              }`}
              onClick={() => onSelectSection(section.id)}
            >
              <div className="min-w-0">
                <div
                  className={`text-[12px] font-medium ${
                    active ? 'text-[#2447D8]' : 'text-[#5F5F68]'
                  }`}
                >
                  {section.code || 'Bagian'}
                </div>
                <div className="text-[13px] font-medium truncate text-[#18181B]">
                  {section.title || 'Tanpa judul'}
                </div>
              </div>

              {sections.length > 1 && (
                <button
                  type="button"
                  aria-label={`Hapus ${section.title}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteSection(section.id);
                  }}
                  className="p-1 rounded-[5px] text-[#5F5F68] opacity-60 group-hover:opacity-100 hover:bg-white hover:text-red-600 shrink-0"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          );
        })}
      </div>

      {allIssues.length > 0 && (
        <div className="p-3 border-t border-[#E4E4E7] bg-[#FFFBEB]">
          <div className="flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <div className="space-y-1.5 min-w-0">
              <p className="text-[13px] font-medium text-[#18181B]">
                {allIssues.length} hal perlu diperiksa
              </p>
              <p className="text-[12px] text-[#5F5F68] leading-snug">
                {allIssues[0].message}
              </p>
              {slopIssues > 0 && (
                <button
                  type="button"
                  onClick={onAutoCleanSlop}
                  className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#2447D8] hover:underline"
                >
                  <Wand2 className="w-3.5 h-3.5" />
                  Rapikan gaya bahasa
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}
