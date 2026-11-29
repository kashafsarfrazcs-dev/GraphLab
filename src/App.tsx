import { useEffect, useState } from 'react';
import { Menu, Moon, Sun } from 'lucide-react';
import { AlgorithmsView } from './components/AlgorithmsView';
import { CompareView } from './components/CompareView';
import { DashboardView } from './components/DashboardView';
import { GraphBuilderView } from './components/GraphBuilderView';
import { LearningCenterView } from './components/LearningCenterView';
import { QuizView } from './components/QuizView';
import { Sidebar } from './components/Sidebar';
import { VisualizerView } from './components/VisualizerView';
import { cloneGraph, DEFAULT_UNDIRECTED_GRAPH } from './data/sampleGraphs';
import { AlgorithmId, GraphData, SectionId } from './types/graph';

const PROGRESS_STORAGE_KEY = 'graphlab_completed_lessons_v1';
const THEME_STORAGE_KEY = 'graphlab_theme_v1';

export type ThemeMode = 'light' | 'dark';

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('dashboard');
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'dark' || saved === 'light') return saved;
    } catch {
      // Ignore storage errors
    }
    return 'light';
  });

  const [graph, setGraph] = useState<GraphData>(() =>
    cloneGraph(DEFAULT_UNDIRECTED_GRAPH)
  );
  const [selectedAlgorithm, setSelectedAlgorithm] = useState<AlgorithmId>('bfs');
  const [completedLessons, setCompletedLessons] = useState<AlgorithmId[]>(() => {
    try {
      const saved = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage read errors in restricted environments
    }
    return [];
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage write errors
    }
  }, [theme]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        PROGRESS_STORAGE_KEY,
        JSON.stringify(completedLessons)
      );
    } catch {
      // Ignore storage write errors
    }
  }, [completedLessons]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleOpenVisualization = (algoId: AlgorithmId) => {
    setSelectedAlgorithm(algoId);
    setActiveSection('visualizer');
  };

  const handleToggleLessonComplete = (id: AlgorithmId) => {
    setCompletedLessons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="flex min-h-screen bg-[#F5F7FB] text-[#182230] dark:bg-[#0B1120] dark:text-[#F1F5F9] transition-colors duration-150">
      <Sidebar
        activeSection={activeSection}
        onSelectSection={setActiveSection}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
        completedLessonsCount={completedLessons.length}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Compact Mobile Top Bar */}
        <header className="sticky top-0 z-20 flex items-center justify-between border-b border-[#E2E8F0] bg-[#FFFFFF] px-4 py-3 dark:border-[#1E293B] dark:bg-[#0F172A] lg:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E2E8F0] text-[#182230] hover:bg-[#F5F7FB] dark:border-[#1E293B] dark:text-[#F1F5F9] dark:hover:bg-[#1E293B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
          <span className="font-display text-base font-bold text-[#182230] dark:text-[#F1F5F9] whitespace-nowrap">
            GraphLab
          </span>
          <button
            type="button"
            onClick={handleToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E2E8F0] text-[#182230] hover:bg-[#F5F7FB] dark:border-[#1E293B] dark:text-[#F1F5F9] dark:hover:bg-[#1E293B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]"
          >
            {theme === 'dark' ? (
              <Sun className="h-4.5 w-4.5 text-[#FBBF24]" aria-hidden="true" />
            ) : (
              <Moon className="h-4.5 w-4.5 text-[#4F46E5]" aria-hidden="true" />
            )}
          </button>
        </header>

        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-10 lg:py-8">
          <div className="mx-auto max-w-6xl">
            {activeSection === 'dashboard' && (
              <DashboardView
                onNavigate={setActiveSection}
                onOpenAlgorithm={handleOpenVisualization}
                completedLessonsCount={completedLessons.length}
              />
            )}

            {activeSection === 'algorithms' && (
              <AlgorithmsView onOpenVisualization={handleOpenVisualization} />
            )}

            {activeSection === 'builder' && (
              <GraphBuilderView
                graph={graph}
                onChangeGraph={setGraph}
                onOpenVisualizer={() => setActiveSection('visualizer')}
              />
            )}

            {activeSection === 'visualizer' && (
              <VisualizerView
                graph={graph}
                selectedAlgorithm={selectedAlgorithm}
                onSelectAlgorithm={setSelectedAlgorithm}
                onNavigate={setActiveSection}
              />
            )}

            {activeSection === 'compare' && <CompareView />}

            {activeSection === 'learn' && (
              <LearningCenterView
                completedLessons={completedLessons}
                onToggleLessonComplete={handleToggleLessonComplete}
                onOpenVisualization={handleOpenVisualization}
              />
            )}

            {activeSection === 'quiz' && <QuizView />}
          </div>
        </main>
      </div>
    </div>
  );
}
