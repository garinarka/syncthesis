import { useEffect, useMemo, useRef, useState } from 'react';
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
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const gates = useMemo(() => runAllQualityGates(project), [project]);

  const showToast = (msg: Omit<ToastMessage, 'id'>, durationMs = 4500) => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ id: String(Date.now()), ...msg });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, durationMs);
  };

  useEffect(() => {
    setSavedLabel('Menyimpan...');
    const timer = window.setTimeout(() => {
      const ok = saveProjectToStorage(project);
      setSavedLabel(ok ? 'Tersimpan' : 'Gagal menyimpan');
    }, 350);
    return () => window.clearTimeout(timer);
  }, [project]);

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
      const secIdx = project.sections.findIndex((s) => s.id === id);
      if (secIdx >= 0 && secIdx + 1 < project.slides.length) {
        runViewTransition(() => setActiveSlideIndex(secIdx + 1));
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
    const nextSec = createCustomSection(project.sections.length + 1, 'Bagian Baru');
    setProject((prev) => ({
      ...prev,
      sections: [...prev.sections, nextSec],
      updatedAt: new Date().toISOString(),
    }));
    setActiveSectionId(nextSec.id);
    setViewMode('write');
    showToast({ text: 'Bab baru ditambahkan.' }, 2500);
  };

  const handleDeleteSection = (id: string) => {
    if (project.sections.length <= 1) return;
    const previousSnapshot = project;
    const target = project.sections.find((s) => s.id === id);
    const remaining = project.sections.filter((s) => s.id !== id);
    setProject({
      ...project,
      sections: remaining,
      updatedAt: new Date().toISOString(),
    });
    if (activeSectionId === id) {
      setActiveSectionId(remaining[0]?.id || '');
    }
    showToast({
      text: `Bab "${target?.title || 'Bagian'}" dihapus.`,
      actionLabel: 'Urungkan',
      onAction: () => {
        setProject(previousSnapshot);
        setActiveSectionId(id);
        setToast(null);
      },
    });
  };

  const handleCreateFromPreset = (presetId: ReportPresetId) => {
    const previousSnapshot = project;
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
    runViewTransition(() => {
      setProject(nextProject);
      setActiveSectionId(nextSections[0]?.id || '');
      setActiveSlideIndex(0);
      setViewMode('write');
    });
    showToast({
      text: 'Template baru diterapkan.',
      actionLabel: 'Urungkan',
      onAction: () => {
        setProject(previousSnapshot);
        setActiveSectionId(previousSnapshot.sections[0]?.id || '');
        setToast(null);
      },
    });
  };

  const handleLoadDemo = (demo: SyncThesisProject) => {
    const previousSnapshot = project;
    runViewTransition(() => {
      setProject(demo);
      setActiveSectionId(demo.sections[0]?.id || '');
      setActiveSlideIndex(0);
      setViewMode('slides');
    });
    showToast({
      text: 'Contoh proyek dibuka.',
      actionLabel: 'Urungkan',
      onAction: () => {
        setProject(previousSnapshot);
        setActiveSectionId(previousSnapshot.sections[0]?.id || '');
        setToast(null);
      },
    });
  };

  const handleSyncSlides = () => {
    const synced = syncSlidesFromSections(
      project.sections,
      project.metadata.title,
      project.metadata.subtitle,
      project.theme.rhythm,
      project.slides
    );
    runViewTransition(() => {
      setProject({
        ...project,
        slides: synced,
        updatedAt: new Date().toISOString(),
      });
      setActiveSlideIndex(0);
    });
    showToast({ text: 'Slide disinkronkan. Catatan pembicara tetap tersimpan.' }, 3000);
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
    setProject((prev) => ({
      ...prev,
      metadata: {
        ...prev.metadata,
        title: sanitizeSlopText(prev.metadata.title),
        subtitle: sanitizeSlopText(prev.metadata.subtitle),
      },
      sections: prev.sections.map((s) => ({
        ...s,
        title: sanitizeSlopText(s.title),
        body: sanitizeSlopText(s.body),
        bullets: s.bullets?.map(sanitizeSlopText),
      })),
      slides: prev.slides.map((sl) => ({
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
    }));
    showToast({ text: 'Gaya bahasa dirapikan.' }, 2500);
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
        onChangeView={handleChangeView}
        onToggleInspector={() => setInspectorOpen((prev) => !prev)}
        onSyncSlides={handleSyncSlides}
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
              />
              <ReportPreview project={project} />
            </div>
          )}
        </main>

        {inspectorOpen && (
          <InspectorPanel
            project={project}
            onChangeProject={(next) => runViewTransition(() => setProject(next))}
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
