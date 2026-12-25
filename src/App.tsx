import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ExportModal } from './components/ExportModal';
import { InspectorPanel } from './components/InspectorPanel';
import { NewProjectModal } from './components/NewProjectModal';
import { OutlineSidebar } from './components/OutlineSidebar';
import { ReportPreview } from './components/ReportPreview';
import { SectionEditor } from './components/SectionEditor';
import { SlideCanvas } from './components/SlideCanvas';
import { Toast, ToastMessage } from './components/Toast';
import { TopNav, WorkspaceViewMode } from './components/TopNav';
import { runAllQualityGates, sanitizeSlopText } from './core/gates';
import { COFFEE_STUDY_DEMO } from './core/sample/demoProject';
import {
  buildSectionsFromPreset,
  createCustomSection,
  syncSlidesFromSections,
} from './core/templates/reportPresets';
import { ReportPresetId, ReportSection, SyncThesisProject } from './types/project';
import { loadSavedProject, saveProjectToStorage } from './utils/storage';
import { runViewTransition } from './utils/viewTransition';

type UndoEntry =
  | {
      kind: 'restore-section';
      section: ReportSection;
      index: number;
      label: string;
    }
  | {
      kind: 'snapshot';
      project: SyncThesisProject;
      label: string;
    };

const MAX_UNDO_STEPS = 30;

export function App() {
  const [project, setProject] = useState<SyncThesisProject>(
    () => loadSavedProject() || COFFEE_STUDY_DEMO
  );
  const [viewMode, setViewMode] = useState<WorkspaceViewMode>('slides');
  const [activeSectionId, setActiveSectionId] = useState<string>(
    () => (loadSavedProject() || COFFEE_STUDY_DEMO).sections[0]?.id || ''
  );
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [inspectorOpen, setInspectorOpen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const [newProjectOpen, setNewProjectOpen] = useState(false);
  const [savedLabel, setSavedLabel] = useState('Tersimpan');
  const [undoStack, setUndoStack] = useState<UndoEntry[]>([]);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const latestProjectRef = useRef<SyncThesisProject>(project);
  latestProjectRef.current = project;

  const gates = useMemo(() => runAllQualityGates(project), [project]);

  const persistImmediately = useCallback((nextProject: SyncThesisProject) => {
    const ok = saveProjectToStorage(nextProject);
    setSavedLabel(ok ? 'Tersimpan' : 'Gagal menyimpan');
  }, []);

  const showToast = useCallback((msg: Omit<ToastMessage, 'id'>, durationMs = 4500) => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ id: String(Date.now()), ...msg });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, durationMs);
  }, []);

  const pushUndo = useCallback((entry: UndoEntry) => {
    setUndoStack((prev) => [...prev.slice(-(MAX_UNDO_STEPS - 1)), entry]);
  }, []);

  const handleUndo = useCallback(() => {
    setUndoStack((prev) => {
      if (prev.length === 0) return prev;
      const last = prev[prev.length - 1];
      const rest = prev.slice(0, -1);

      if (last.kind === 'restore-section') {
        const current = latestProjectRef.current;
        const alreadyPresent = current.sections.some((s) => s.id === last.section.id);
        if (!alreadyPresent) {
          const nextSections = [...current.sections];
          const insertAt = Math.min(last.index, nextSections.length);
          nextSections.splice(insertAt, 0, last.section);
          const restored: SyncThesisProject = {
            ...current,
            sections: nextSections,
            updatedAt: new Date().toISOString(),
          };
          setProject(restored);
          persistImmediately(restored);
          setActiveSectionId(last.section.id);
        }
      } else {
        setProject(last.project);
        persistImmediately(last.project);
        setActiveSectionId(last.project.sections[0]?.id || '');
      }

      showToast({ text: `Dibatalkan: ${last.label}` }, 2600);
      return rest;
    });
  }, [persistImmediately, showToast]);

  useEffect(() => {
    setSavedLabel('Menyimpan...');
    const timer = window.setTimeout(() => {
      persistImmediately(project);
    }, 250);
    return () => window.clearTimeout(timer);
  }, [project, persistImmediately]);

  useEffect(() => {
    const flushNow = () => {
      saveProjectToStorage(latestProjectRef.current);
    };
    const onVisibility = () => {
      if (document.visibilityState === 'hidden') flushNow();
    };
    window.addEventListener('pagehide', flushNow);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      window.removeEventListener('pagehide', flushNow);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!(e.ctrlKey || e.metaKey) || e.key.toLowerCase() !== 'z' || e.shiftKey) return;
      const tag = (e.target as HTMLElement | null)?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea') return;
      if (undoStack.length > 0) {
        e.preventDefault();
        handleUndo();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [undoStack.length, handleUndo]);

  const activeSection =
    project.sections.find((s) => s.id === activeSectionId) || project.sections[0];

  const handleChangeView = (nextMode: WorkspaceViewMode) => {
    runViewTransition(() => {
      setViewMode(nextMode);
    });
  };

  const handleSelectSlide = (idx: number) => {
    runViewTransition(() => {
      setActiveSlideIndex(idx);
    });
  };

  const handleSelectSection = (id: string) => {
    setActiveSectionId(id);
    if (viewMode === 'slides') {
      const slideIdx = project.slides.findIndex(
        (sl) => sl.sourceSectionId === id || sl.id === `slide-${id}`
      );
      if (slideIdx >= 0) {
        runViewTransition(() => setActiveSlideIndex(slideIdx));
      }
    }
  };

  const handleUpdateSection = (patch: Partial<ReportSection>) => {
    if (!activeSection) return;
    setProject((prev) => ({
      ...prev,
      sections: prev.sections.map((s) =>
        s.id === activeSection.id ? { ...s, ...patch } : s
      ),
      updatedAt: new Date().toISOString(),
    }));
  };

  const handleAddSection = () => {
    const previous = project;
    const nextSec = createCustomSection(project.sections.length + 1, 'Bagian Baru');
    const nextProject: SyncThesisProject = {
      ...project,
      sections: [...project.sections, nextSec],
      updatedAt: new Date().toISOString(),
    };
    pushUndo({ kind: 'snapshot', project: previous, label: 'tambah bab' });
    setProject(nextProject);
    persistImmediately(nextProject);
    setActiveSectionId(nextSec.id);
    setViewMode('write');
    showToast({ text: 'Bab baru ditambahkan.' }, 2500);
  };

  const handleDeleteSection = (id: string) => {
    if (project.sections.length <= 1) return;
    const idx = project.sections.findIndex((s) => s.id === id);
    if (idx < 0) return;
    const target = project.sections[idx];
    const remaining = project.sections.filter((s) => s.id !== id);
    const nextProject: SyncThesisProject = {
      ...project,
      sections: remaining,
      updatedAt: new Date().toISOString(),
    };

    pushUndo({
      kind: 'restore-section',
      section: target,
      index: idx,
      label: `hapus "${target.title || 'Bagian'}"`,
    });
    setProject(nextProject);
    persistImmediately(nextProject);
    if (activeSectionId === id) {
      setActiveSectionId(remaining[0]?.id || '');
    }
    showToast({
      text: `Bab "${target.title || 'Bagian'}" dihapus.`,
      actionLabel: 'Urungkan',
      onAction: handleUndo,
    });
  };

  const handleCreateFromPreset = (presetId: ReportPresetId) => {
    const previous = project;
    const nextSections = buildSectionsFromPreset(presetId);
    const nextSlides = syncSlidesFromSections(
      nextSections,
      'Judul Proyek Baru',
      'Ringkasan singkat isi laporan dan tujuan pembahasan.',
      project.theme.rhythm
    );
    const nextProject: SyncThesisProject = {
      ...project,
      id: `proj-${Date.now()}`,
      presetId,
      metadata: {
        ...project.metadata,
        title: 'Judul Proyek Baru',
        subtitle: 'Ringkasan singkat isi laporan dan tujuan pembahasan.',
      },
      sections: nextSections,
      slides: nextSlides,
      updatedAt: new Date().toISOString(),
    };
    pushUndo({ kind: 'snapshot', project: previous, label: 'ganti template' });
    runViewTransition(() => {
      setProject(nextProject);
      setActiveSectionId(nextSections[0]?.id || '');
      setActiveSlideIndex(0);
      setViewMode('write');
    });
    persistImmediately(nextProject);
    showToast({
      text: 'Template baru diterapkan.',
      actionLabel: 'Urungkan',
      onAction: handleUndo,
    });
  };

  const handleLoadDemo = (demo: SyncThesisProject) => {
    const previous = project;
    pushUndo({ kind: 'snapshot', project: previous, label: 'buka contoh proyek' });
    runViewTransition(() => {
      setProject(demo);
      setActiveSectionId(demo.sections[0]?.id || '');
      setActiveSlideIndex(0);
      setViewMode('slides');
    });
    persistImmediately(demo);
    showToast({
      text: 'Contoh proyek dibuka.',
      actionLabel: 'Urungkan',
      onAction: handleUndo,
    });
  };

  const handleSyncSlides = () => {
    const sectionIds = new Set(project.sections.map((s) => s.id));
    const orphanedManual = project.slides.filter(
      (s) => s.manuallyEdited && s.sourceSectionId && !sectionIds.has(s.sourceSectionId)
    );
    if (orphanedManual.length > 0) {
      const ok = window.confirm(
        `Bab asal untuk ${orphanedManual.length} slide buatan tangan sudah dihapus. Sinkronkan akan menghapus slide tersebut dari dek (masih bisa diurungkan). Lanjutkan?`
      );
      if (!ok) return;
    }

    const previous = project;
    const synced = syncSlidesFromSections(
      project.sections,
      project.metadata.title,
      project.metadata.subtitle,
      project.theme.rhythm,
      project.slides
    );
    const nextProject: SyncThesisProject = {
      ...project,
      slides: synced,
      updatedAt: new Date().toISOString(),
    };
    pushUndo({ kind: 'snapshot', project: previous, label: 'sinkronkan slide' });
    runViewTransition(() => {
      setProject(nextProject);
      setActiveSlideIndex((curr) => Math.min(curr, Math.max(0, synced.length - 1)));
    });
    persistImmediately(nextProject);
    showToast({
      text: 'Slide disinkronkan. Catatan pembicara dan slide buatan tangan tetap aman.',
      actionLabel: 'Urungkan',
      onAction: handleUndo,
    });
  };

  const handleResetSlideFromSection = (slideId: string) => {
    const previous = project;
    const unlockedSlides = project.slides.map((s) =>
      s.id === slideId ? { ...s, manuallyEdited: false } : s
    );
    const rebuilt = syncSlidesFromSections(
      project.sections,
      project.metadata.title,
      project.metadata.subtitle,
      project.theme.rhythm,
      unlockedSlides
    );
    const nextProject: SyncThesisProject = {
      ...project,
      slides: rebuilt,
      updatedAt: new Date().toISOString(),
    };
    pushUndo({ kind: 'snapshot', project: previous, label: 'reset slide dari bab' });
    runViewTransition(() => {
      setProject(nextProject);
      setActiveSlideIndex((curr) => Math.min(curr, Math.max(0, rebuilt.length - 1)));
    });
    persistImmediately(nextProject);
    showToast({
      text: 'Slide diperbarui ulang mengikuti isi bab terbaru.',
      actionLabel: 'Urungkan',
      onAction: handleUndo,
    });
  };

  const handleUpdateSpeakerNotes = (slideId: string, notes: string) => {
    setProject((prev) => ({
      ...prev,
      slides: prev.slides.map((s) =>
        s.id === slideId ? { ...s, speakerNotes: notes } : s
      ),
    }));
  };

  const handleAutoCleanSlop = () => {
    const previous = project;
    const nextProject: SyncThesisProject = {
      ...project,
      metadata: {
        ...project.metadata,
        title: sanitizeSlopText(project.metadata.title),
        subtitle: sanitizeSlopText(project.metadata.subtitle),
      },
      sections: project.sections.map((s) => ({
        ...s,
        title: sanitizeSlopText(s.title),
        body: sanitizeSlopText(s.body),
        bullets: s.bullets?.map(sanitizeSlopText),
      })),
      slides: project.slides.map((sl) => ({
        ...sl,
        actionTitle: sanitizeSlopText(sl.actionTitle),
        subtitle: sl.subtitle ? sanitizeSlopText(sl.subtitle) : undefined,
        speakerNotes: sanitizeSlopText(sl.speakerNotes),
        cards: sl.cards?.map((c) => ({
          ...c,
          title: sanitizeSlopText(c.title),
          body: sanitizeSlopText(c.body),
        })),
      })),
      updatedAt: new Date().toISOString(),
    };
    pushUndo({ kind: 'snapshot', project: previous, label: 'rapikan gaya bahasa' });
    setProject(nextProject);
    persistImmediately(nextProject);
    showToast({
      text: 'Gaya bahasa dirapikan.',
      actionLabel: 'Urungkan',
      onAction: handleUndo,
    });
  };

  return (
    <div className="min-h-screen bg-[#F4F4F5] text-[#18181B] flex flex-col">
      <a
        href="#main-workspace"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-3 focus:py-2 focus:rounded-[6px] focus:bg-[#2447D8] focus:text-white focus:text-[13px] focus:font-medium"
      >
        Lewati ke isi utama
      </a>

      <TopNav
        project={project}
        viewMode={viewMode}
        inspectorOpen={inspectorOpen}
        savedLabel={savedLabel}
        canUndo={undoStack.length > 0}
        onUndo={handleUndo}
        onChangeView={handleChangeView}
        onToggleInspector={() => setInspectorOpen((prev) => !prev)}
        onOpenNewProject={() => setNewProjectOpen(true)}
        onOpenExport={() => setExportOpen(true)}
      />

      <div
        role="tablist"
        aria-label="Navigasi tampilan ponsel"
        className="lg:hidden border-b border-[#E4E4E7] bg-white px-4 py-2 flex items-center justify-between gap-2"
      >
        <div className="grid grid-cols-3 bg-[#F4F4F5] border border-[#E4E4E7] rounded-[6px] p-0.5 flex-1">
          {(
            [
              { id: 'write', label: 'Tulis' },
              { id: 'slides', label: 'Slide' },
              { id: 'report', label: 'Laporan' },
            ] as Array<{ id: WorkspaceViewMode; label: string }>
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={viewMode === tab.id}
              onClick={() => handleChangeView(tab.id)}
              className={`py-1.5 text-[13px] font-medium rounded-[5px] ${
                viewMode === tab.id
                  ? 'bg-white text-[#18181B] shadow-sm'
                  : 'text-[#5F5F68]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 flex flex-col lg:flex-row min-h-0">
        <div className={viewMode === 'write' ? 'block lg:flex' : 'hidden lg:flex'}>
          <OutlineSidebar
            sections={project.sections}
            activeSectionId={activeSection?.id || ''}
            gates={gates}
            onSelectSection={handleSelectSection}
            onAddSection={handleAddSection}
            onDeleteSection={handleDeleteSection}
            onAutoCleanSlop={handleAutoCleanSlop}
          />
        </div>

        <main
          id="main-workspace"
          tabIndex={-1}
          className="flex-1 min-w-0 flex flex-col xl:flex-row min-h-0 focus:outline-none"
        >
          {viewMode === 'write' && activeSection && (
            <SectionEditor section={activeSection} onUpdate={handleUpdateSection} />
          )}

          {viewMode === 'slides' && (
            <SlideCanvas
              project={project}
              activeSlideIndex={activeSlideIndex}
              onSelectSlide={handleSelectSlide}
              onUpdateSpeakerNotes={handleUpdateSpeakerNotes}
              onSyncSlides={handleSyncSlides}
              onResetSlide={handleResetSlideFromSection}
            />
          )}

          {viewMode === 'report' && <ReportPreview project={project} />}

          {viewMode === 'split' && (
            <div className="flex-1 min-w-0 grid grid-cols-1 xl:grid-cols-2 divide-y xl:divide-y-0 xl:divide-x divide-[#E4E4E7] min-h-0">
              <SlideCanvas
                project={project}
                activeSlideIndex={activeSlideIndex}
                onSelectSlide={handleSelectSlide}
                onUpdateSpeakerNotes={handleUpdateSpeakerNotes}
                onSyncSlides={handleSyncSlides}
                onResetSlide={handleResetSlideFromSection}
              />
              <ReportPreview project={project} />
            </div>
          )}
        </main>

        {inspectorOpen && (
          <InspectorPanel
            project={project}
            onChangeProject={(next) => {
              runViewTransition(() => setProject(next));
              persistImmediately(next);
            }}
            onClose={() => setInspectorOpen(false)}
          />
        )}
      </div>

      <NewProjectModal
        isOpen={newProjectOpen}
        onClose={() => setNewProjectOpen(false)}
        onCreateFromPreset={handleCreateFromPreset}
        onLoadDemo={handleLoadDemo}
      />

      <ExportModal
        project={project}
        isOpen={exportOpen}
        onClose={() => setExportOpen(false)}
      />

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}

export default App;
