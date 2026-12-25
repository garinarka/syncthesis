import { IconAlert, IconPlus, IconPolish, IconTrash } from '../icons/SyncThesisIcons';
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

function isSectionEmpty(sec: ReportSection): boolean {
  const hasBody = sec.body.trim().length >= 15;
  const hasBullets = Boolean(sec.bullets && sec.bullets.some((b) => b.trim().length > 0));
  const hasCode = Boolean(sec.codeBlocks && sec.codeBlocks.length > 0);
  const hasTable = Boolean(sec.table && sec.table.rows.length > 0);
  return !hasBody && !hasBullets && !hasCode && !hasTable;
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
          <IconPlus size={14} />
          Tambah
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-2 space-y-1">
        {sections.map((section) => {
          const active = section.id === activeSectionId;
          const empty = isSectionEmpty(section);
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
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <span
                    className={`text-[12px] font-medium ${
                      active ? 'text-[#2447D8]' : 'text-[#5F5F68]'
                    }`}
                  >
                    {section.code || 'Bagian'}
                  </span>
                  {empty && (
                    <span className="text-[11px] px-1.5 py-0.5 rounded bg-[#F4F4F5] text-[#5F5F68]">
                      Kosong
                    </span>
                  )}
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
                  className="min-w-[32px] min-h-[32px] flex items-center justify-center rounded-[5px] text-[#5F5F68] opacity-70 group-hover:opacity-100 hover:bg-white hover:text-red-600 shrink-0"
                >
                  <IconTrash size={14} />
                </button>
              )}
            </div>
          );
        })}
      </div>

      {allIssues.length > 0 && (
        <div className="p-3 border-t border-[#E4E4E7] bg-[#FFFBEB]">
          <div className="flex items-start gap-2">
            <IconAlert size={16} className="text-amber-700 shrink-0 mt-0.5" />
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
                  <IconPolish size={14} />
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
