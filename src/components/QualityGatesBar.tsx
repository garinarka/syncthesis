import { AlertTriangle, CheckCircle2, Sparkles, Wand2 } from 'lucide-react';
import { useState } from 'react';
import { GateSummary } from '../types/project';

interface QualityGatesBarProps {
  gates: GateSummary[];
  onAutoCleanSlop: () => void;
}

export function QualityGatesBar({ gates, onAutoCleanSlop }: QualityGatesBarProps) {
  const [expanded, setExpanded] = useState(false);
  const allIssues = gates.flatMap((g) => g.issues);
  const hasSlopIssues = gates.find((g) => g.gate === 'antislop')?.issues.length ?? 0;

  return (
    <div className="border-b border-zinc-800 bg-zinc-900/70 px-4 py-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          {gates.map((gate) => (
            <button
              key={gate.gate}
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border transition ${
                gate.passed
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                  : 'bg-amber-500/10 border-amber-500/40 text-amber-300'
              }`}
            >
              {gate.passed ? (
                <CheckCircle2 className="w-3.5 h-3.5" />
              ) : (
                <AlertTriangle className="w-3.5 h-3.5" />
              )}
              <span>{gate.label}</span>
              <span className="opacity-80">{gate.score}%</span>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          {hasSlopIssues > 0 && (
            <button
              type="button"
              onClick={onAutoCleanSlop}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 text-amber-300 text-xs font-medium transition"
            >
              <Wand2 className="w-3.5 h-3.5" />
              Bersihkan Slop
            </button>
          )}
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="text-xs text-zinc-400 hover:text-zinc-200 flex items-center gap-1"
          >
            <Sparkles className="w-3.5 h-3.5" />
            {allIssues.length === 0
              ? 'Semua gate lolos'
              : `${allIssues.length} catatan audit (${expanded ? 'tutup' : 'lihat'})`}
          </button>
        </div>
      </div>

      {expanded && allIssues.length > 0 && (
        <div className="mt-2.5 pt-2.5 border-t border-zinc-800 grid gap-1.5 max-h-40 overflow-y-auto">
          {allIssues.map((issue) => (
            <div
              key={issue.id}
              className="text-xs bg-zinc-950/80 border border-zinc-800 rounded-md px-3 py-1.5 flex items-start justify-between gap-3"
            >
              <div>
                <span className="font-semibold text-amber-300 mr-2">[{issue.location}]</span>
                <span className="text-zinc-200">{issue.message}</span>
                {issue.suggestion && (
                  <span className="text-zinc-400 ml-1.5">Saran: {issue.suggestion}</span>
                )}
              </div>
              <span className="uppercase text-[10px] px-1.5 py-0.5 rounded bg-zinc-800 text-zinc-300 shrink-0">
                {issue.gate}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
