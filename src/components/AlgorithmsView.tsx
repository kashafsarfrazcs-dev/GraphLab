import React from 'react';
import { PlayCircle } from 'lucide-react';
import { ALGORITHMS_DATA } from '../data/algorithmsData';
import { AlgorithmId } from '../types/graph';

interface AlgorithmsViewProps {
  onOpenVisualization: (algorithmId: AlgorithmId) => void;
}

export const AlgorithmsView: React.FC<AlgorithmsViewProps> = ({
  onOpenVisualization,
}) => {
  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <h1 className="font-display text-2xl font-bold text-[#182230] dark:text-[#F1F5F9]">
          Algorithms Reference
        </h1>
        <p className="text-sm text-[#64748B] dark:text-[#94A3B8]">
          Concise breakdowns of all seven core graph algorithms—what they solve, how they work, and their complexities.
        </p>
      </header>

      <div className="space-y-5">
        {ALGORITHMS_DATA.map((algo) => (
          <section
            key={algo.id}
            className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 shadow-xs dark:border-[#1E293B] dark:bg-[#0F172A]"
          >
            <div className="flex flex-col gap-4 border-b border-[#E2E8F0] pb-4 dark:border-[#1E293B] sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="text-xs font-medium text-[#0F766E] dark:text-[#2DD4BF]">
                  {algo.category}
                </div>
                <h2 className="mt-0.5 font-display text-lg font-bold text-[#182230] dark:text-[#F1F5F9]">
                  {algo.name}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => onOpenVisualization(algo.id)}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#4F46E5] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#4338CA] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] whitespace-nowrap shrink-0"
              >
                <PlayCircle className="h-4 w-4" aria-hidden="true" />
                <span>Open Visualization</span>
              </button>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
              <div className="space-y-4">
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wide text-[#64748B] dark:text-[#94A3B8]">
                    What it is
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#182230] dark:text-[#E2E8F0]">
                    {algo.whatItIs}
                  </p>
                </div>

                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wide text-[#64748B] dark:text-[#94A3B8]">
                    What problem it solves
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#182230] dark:text-[#E2E8F0]">
                    {algo.whatProblemItSolves}
                  </p>
                </div>

                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wide text-[#64748B] dark:text-[#94A3B8]">
                    Real-life example
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#182230] dark:text-[#E2E8F0]">
                    {algo.realLifeExample}
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wide text-[#64748B] dark:text-[#94A3B8]">
                    How it works
                  </h3>
                  <ol className="mt-1.5 list-decimal space-y-1.5 pl-4 text-sm leading-relaxed text-[#182230] dark:text-[#E2E8F0]">
                    {algo.howItWorks.map((step, idx) => (
                      <li key={idx}>{step}</li>
                    ))}
                  </ol>
                </div>

                <div className="grid grid-cols-2 gap-4 border-t border-[#E2E8F0] pt-4 dark:border-[#1E293B]">
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wide text-[#64748B] dark:text-[#94A3B8]">
                      Time Complexity
                    </h3>
                    <p className="mt-1 font-mono text-sm font-semibold text-[#182230] dark:text-[#F1F5F9] tabular-nums">
                      {algo.timeComplexity}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wide text-[#64748B] dark:text-[#94A3B8]">
                      Space Complexity
                    </h3>
                    <p className="mt-1 font-mono text-sm font-semibold text-[#182230] dark:text-[#F1F5F9] tabular-nums">
                      {algo.spaceComplexity}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};
