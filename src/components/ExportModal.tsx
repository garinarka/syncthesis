import { saveAs } from 'file-saver';
import {
  FileCode2,
  FileSpreadsheet,
  FileText,
  Presentation,
  Printer,
  ScrollText,
  X,
} from 'lucide-react';
import { useState } from 'react';
import {
  exportDocxBlob,
  exportLatexSource,
  exportPptxBlob,
  exportPresenterScriptMarkdown,
  exportReportMarkdown,
  openPrintPdfDialog,
} from '../core/exporters';
import { SyncThesisProject } from '../types/project';

interface ExportModalProps {
  project: SyncThesisProject;
  isOpen: boolean;
  onClose: () => void;
}

function slugify(text: string): string {
  return (
    text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '_')
      .replace(/^_|_$/g, '')
      .slice(0, 48) || 'syncthesis_project'
  );
}

export function ExportModal({ project, isOpen, onClose }: ExportModalProps) {
  const [busyKey, setBusyKey] = useState<string | null>(null);

  if (!isOpen) return null;

  const baseName = slugify(project.metadata.title);

  const handlePptx = async () => {
    setBusyKey('pptx');
    try {
      const blob = await exportPptxBlob(project);
      saveAs(blob, `${baseName}_Morph.pptx`);
    } finally {
      setBusyKey(null);
    }
  };

  const handleDocx = async () => {
    setBusyKey('docx');
    try {
      const blob = await exportDocxBlob(project);
      saveAs(blob, `${baseName}_Laporan.docx`);
    } finally {
      setBusyKey(null);
    }
  };

  const handleMarkdown = () => {
    const md = exportReportMarkdown(project);
    saveAs(new Blob([md], { type: 'text/markdown;charset=utf-8' }), `${baseName}_Laporan.md`);
  };

  const handleScript = () => {
    const md = exportPresenterScriptMarkdown(project);
    saveAs(new Blob([md], { type: 'text/markdown;charset=utf-8' }), `${baseName}_Naskah_Pembicara.md`);
  };

  const handleLatex = () => {
    const tex = exportLatexSource(project);
    saveAs(new Blob([tex], { type: 'application/x-tex;charset=utf-8' }), `${baseName}_Overleaf.tex`);
  };

  const handlePrintPdf = () => {
    openPrintPdfDialog(project);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-zinc-950 border border-zinc-800 rounded-2xl max-w-lg w-full p-5 shadow-2xl space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-zinc-100">Export Paket SyncThesis</h2>
            <p className="text-xs text-zinc-400">
              Seluruh file dirender 100% di browser tanpa unggah ke server.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-zinc-400 hover:bg-zinc-900 hover:text-zinc-100"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <button
            type="button"
            disabled={busyKey !== null}
            onClick={handlePptx}
            className="text-left p-3.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/40 transition"
          >
            <div className="flex items-center gap-2 text-amber-300 font-semibold text-xs">
              <Presentation className="w-4 h-4" />
              {busyKey === 'pptx' ? 'Merakit Morph...' : 'PowerPoint (.pptx)'}
            </div>
            <p className="text-[11px] text-zinc-400 mt-1">
              Editable native dengan transisi Morph OOXML (p159:morph) dan tema topik aktif.
            </p>
          </button>

          <button
            type="button"
            disabled={busyKey !== null}
            onClick={handleDocx}
            className="text-left p-3.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 transition"
          >
            <div className="flex items-center gap-2 text-zinc-100 font-semibold text-xs">
              <FileText className="w-4 h-4 text-sky-400" />
              {busyKey === 'docx' ? 'Menyusun DOCX...' : 'Word Akademik (.docx)'}
            </div>
            <p className="text-[11px] text-zinc-400 mt-1">
              Margin standar preset, tabel rapi, daftar pustaka, dan blok kode monospace.
            </p>
          </button>

          <button
            type="button"
            onClick={handleMarkdown}
            className="text-left p-3.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 transition"
          >
            <div className="flex items-center gap-2 text-zinc-100 font-semibold text-xs">
              <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
              Laporan Markdown (.md)
            </div>
            <p className="text-[11px] text-zinc-400 mt-1">
              Siap untuk GitHub README, Notion, Obsidian, atau dokumentasi tugas.
            </p>
          </button>

          <button
            type="button"
            onClick={handleLatex}
            className="text-left p-3.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 transition"
          >
            <div className="flex items-center gap-2 text-zinc-100 font-semibold text-xs">
              <FileCode2 className="w-4 h-4 text-indigo-400" />
              LaTeX Overleaf (.tex)
            </div>
            <p className="text-[11px] text-zinc-400 mt-1">
              Lengkap dengan paket geometry, booktabs, dan listings untuk kode.
            </p>
          </button>

          <button
            type="button"
            onClick={handlePrintPdf}
            className="text-left p-3.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 transition"
          >
            <div className="flex items-center gap-2 text-zinc-100 font-semibold text-xs">
              <Printer className="w-4 h-4 text-rose-400" />
              Cetak PDF Vektor (A4)
            </div>
            <p className="text-[11px] text-zinc-400 mt-1">
              Membuka dialog cetak browser beresolusi tinggi dengan aturan @page.
            </p>
          </button>

          <button
            type="button"
            onClick={handleScript}
            className="text-left p-3.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 transition"
          >
            <div className="flex items-center gap-2 text-zinc-100 font-semibold text-xs">
              <ScrollText className="w-4 h-4 text-teal-400" />
              Naskah Pembicara (.md)
            </div>
            <p className="text-[11px] text-zinc-400 mt-1">
              Kumpulan catatan bicara per slide untuk latihan presentasi kelompok.
            </p>
          </button>
        </div>
      </div>
    </div>
  );
}
