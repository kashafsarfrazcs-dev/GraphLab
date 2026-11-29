import React, { useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  PlayCircle,
} from 'lucide-react';
import { ALGORITHMS_DATA } from '../data/algorithmsData';
import { AlgorithmId } from '../types/graph';

interface LearningCenterViewProps {
  completedLessons: AlgorithmId[];
  onToggleLessonComplete: (id: AlgorithmId) => void;
  onOpenVisualization: (id: AlgorithmId) => void;
}

const LessonMiniDiagram: React.FC<{ type: AlgorithmId }> = ({ type }) => {
  if (type === 'bfs' || type === 'dfs') {
    const isBfs = type === 'bfs';
    return (
      <svg
        viewBox="0 0 360 170"
        style={{ backgroundColor: 'var(--svg-bg)' }}
        className="w-full max-w-md rounded-lg border border-[#E2E8F0] dark:border-[#1E293B]"
        role="img"
        aria-label={`${isBfs ? 'BFS' : 'DFS'} traversal order diagram`}
      >
        <line x1="180" y1="36" x2="105" y2="92" stroke="#16A34A" strokeWidth="2.5" />
        <line x1="180" y1="36" x2="255" y2="92" stroke="#16A34A" strokeWidth="2.5" />
        <line x1="105" y1="92" x2="65" y2="142" stroke="#16A34A" strokeWidth="2.5" />
        <line x1="105" y1="92" x2="145" y2="142" stroke="#16A34A" strokeWidth="2.5" />
        {[
          { x: 180, y: 36, label: 'A', step: '1' },
          { x: 105, y: 92, label: 'B', step: '2' },
          { x: 255, y: 92, label: 'D', step: isBfs ? '3' : '5' },
          { x: 65, y: 142, label: 'C', step: isBfs ? '4' : '3' },
          { x: 145, y: 142, label: 'E', step: isBfs ? '5' : '4' },
        ].map((n) => (
          <g key={n.label}>
            <circle
              cx={n.x}
              cy={n.y}
              r="18"
              style={{
                fill: 'var(--svg-node-unvisited-fill)',
                stroke: 'var(--svg-node-selected-stroke)',
              }}
              strokeWidth="2"
            />
            <text
              x={n.x}
              y={n.y + 4}
              textAnchor="middle"
              fontSize="12"
              fontWeight="700"
              style={{ fill: 'var(--svg-node-unvisited-text)' }}
            >
              {n.label}
            </text>
            <text x={n.x + 22} y={n.y - 10} fontSize="10" fontWeight="600" fill="#14B8A6" className="font-mono">
              #{n.step}
            </text>
          </g>
        ))}
      </svg>
    );
  }

  if (type === 'floyd-warshall') {
    return (
      <svg
        viewBox="0 0 360 150"
        style={{ backgroundColor: 'var(--svg-bg)' }}
        className="w-full max-w-md rounded-lg border border-[#E2E8F0] dark:border-[#1E293B]"
        role="img"
        aria-label="Intermediate stopover path diagram"
      >
        <defs>
          <marker id="fw-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#16A34A" />
          </marker>
        </defs>
        <line x1="70" y1="105" x2="270" y2="105" stroke="#DC2626" strokeWidth="2" strokeDasharray="4 4" />
        <text x="170" y="125" textAnchor="middle" fontSize="11" fill="#DC2626" className="font-mono">
          Direct A → C = 12
        </text>
        <line x1="68" y1="92" x2="164" y2="42" stroke="#16A34A" strokeWidth="2.5" markerEnd="url(#fw-arrow)" />
        <line x1="196" y1="42" x2="276" y2="90" stroke="#16A34A" strokeWidth="2.5" markerEnd="url(#fw-arrow)" />
        <text x="108" y="56" textAnchor="middle" fontSize="11" fill="#16A34A" className="font-mono">
          4
        </text>
        <text x="246" y="56" textAnchor="middle" fontSize="11" fill="#16A34A" className="font-mono">
          5
        </text>
        {[
          { x: 55, y: 105, l: 'A' },
          { x: 180, y: 34, l: 'B (k)' },
          { x: 295, y: 105, l: 'C' },
        ].map((n) => (
          <g key={n.l}>
            <circle
              cx={n.x}
              cy={n.y}
              r="18"
              style={{
                fill: 'var(--svg-node-unvisited-fill)',
                stroke: 'var(--svg-node-selected-stroke)',
              }}
              strokeWidth="2"
            />
            <text
              x={n.x}
              y={n.y + 4}
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              style={{ fill: 'var(--svg-node-unvisited-text)' }}
            >
              {n.l}
            </text>
          </g>
        ))}
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 360 155"
      style={{ backgroundColor: 'var(--svg-bg)' }}
      className="w-full max-w-md rounded-lg border border-[#E2E8F0] dark:border-[#1E293B]"
      role="img"
      aria-label="Weighted path relaxation and tree example"
    >
      <line x1="70" y1="80" x2="175" y2="38" stroke="#94A3B8" strokeWidth="2" strokeDasharray="4 3" />
      <line x1="70" y1="80" x2="175" y2="122" stroke="#16A34A" strokeWidth="3" />
      <line x1="175" y1="122" x2="175" y2="38" stroke="#16A34A" strokeWidth="3" />
      <line x1="175" y1="38" x2="290" y2="80" stroke="#16A34A" strokeWidth="3" />
      <text x="115" y="48" fontSize="11" fill="#94A3B8" className="font-mono">4</text>
      <text x="115" y="116" fontSize="11" fill="#16A34A" fontWeight="700" className="font-mono">2</text>
      <text x="186" y="84" fontSize="11" fill="#16A34A" fontWeight="700" className="font-mono">1</text>
      <text x="242" y="50" fontSize="11" fill="#16A34A" fontWeight="700" className="font-mono">5</text>
      {[
        { x: 70, y: 80, l: 'A' },
        { x: 175, y: 38, l: 'B' },
        { x: 175, y: 122, l: 'D' },
        { x: 290, y: 80, l: 'C' },
      ].map((n) => (
        <g key={n.l}>
          <circle
            cx={n.x}
            cy={n.y}
            r="17"
            style={{
              fill: 'var(--svg-node-unvisited-fill)',
              stroke: 'var(--svg-node-selected-stroke)',
            }}
            strokeWidth="2"
          />
          <text
            x={n.x}
            y={n.y + 4}
            textAnchor="middle"
            fontSize="12"
            fontWeight="700"
            style={{ fill: 'var(--svg-node-unvisited-text)' }}
          >
            {n.l}
          </text>
        </g>
      ))}
    </svg>
  );
};

export const LearningCenterView: React.FC<LearningCenterViewProps> = ({
  completedLessons,
  onToggleLessonComplete,
  onOpenVisualization,
}) => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const activeAlgo = ALGORITHMS_DATA[activeIndex];
  const lesson = activeAlgo.lesson;
  const isCompleted = completedLessons.includes(activeAlgo.id);

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#182230] dark:text-[#F1F5F9]">
            Learning Center
          </h1>
          <p className="text-sm text-[#64748B] dark:text-[#94A3B8]">
            Structured beginner-friendly lessons for every graph algorithm.
          </p>
        </div>

        <div className="text-sm text-[#64748B] dark:text-[#94A3B8] tabular-nums">
          Progress:{' '}
          <span className="font-mono font-semibold text-[#0F766E] dark:text-[#2DD4BF]">
            {completedLessons.length} / {ALGORITHMS_DATA.length} completed
          </span>
        </div>
      </header>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Selectable Lesson List */}
        <aside className="lg:col-span-4 xl:col-span-3">
          <div className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-3 shadow-xs dark:border-[#1E293B] dark:bg-[#0F172A] space-y-1">
            {ALGORITHMS_DATA.map((algo, idx) => {
              const selected = idx === activeIndex;
              const done = completedLessons.includes(algo.id);
              return (
                <button
                  key={algo.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-left text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] ${
                    selected
                      ? 'bg-[#EEF2FF] font-semibold text-[#4F46E5] dark:bg-[#1E1B4B] dark:text-[#A5B4FC]'
                      : 'text-[#182230] hover:bg-[#F5F7FB] dark:text-[#E2E8F0] dark:hover:bg-[#1E293B]'
                  }`}
                >
                  <span className="truncate">
                    {idx + 1}. {algo.shortName}
                  </span>
                  {done && (
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-[#16A34A] dark:text-[#4ADE80]"
                      aria-label="Completed"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </aside>

        {/* Structured 10-Section Lesson Content */}
        <article className="lg:col-span-8 xl:col-span-9 rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 shadow-xs dark:border-[#1E293B] dark:bg-[#0F172A] sm:p-8 space-y-7">
          {/* 1. Topic heading */}
          <div className="flex flex-col gap-4 border-b border-[#E2E8F0] pb-5 dark:border-[#1E293B] sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="text-xs font-medium text-[#0F766E] dark:text-[#2DD4BF]">
                Lesson {activeIndex + 1} of {ALGORITHMS_DATA.length} <span aria-hidden="true">·</span> {activeAlgo.category}
              </div>
              <h2 className="mt-1 font-display text-xl font-bold text-[#182230] dark:text-[#F1F5F9] sm:text-2xl">
                {lesson.topicHeading}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => onToggleLessonComplete(activeAlgo.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                  isCompleted
                    ? 'border-[#BBF7D0] bg-[#F0FDF4] text-[#166534] dark:border-[#14532D] dark:bg-[#052E16] dark:text-[#86EFAC]'
                    : 'border-[#E2E8F0] bg-[#FFFFFF] text-[#182230] hover:bg-[#F5F7FB] dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#F1F5F9] dark:hover:bg-[#334155]'
                }`}
              >
                <CheckCircle2 className="h-4 w-4 text-[#16A34A] dark:text-[#4ADE80]" aria-hidden="true" />
                <span>{isCompleted ? 'Completed' : 'Mark Complete'}</span>
              </button>

              <button
                type="button"
                onClick={() => onOpenVisualization(activeAlgo.id)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#4F46E5] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#4338CA] whitespace-nowrap"
              >
                <PlayCircle className="h-4 w-4" aria-hidden="true" />
                <span>Visualize</span>
              </button>
            </div>
          </div>

          {/* 2. What is this algorithm? */}
          <section className="space-y-2">
            <h3 className="font-display text-base font-semibold text-[#182230] dark:text-[#F1F5F9]">
              What is this algorithm?
            </h3>
            <p className="max-w-3xl text-[15px] leading-relaxed text-[#182230] dark:text-[#E2E8F0]">
              {lesson.whatIsIt}
            </p>
          </section>

          {/* 3. Why do we use it? */}
          <section className="space-y-2">
            <h3 className="font-display text-base font-semibold text-[#182230] dark:text-[#F1F5F9]">
              Why do we use it?
            </h3>
            <p className="max-w-3xl text-[15px] leading-relaxed text-[#182230] dark:text-[#E2E8F0]">
              {lesson.whyUseIt}
            </p>
          </section>

          {/* 4. How does it work? */}
          <section className="space-y-2">
            <h3 className="font-display text-base font-semibold text-[#182230] dark:text-[#F1F5F9]">
              How does it work?
            </h3>
            <ol className="max-w-3xl list-decimal space-y-2 pl-5 text-[15px] leading-relaxed text-[#182230] dark:text-[#E2E8F0]">
              {lesson.howDoesItWork.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ol>
          </section>

          {/* 5. Step-by-step example */}
          <section className="space-y-3">
            <h3 className="font-display text-base font-semibold text-[#182230] dark:text-[#F1F5F9]">
              Step-by-step example
            </h3>
            <p className="max-w-3xl text-[15px] leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
              {lesson.stepByStepExample.intro}
            </p>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:items-start">
              <ol className="list-decimal space-y-2 pl-5 text-sm leading-relaxed text-[#182230] dark:text-[#E2E8F0]">
                {lesson.stepByStepExample.steps.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ol>
              <LessonMiniDiagram type={lesson.stepByStepExample.diagramType} />
            </div>
          </section>

          {/* 6. Simple pseudocode */}
          <section className="space-y-2">
            <h3 className="font-display text-base font-semibold text-[#182230] dark:text-[#F1F5F9]">
              Simple pseudocode
            </h3>
            <pre className="overflow-x-auto rounded-xl border border-[#E2E8F0] bg-[#F5F7FB] p-4 font-mono text-xs leading-relaxed text-[#182230] dark:border-[#1E293B] dark:bg-[#0B1120] dark:text-[#E2E8F0] sm:text-sm">
              <code>{lesson.pseudocode}</code>
            </pre>
          </section>

          {/* 7. Time complexity & 8. Space complexity */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <section className="rounded-xl border border-[#E2E8F0] bg-[#F5F7FB] p-4 dark:border-[#1E293B] dark:bg-[#1E293B] space-y-1.5">
              <h3 className="font-display text-sm font-semibold text-[#182230] dark:text-[#F1F5F9]">
                Time complexity:{' '}
                <span className="font-mono text-[#4F46E5] dark:text-[#A5B4FC] tabular-nums">
                  {activeAlgo.timeComplexity}
                </span>
              </h3>
              <p className="text-sm leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
                {lesson.timeComplexityDetail}
              </p>
            </section>

            <section className="rounded-xl border border-[#E2E8F0] bg-[#F5F7FB] p-4 dark:border-[#1E293B] dark:bg-[#1E293B] space-y-1.5">
              <h3 className="font-display text-sm font-semibold text-[#182230] dark:text-[#F1F5F9]">
                Space complexity:{' '}
                <span className="font-mono text-[#0F766E] dark:text-[#2DD4BF] tabular-nums">
                  {activeAlgo.spaceComplexity}
                </span>
              </h3>
              <p className="text-sm leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
                {lesson.spaceComplexityDetail}
              </p>
            </section>
          </div>

          {/* 9. Advantages and limitations */}
          <section className="space-y-2.5">
            <h3 className="font-display text-base font-semibold text-[#182230] dark:text-[#F1F5F9]">
              Advantages and limitations
            </h3>
            <div className="overflow-hidden rounded-xl border border-[#E2E8F0] dark:border-[#1E293B]">
              <table className="w-full border-collapse text-left text-sm">
                <thead className="bg-[#F5F7FB] dark:bg-[#1E293B]">
                  <tr className="border-b border-[#E2E8F0] dark:border-[#334155]">
                    <th className="w-1/2 px-4 py-2.5 font-semibold text-[#16A34A] dark:text-[#4ADE80]">
                      Advantages
                    </th>
                    <th className="w-1/2 border-l border-[#E2E8F0] px-4 py-2.5 font-semibold text-[#D97706] dark:text-[#FBBF24] dark:border-[#334155]">
                      Limitations
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="align-top">
                    <td className="px-4 py-3">
                      <ul className="list-disc space-y-1.5 pl-4 text-[#182230] dark:text-[#E2E8F0]">
                        {lesson.advantages.map((adv, i) => (
                          <li key={i}>{adv}</li>
                        ))}
                      </ul>
                    </td>
                    <td className="border-l border-[#E2E8F0] px-4 py-3 dark:border-[#1E293B]">
                      <ul className="list-disc space-y-1.5 pl-4 text-[#182230] dark:text-[#E2E8F0]">
                        {lesson.limitations.map((lim, i) => (
                          <li key={i}>{lim}</li>
                        ))}
                      </ul>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* 10. Short recap */}
          <section className="rounded-xl border border-[#E2E8F0] bg-[#EEF2FF]/50 p-4 dark:border-[#312E81] dark:bg-[#1E1B4B]/50 space-y-1.5">
            <h3 className="font-display text-sm font-semibold text-[#4F46E5] dark:text-[#A5B4FC]">
              Short recap
            </h3>
            <p className="text-sm leading-relaxed text-[#182230] dark:text-[#E2E8F0]">
              {lesson.shortRecap}
            </p>
          </section>

          {/* Previous / Next Lesson Controls */}
          <div className="flex items-center justify-between border-t border-[#E2E8F0] pt-5 dark:border-[#1E293B]">
            <button
              type="button"
              onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
              disabled={activeIndex === 0}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] px-4 py-2 text-sm font-medium text-[#182230] transition-colors hover:bg-[#F5F7FB] disabled:cursor-not-allowed disabled:opacity-45 dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#F1F5F9] dark:hover:bg-[#334155] whitespace-nowrap"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              <span>Previous Lesson</span>
            </button>

            <button
              type="button"
              onClick={() =>
                setActiveIndex((i) => Math.min(ALGORITHMS_DATA.length - 1, i + 1))
              }
              disabled={activeIndex === ALGORITHMS_DATA.length - 1}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#4F46E5] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#4338CA] disabled:cursor-not-allowed disabled:opacity-45 whitespace-nowrap"
            >
              <span>Next Lesson</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </article>
      </div>
    </div>
  );
};
