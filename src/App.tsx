import { useMemo, useState } from 'react';
import { ExportModal } from './components/ExportModal';
import { QualityGatesBar } from './components/QualityGatesBar';
import { ReportPreview } from './components/ReportPreview';
import { SlideCanvas } from './components/SlideCanvas';
import { TopNav, WorkspaceViewMode } from './components/TopNav';
import { WorkspaceSidebar } from './components/WorkspaceSidebar';
import { runAllQualityGates, sanitizeSlopText } from './core/gates';
import { DEMO_PROJECTS, ETER_COFFEE_DEMO } from './core/sample/demoProject';
import { buildSectionsFromPreset, syncSlidesFromSections } from './core/templates/reportPresets';
import { ReportPresetId, SyncThesisProject } from './types/project';

export function App() {
  const [project, setProject] = useState<SyncThesisProject>(ETER_COFFEE_DEMO);
  const [viewMode, setViewMode] = useState<WorkspaceViewMode>('split');
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [exportOpen, setExportOpen] = useState(false);

  const gates = useMemo(() => runAllQualityGates(project), [project]);

  const handleSelectDemo = (demoId: string) => {
    const found = DEMO_PROJECTS.find((d) => d.id === demoId);
    if (found) {
      setProject(found);
      setActiveSlideIndex(0);
    }
  };

  const handleApplyPreset = (presetId: ReportPresetId) => {
    const nextSections = buildSectionsFromPreset(presetId);
    const nextSlides = syncSlidesFromSections(
      nextSections,
      project.metadata.title,
      project.metadata.subtitle,
      project.theme.rhythm
    );
    setProject({
      ...project,
      presetId,
      sections: nextSections,
      slides: nextSlides,
      updatedAt: new Date().toISOString(),
    });
    setActiveSlideIndex(0);
  };

  const handleSyncSlides = () => {
    const synced = syncSlidesFromSections(
      project.sections,
      project.metadata.title,
      project.metadata.subtitle,
      project.theme.rhythm
    );
    setProject({
      ...project,
      slides: synced,
      updatedAt: new Date().toISOString(),
    });
    setActiveSlideIndex(0);
  };

  const handleUpdateSpeakerNotes = (slideId: string, notes: string) => {
    setProject({
      ...project,
      slides: project.slides.map((s) =>
        s.id === slideId ? { ...s, speakerNotes: notes } : s
      ),
    });
  };

  const handleAutoCleanSlop = () => {
    setProject({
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
    });
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col">
      <TopNav
        project={project}
        demoProjects={DEMO_PROJECTS}
        viewMode={viewMode}
        onSelectDemo={handleSelectDemo}
        onChangeView={setViewMode}
        onSyncSlides={handleSyncSlides}
        onOpenExport={() => setExportOpen(true)}
      />

      <QualityGatesBar gates={gates} onAutoCleanSlop={handleAutoCleanSlop} />

      <div className="flex-1 flex flex-col lg:flex-row min-h-0">
        <WorkspaceSidebar
          project={project}
          onChangeProject={setProject}
          onApplyPreset={handleApplyPreset}
        />

        <main className="flex-1 min-w-0 grid grid-cols-1 xl:grid-cols-2 divide-y xl:divide-y-0 xl:divide-x divide-zinc-800">
          {(viewMode === 'split' || viewMode === 'slides') && (
            <div className={viewMode === 'slides' ? 'xl:col-span-2' : ''}>
              <SlideCanvas
                project={project}
                activeSlideIndex={activeSlideIndex}
                onSelectSlide={setActiveSlideIndex}
                onUpdateSpeakerNotes={handleUpdateSpeakerNotes}
              />
            </div>
          )}

          {(viewMode === 'split' || viewMode === 'report') && (
            <div className={viewMode === 'report' ? 'xl:col-span-2' : ''}>
              <ReportPreview project={project} />
            </div>
          )}
        </main>
      </div>

      <ExportModal
        project={project}
        isOpen={exportOpen}
        onClose={() => setExportOpen(false)}
      />
    </div>
  );
}

export default App;
