import React from 'react';
import {
  LayoutDashboard,
  BookOpenText,
  Network,
  PlayCircle,
  GitCompareArrows,
  GraduationCap,
  HelpCircle,
  X,
  Share2,
  Sun,
  Moon,
} from 'lucide-react';
import { SectionId } from '../types/graph';
import { ThemeMode } from '../App';

interface SidebarProps {
  activeSection: SectionId;
  onSelectSection: (section: SectionId) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  completedLessonsCount: number;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

const NAV_ITEMS: { id: SectionId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'algorithms', label: 'Algorithms', icon: BookOpenText },
  { id: 'builder', label: 'Graph Builder', icon: Network },
  { id: 'visualizer', label: 'Visualizer', icon: PlayCircle },
  { id: 'compare', label: 'Compare Algorithms', icon: GitCompareArrows },
  { id: 'learn', label: 'Learning Center', icon: GraduationCap },
  { id: 'quiz', label: 'Practice Quiz', icon: HelpCircle },
];

export const Sidebar: React.FC<SidebarProps> = ({
  activeSection,
  onSelectSection,
  mobileOpen,
  onCloseMobile,
  completedLessonsCount,
  theme,
  onToggleTheme,
}) => {
  const handleSelect = (id: SectionId) => {
    onSelectSection(id);
    onCloseMobile();
  };

  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-[#182230]/35 backdrop-blur-[1px] lg:hidden"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside
        aria-label="Primary Navigation"
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-[#E2E8F0] bg-[#FFFFFF] dark:border-[#1E293B] dark:bg-[#0F172A] transition-transform duration-200 ease-out lg:static lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-[#E2E8F0] px-5 py-5 dark:border-[#1E293B]">
          <button
            type="button"
            onClick={() => handleSelect('dashboard')}
            className="flex items-center gap-3 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] rounded-lg"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#4F46E5] text-white">
              <Share2 className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <div className="font-display text-lg font-bold leading-tight text-[#182230] dark:text-[#F1F5F9]">
                GraphLab
              </div>
              <div className="text-xs text-[#64748B] dark:text-[#94A3B8]">
                Explore. Visualize. Understand.
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close navigation menu"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-[#64748B] hover:bg-[#F5F7FB] hover:text-[#182230] dark:text-[#94A3B8] dark:hover:bg-[#1E293B] dark:hover:text-[#F1F5F9] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] ${
                  isActive
                    ? 'bg-[#EEF2FF] text-[#4F46E5] dark:bg-[#1E1B4B] dark:text-[#A5B4FC]'
                    : 'text-[#64748B] hover:bg-[#F5F7FB] hover:text-[#182230] dark:text-[#94A3B8] dark:hover:bg-[#1E293B] dark:hover:text-[#F1F5F9]'
                }`}
              >
                <Icon
                  className={`h-[18px] w-[18px] shrink-0 ${
                    isActive
                      ? 'text-[#4F46E5] dark:text-[#A5B4FC]'
                      : 'text-[#64748B] dark:text-[#94A3B8]'
                  }`}
                  aria-hidden="true"
                />
                <span className="truncate whitespace-nowrap">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="space-y-4 border-t border-[#E2E8F0] px-5 py-4 dark:border-[#1E293B]">
          <div>
            <div className="flex items-center justify-between text-xs text-[#64748B] dark:text-[#94A3B8]">
              <span>Lessons completed</span>
              <span className="font-mono font-medium text-[#182230] dark:text-[#F1F5F9] tabular-nums">
                {completedLessonsCount} / 7
              </span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#E2E8F0] dark:bg-[#1E293B]">
              <div
                className="h-full rounded-full bg-[#0F766E] dark:bg-[#14B8A6] transition-all duration-200"
                style={{ width: `${Math.round((completedLessonsCount / 7) * 100)}%` }}
              />
            </div>
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            className="flex w-full items-center justify-between rounded-lg border border-[#E2E8F0] bg-[#F5F7FB] px-3 py-2 text-xs font-medium text-[#182230] transition-colors hover:bg-[#EEF2FF] dark:border-[#1E293B] dark:bg-[#1E293B] dark:text-[#F1F5F9] dark:hover:bg-[#334155] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]"
          >
            <span className="flex items-center gap-2">
              {theme === 'dark' ? (
                <Sun className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4 text-[#4F46E5]" aria-hidden="true" />
              )}
              <span>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
            </span>
            <span className="text-[11px] text-[#64748B] dark:text-[#94A3B8]">
              Switch
            </span>
          </button>
        </div>
      </aside>
    </>
  );
};
