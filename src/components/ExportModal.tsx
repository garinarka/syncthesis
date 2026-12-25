import { saveAs } from 'file-saver';
import { useEffect, useState } from 'react';
import {
  exportLatexSource,
  exportPresenterScriptMarkdown,
  exportReportMarkdown,
  openPrintPdfDialog,
} from '../core/exporters/lightExporters';
import {
  IconClose,
  IconLatex,
  IconMarkdown,
  IconPrint,
  IconScript,
  IconSlide,
  IconWord,
} from '../icons/SyncThesisIcons';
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
  const [exportError, setExportError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const baseName = slugify(project.metadata.title);

  const handlePptx = async () => {
    setExportError('');
    setBusyKey('pptx');
    try {
      const { exportPptxBlob } = await import('../core/exporters/pptxExporter');
      const blob = await exportPptxBlob(project);
      saveAs(blob, `${baseName}_Slide.pptx`);
    } catch {
      setExportError('Gagal membuat file PowerPoint. Pastikan minimal ada 1 slide lalu coba lagi.');
    } finally {
      setBusyKey(null);
    }
  };

  const handleDocx = async () => {
    setExportError('');
    setBusyKey('docx');
    try {
      const { exportDocxBlob } = await import('../core/exporters/docxExporter');
      const blob = await exportDocxBlob(project);
      saveAs(blob, `${baseName}_Laporan.docx`);
    } catch {
      setExportError('Gagal membuat file Word. Periksa isi bab laporan lalu coba lagi.');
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
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="export-modal-title"
      className="fixed inset-0 z-50 bg-black/35 flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="animate-modal-in bg-white border border-[#E4E4E7] rounded-[10px] max-w-lg w-full p-6 shadow-xl space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="export-modal-title" className="text-[18px] font-semibold text-[#18181B]">
              Unduh Dokumen & Slide
            </h2>
            <p className="text-[13px] text-[#5F5F68] mt-1">
              Semua berkas diproses langsung di perangkat Anda. Tekan Esc untuk menutup.
            </p>
          </div>
          <button
            type="button"
            aria-label="Tutup dialog ekspor"
            onClick={onClose}
            className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-[6px] text-[#5F5F68] hover:bg-[#F4F4F5] hover:text-[#18181B]"
          >
            <IconClose size={16} />
          </button>
        </div>

        {exportError && (
          <div
            role="alert"
            className="text-[13px] text-red-700 bg-red-50 border border-red-200 rounded-[6px] px-3 py-2"
          >
            {exportError}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <button
            type="button"
            disabled={busyKey !== null}
            onClick={handlePptx}
            style={{ animationDelay: '0ms' }}
            className="animate-card-stagger text-left p-3.5 rounded-[8px] border border-[#2447D8]/40 bg-[#F8FAFF] hover:border-[#2447D8] disabled:opacity-50"
          >
            <div className="flex items-center gap-2 text-[#2447D8] font-semibold text-[14px]">
              <IconSlide size={16} />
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
            style={{ animationDelay: '40ms' }}
            className="animate-card-stagger text-left p-3.5 rounded-[8px] border border-[#E4E4E7] bg-white hover:border-[#2447D8] disabled:opacity-50"
          >
            <div className="flex items-center gap-2 text-[#18181B] font-semibold text-[14px]">
              <IconWord size={16} className="text-[#2447D8]" />
              {busyKey === 'docx' ? 'Menyiapkan Word...' : 'Word (.docx)'}
            </div>
            <p className="text-[12px] text-[#5F5F68] mt-1">
              Laporan lengkap dengan margin standar, tabel, dan blok kode.
            </p>
          </button>

          <button
            type="button"
            onClick={handlePrintPdf}
            style={{ animationDelay: '80ms' }}
            className="animate-card-stagger text-left p-3.5 rounded-[8px] border border-[#E4E4E7] bg-white hover:border-[#2447D8]"
          >
            <div className="flex items-center gap-2 text-[#18181B] font-semibold text-[14px]">
              <IconPrint size={16} className="text-[#5F5F68]" />
              Cetak PDF
            </div>
            <p className="text-[12px] text-[#5F5F68] mt-1">
              Simpan langsung sebagai PDF siap kumpul atau dicetak.
            </p>
          </button>

          <button
            type="button"
            onClick={handleLatex}
            style={{ animationDelay: '120ms' }}
            className="animate-card-stagger text-left p-3.5 rounded-[8px] border border-[#E4E4E7] bg-white hover:border-[#2447D8]"
          >
            <div className="flex items-center gap-2 text-[#18181B] font-semibold text-[14px]">
              <IconLatex size={16} className="text-[#5F5F68]" />
              LaTeX (.tex)
            </div>
            <p className="text-[12px] text-[#5F5F68] mt-1">
              Siap dikompilasi di Overleaf lengkap dengan tabel dan kode.
            </p>
          </button>

          <button
            type="button"
            onClick={handleMarkdown}
            style={{ animationDelay: '160ms' }}
            className="animate-card-stagger text-left p-3.5 rounded-[8px] border border-[#E4E4E7] bg-white hover:border-[#2447D8]"
          >
            <div className="flex items-center gap-2 text-[#18181B] font-semibold text-[14px]">
              <IconMarkdown size={16} className="text-[#5F5F68]" />
              Markdown (.md)
            </div>
            <p className="text-[12px] text-[#5F5F68] mt-1">
              Cocok untuk dokumentasi GitHub, Notion, atau catatan kuliah.
            </p>
          </button>

          <button
            type="button"
            onClick={handleScript}
            style={{ animationDelay: '200ms' }}
            className="animate-card-stagger text-left p-3.5 rounded-[8px] border border-[#E4E4E7] bg-white hover:border-[#2447D8]"
          >
            <div className="flex items-center gap-2 text-[#18181B] font-semibold text-[14px]">
              <IconScript size={16} className="text-[#5F5F68]" />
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
