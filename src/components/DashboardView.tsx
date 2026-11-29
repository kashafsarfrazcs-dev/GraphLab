import React from 'react';
import {
  ArrowRight,
  GitBranch,
  Layers,
  Network,
  Route,
  Share2,
  ShieldAlert,
  Table2,
  TreePine,
} from 'lucide-react';
import { ALGORITHMS_DATA } from '../data/algorithmsData';
import { AlgorithmId, SectionId } from '../types/graph';

interface DashboardViewProps {
  onNavigate: (section: SectionId) => void;
  onOpenAlgorithm: (algorithmId: AlgorithmId) => void;
  completedLessonsCount: number;
}

const ALGORITHM_ICONS: Record<AlgorithmId, React.ComponentType<{ className?: string }>> = {
  bfs: Layers,
  dfs: GitBranch,
  dijkstra: Route,
  'bellman-ford': ShieldAlert,
  'floyd-warshall': Table2,
  prim: TreePine,
  kruskal: Share2,
};

export const DashboardView: React.FC<DashboardViewProps> = ({
  onNavigate,
  onOpenAlgorithm,
  completedLessonsCount,
}) => {
  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <section className="rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 shadow-xs dark:border-[#1E293B] dark:bg-[#0F172A] sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <h1 className="font-display text-2xl font-bold tracking-tight text-[#182230] dark:text-[#F1F5F9] sm:text-3xl [text-wrap:balance]">
              Learn Graph Algorithms the Easy Way
            </h1>
            <p className="text-base leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
              Explore, build and visualize graph algorithms step by step.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('learn')}
                className="inline-flex items-center gap-2 rounded-lg bg-[#4F46E5] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#4338CA] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] focus-visible:ring-offset-2 whitespace-nowrap shrink-0"
              >
                <span>Start Learning</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('builder')}
                className="inline-flex items-center gap-2 rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] px-4 py-2.5 text-sm font-medium text-[#182230] transition-colors hover:bg-[#F5F7FB] dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#F1F5F9] dark:hover:bg-[#334155] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] whitespace-nowrap shrink-0"
              >
                <Network className="h-4 w-4 text-[#0F766E] dark:text-[#2DD4BF]" aria-hidden="true" />
                <span>Graph Builder</span>
              </button>
            </div>
          </div>

          <div className="w-full rounded-xl border border-[#E2E8F0] bg-[#F5F7FB] p-4 dark:border-[#1E293B] dark:bg-[#1E293B] lg:w-72 shrink-0">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium text-[#182230] dark:text-[#F1F5F9]">Learning Progress</span>
              <span className="font-mono font-semibold text-[#0F766E] dark:text-[#2DD4BF] tabular-nums">
                {completedLessonsCount} / 7 lessons
              </span>
            </div>
            <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[#E2E8F0] dark:bg-[#0F172A]">
              <div
                className="h-full rounded-full bg-[#0F766E] dark:bg-[#14B8A6] transition-all duration-200"
                style={{ width: `${Math.round((completedLessonsCount / 7) * 100)}%` }}
              />
            </div>
            <p className="mt-2.5 text-xs text-[#64748B] dark:text-[#94A3B8]">
              {completedLessonsCount === 7
                ? 'All seven lessons completed. Test your knowledge in the Practice Quiz.'
                : 'Step through lessons or jump directly into any visualization below.'}
            </p>
          </div>
        </div>
      </section>

      {/* Seven Algorithm Cards */}
      <section className="space-y-4">
        <div className="flex items-baseline justify-between">
          <h2 className="font-display text-lg font-semibold text-[#182230] dark:text-[#F1F5F9]">
            Graph Algorithms
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('compare')}
            className="text-sm font-medium text-[#4F46E5] hover:underline dark:text-[#A5B4FC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] rounded"
          >
            Compare side by side
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {ALGORITHMS_DATA.map((algo) => {
            const Icon = ALGORITHM_ICONS[algo.id];
            return (
              <article
                key={algo.id}
                className="flex flex-col justify-between rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-5 shadow-xs transition-shadow duration-150 hover:shadow-sm dark:border-[#1E293B] dark:bg-[#0F172A]"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
                        {algo.category} <span aria-hidden="true">·</span>{' '}
                        <span className="font-mono tabular-nums">{algo.timeComplexity}</span>
                      </div>
                      <h3 className="font-display text-base font-semibold text-[#182230] dark:text-[#F1F5F9]">
                        {algo.shortName}
                      </h3>
                    </div>
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F5F7FB] text-[#4F46E5] dark:bg-[#1E293B] dark:text-[#A5B4FC]">
                      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                    </div>
                  </div>
                  <p className="text-sm leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
                    {algo.oneSentenceSummary}
                  </p>
                </div>

                <div className="mt-5 border-t border-[#E2E8F0] pt-3 dark:border-[#1E293B]">
                  <button
                    type="button"
                    onClick={() => onOpenAlgorithm(algo.id)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4F46E5] hover:text-[#4338CA] dark:text-[#A5B4FC] dark:hover:text-[#C7D2FE] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] rounded whitespace-nowrap"
                  >
                    <span>Explore Visualization</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
};
