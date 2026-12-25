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
  exportLatexSource,
  exportPresenterScriptMarkdown,
  exportReportMarkdown,
  openPrintPdfDialog,
} from '../core/exporters/lightExporters';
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
      .slice(0, 48) || 'dokumen_syncthesis'
  );
}

export function ExportModal({ project, isOpen, onClose }: ExportModalProps) {
  const [busyKey, setBusyKey] = useState<string | null>(null);

  if (!isOpen) return null;

  const baseName = slugify(project.metadata.title);

  const handlePptx = async () => {
    setBusyKey('pptx');
    try {
      const { exportPptxBlob } = await import('../core/exporters/pptxExporter');
      const blob = await exportPptxBlob(project);
      saveAs(blob, `${baseName}_Slide.pptx`);
    } finally {
      setBusyKey(null);
    }
  };

  const handleDocx = async () => {
    setBusyKey('docx');
    try {
      const { exportDocxBlob } = await import('../core/exporters/docxExporter');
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
    saveAs(
      new Blob([md], { type: 'text/markdown;charset=utf-8' }),
      `${baseName}_Naskah_Pembicara.md`
    );
  };

  const handleLatex = () => {
    const tex = exportLatexSource(project);
    saveAs(new Blob([tex], { type: 'application/x-tex;charset=utf-8' }), `${baseName}.tex`);
  };

  const handlePrintPdf = () => {
    openPrintPdfDialog(project);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/35 flex items-center justify-center p-4">
      <div className="animate-modal-in bg-white border border-[#E4E4E7] rounded-[10px] max-w-lg w-full p-6 shadow-xl space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-[18px] font-semibold text-[#18181B]">Unduh Dokumen & Slide</h2>
            <p className="text-[13px] text-[#5F5F68] mt-1">
              Semua berkas diproses langsung di perangkat Anda tanpa diunggah ke mana pun.
            </p>
          </div>
          <button
            type="button"
            aria-label="Tutup dialog ekspor"
            onClick={onClose}
            className="p-1.5 rounded-[6px] text-[#5F5F68] hover:bg-[#F4F4F5] hover:text-[#18181B]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <button
            type="button"
            disabled={busyKey !== null}
            onClick={handlePptx}
            className="text-left p-3.5 rounded-[8px] border border-[#2447D8]/40 bg-[#F8FAFF] hover:border-[#2447D8] disabled:opacity-50"
          >
            <div className="flex items-center gap-2 text-[#2447D8] font-semibold text-[14px]">
              <Presentation className="w-4 h-4" />
              {busyKey === 'pptx' ? 'Menyiapkan slide...' : 'PowerPoint (.pptx)'}
            </div>
            <p className="text-[12px] text-[#5F5F68] mt-1">
              Slide rapi dengan transisi Morph yang tetap bisa diedit penuh.
            </p>
          </button>

          <button
            type="button"
            disabled={busyKey !== null}
            onClick={handleDocx}
            className="text-left p-3.5 rounded-[8px] border border-[#E4E4E7] bg-white hover:border-[#2447D8] disabled:opacity-50"
          >
            <div className="flex items-center gap-2 text-[#18181B] font-semibold text-[14px]">
              <FileText className="w-4 h-4 text-[#2447D8]" />
              {busyKey === 'docx' ? 'Menyiapkan Word...' : 'Word (.docx)'}
            </div>
            <p className="text-[12px] text-[#5F5F68] mt-1">
              Laporan lengkap dengan margin standar, tabel, dan blok kode.
            </p>
          </button>

          <button
            type="button"
            onClick={handlePrintPdf}
            className="text-left p-3.5 rounded-[8px] border border-[#E4E4E7] bg-white hover:border-[#2447D8]"
          >
            <div className="flex items-center gap-2 text-[#18181B] font-semibold text-[14px]">
              <Printer className="w-4 h-4 text-[#5F5F68]" />
              Cetak PDF
            </div>
            <p className="text-[12px] text-[#5F5F68] mt-1">
              Simpan langsung sebagai PDF siap kumpul atau dicetak.
            </p>
          </button>

          <button
            type="button"
            onClick={handleLatex}
            className="text-left p-3.5 rounded-[8px] border border-[#E4E4E7] bg-white hover:border-[#2447D8]"
          >
            <div className="flex items-center gap-2 text-[#18181B] font-semibold text-[14px]">
              <FileCode2 className="w-4 h-4 text-[#5F5F68]" />
              LaTeX (.tex)
            </div>
            <p className="text-[12px] text-[#5F5F68] mt-1">
              Siap dikompilasi di Overleaf lengkap dengan tabel dan kode.
            </p>
          </button>

          <button
            type="button"
            onClick={handleMarkdown}
            className="text-left p-3.5 rounded-[8px] border border-[#E4E4E7] bg-white hover:border-[#2447D8]"
          >
            <div className="flex items-center gap-2 text-[#18181B] font-semibold text-[14px]">
              <FileSpreadsheet className="w-4 h-4 text-[#5F5F68]" />
              Markdown (.md)
            </div>
            <p className="text-[12px] text-[#5F5F68] mt-1">
              Cocok untuk dokumentasi GitHub, Notion, atau catatan kuliah.
            </p>
          </button>

          <button
            type="button"
            onClick={handleScript}
            className="text-left p-3.5 rounded-[8px] border border-[#E4E4E7] bg-white hover:border-[#2447D8]"
          >
            <div className="flex items-center gap-2 text-[#18181B] font-semibold text-[14px]">
              <ScrollText className="w-4 h-4 text-[#5F5F68]" />
              Naskah Pembicara (.md)
            </div>
            <p className="text-[12px] text-[#5F5F68] mt-1">
              Catatan presentasi per slide untuk latihan bicara.
            </p>
          </button>
        </div>
      </div>
    </div>
  );
}
