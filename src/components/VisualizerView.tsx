import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Gauge,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';
import { executeAlgorithm } from '../algorithms/engine';
import { ALGORITHM_MAP, ALGORITHMS_DATA } from '../data/algorithmsData';
import { AlgorithmId, GraphData, SectionId } from '../types/graph';
import { GraphSvg } from './GraphSvg';

interface VisualizerViewProps {
  graph: GraphData;
  selectedAlgorithm: AlgorithmId;
  onSelectAlgorithm: (id: AlgorithmId) => void;
  onNavigate: (section: SectionId) => void;
}

const SPEED_OPTIONS: { label: string; ms: number }[] = [
  { label: '0.5x', ms: 1650 },
  { label: '1x', ms: 950 },
  { label: '1.5x', ms: 550 },
  { label: '2x', ms: 280 },
];

export const VisualizerView: React.FC<VisualizerViewProps> = ({
  graph,
  selectedAlgorithm,
  onSelectAlgorithm,
  onNavigate,
}) => {
  const algoMeta = ALGORITHM_MAP[selectedAlgorithm];
  const [startNodeId, setStartNodeId] = useState<string>(graph.nodes[0]?.id ?? '');
  const [stepIndex, setStepIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [speedMs, setSpeedMs] = useState<number>(950);

  const validStartNode = graph.nodes.some((n) => n.id === startNodeId)
    ? startNodeId
    : graph.nodes[0]?.id ?? '';

  const execution = useMemo(
    () => executeAlgorithm(selectedAlgorithm, graph, validStartNode),
    [selectedAlgorithm, graph, validStartNode]
  );

  const steps = execution.steps;
  const safeStepIndex = Math.min(stepIndex, Math.max(steps.length - 1, 0));
  const currentStep = steps[safeStepIndex];

  useEffect(() => {
    setStepIndex(0);
    setIsPlaying(false);
  }, [selectedAlgorithm, graph, validStartNode]);

  useEffect(() => {
    if (!isPlaying || steps.length === 0) return;
    if (safeStepIndex >= steps.length - 1) {
      setIsPlaying(false);
      return;
    }

    const timer = window.setTimeout(() => {
      setStepIndex((prev) => Math.min(prev + 1, steps.length - 1));
    }, speedMs);

    return () => window.clearTimeout(timer);
  }, [isPlaying, safeStepIndex, steps.length, speedMs]);

  const handleReset = () => {
    setIsPlaying(false);
    setStepIndex(0);
  };

  const handlePrev = () => {
    setIsPlaying(false);
    setStepIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setIsPlaying(false);
    setStepIndex((prev) => Math.min(steps.length - 1, prev + 1));
  };

  const togglePlay = () => {
    if (steps.length <= 1) return;
    if (safeStepIndex >= steps.length - 1) {
      setStepIndex(0);
      setIsPlaying(true);
    } else {
      setIsPlaying((prev) => !prev);
    }
  };

  return (
    <div className="space-y-5">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#182230] dark:text-[#F1F5F9]">
            Algorithm Visualizer
          </h1>
          <p className="text-sm text-[#64748B] dark:text-[#94A3B8]">
            Step through {algoMeta.name} on the active graph and watch data structures update live.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('builder')}
          className="inline-flex items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] px-3.5 py-2 text-sm font-medium text-[#182230] transition-colors hover:bg-[#F5F7FB] dark:border-[#1E293B] dark:bg-[#0F172A] dark:text-[#F1F5F9] dark:hover:bg-[#1E293B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] whitespace-nowrap shrink-0"
        >
          Edit Graph in Builder
        </button>
      </header>

      {/* Controls Bar */}
      <section className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-4 shadow-xs dark:border-[#1E293B] dark:bg-[#0F172A]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-wrap items-end gap-4">
            <div className="flex flex-col gap-1">
              <label htmlFor="viz-algo" className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
                Algorithm
              </label>
              <select
                id="viz-algo"
                value={selectedAlgorithm}
                onChange={(e) => onSelectAlgorithm(e.target.value as AlgorithmId)}
                className="h-10 min-w-[200px] rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] px-3 text-sm font-medium text-[#182230] focus:border-[#4F46E5] focus:outline-none dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#F1F5F9]"
              >
                {ALGORITHMS_DATA.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.name}
                  </option>
                ))}
              </select>
            </div>

            {algoMeta.requiresStartNode && (
              <div className="flex flex-col gap-1">
                <label htmlFor="viz-start" className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
                  Starting Node
                </label>
                <select
                  id="viz-start"
                  value={validStartNode}
                  onChange={(e) => setStartNodeId(e.target.value)}
                  disabled={graph.nodes.length === 0}
                  className="h-10 min-w-[100px] rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] px-3 text-sm font-medium text-[#182230] focus:border-[#4F46E5] focus:outline-none dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#F1F5F9]"
                >
                  {graph.nodes.map((n) => (
                    <option key={n.id} value={n.id}>
                      Node {n.label}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Playback Speed Control */}
            <div className="flex flex-col gap-1">
              <span className="inline-flex items-center gap-1 text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
                <Gauge className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Speed</span>
              </span>
              <div
                role="group"
                aria-label="Algorithm playback speed"
                className="inline-flex h-10 items-center rounded-lg border border-[#E2E8F0] bg-[#F5F7FB] p-1 dark:border-[#334155] dark:bg-[#1E293B]"
              >
                {SPEED_OPTIONS.map((opt) => {
                  const active = speedMs === opt.ms;
                  return (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => setSpeedMs(opt.ms)}
                      className={`rounded-md px-2.5 py-1 font-mono text-xs font-semibold transition-colors tabular-nums ${
                        active
                          ? 'bg-[#FFFFFF] text-[#4F46E5] shadow-xs dark:bg-[#0F172A] dark:text-[#A5B4FC]'
                          : 'text-[#64748B] hover:text-[#182230] dark:text-[#94A3B8] dark:hover:text-[#F1F5F9]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Playback Controls */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              disabled={steps.length === 0 || safeStepIndex === 0}
              className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] px-3 text-sm font-medium text-[#182230] transition-colors hover:bg-[#F5F7FB] disabled:cursor-not-allowed disabled:opacity-45 dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#F1F5F9] dark:hover:bg-[#334155] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] whitespace-nowrap"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              <span>Previous</span>
            </button>

            <button
              type="button"
              onClick={togglePlay}
              disabled={steps.length <= 1}
              className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#4F46E5] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#4338CA] disabled:cursor-not-allowed disabled:opacity-45 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] whitespace-nowrap"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-4 w-4" aria-hidden="true" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="h-4 w-4" aria-hidden="true" />
                  <span>Play</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleNext}
              disabled={steps.length === 0 || safeStepIndex >= steps.length - 1}
              className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] px-3 text-sm font-medium text-[#182230] transition-colors hover:bg-[#F5F7FB] disabled:cursor-not-allowed disabled:opacity-45 dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#F1F5F9] dark:hover:bg-[#334155] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] whitespace-nowrap"
            >
              <span>Next</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={handleReset}
              disabled={steps.length === 0}
              className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] px-3 text-sm font-medium text-[#64748B] transition-colors hover:bg-[#F5F7FB] hover:text-[#182230] disabled:cursor-not-allowed disabled:opacity-45 dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#94A3B8] dark:hover:bg-[#334155] dark:hover:text-[#F1F5F9] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] whitespace-nowrap"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>
        </div>
      </section>

      {/* Error or Warning Banners */}
      {execution.error && (
        <div
          role="alert"
          className="flex flex-col gap-3 rounded-xl border border-[#FECACA] bg-[#FEF2F2] p-4 text-sm text-[#991B1B] dark:border-[#7F1D1D] dark:bg-[#450A0A] dark:text-[#FCA5A5] sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-start gap-2.5">
            <AlertCircle className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#DC2626] dark:text-[#F87171]" aria-hidden="true" />
            <span>{execution.error}</span>
          </div>
          {selectedAlgorithm === 'dijkstra' && (
            <button
              type="button"
              onClick={() => onSelectAlgorithm('bellman-ford')}
              className="rounded-lg bg-[#DC2626] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#B91C1C] whitespace-nowrap shrink-0"
            >
              Switch to Bellman-Ford
            </button>
          )}
        </div>
      )}

      {execution.warning && !execution.error && (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-xl border border-[#FDE68A] bg-[#FFFBEB] p-3.5 text-sm text-[#92400E] dark:border-[#78350F] dark:bg-[#451A03] dark:text-[#FCD34D]"
        >
          <AlertTriangle className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#D97706] dark:text-[#FBBF24]" aria-hidden="true" />
          <span>{execution.warning}</span>
        </div>
      )}

      {/* Two-Zone Sandbox Layout */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left Zone: Interactive Graph Stage (~65%) */}
        <div className="space-y-3 lg:col-span-7 xl:col-span-8">
          <div className="rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-3 shadow-xs dark:border-[#1E293B] dark:bg-[#0F172A]">
            <div className="aspect-[16/10] min-h-[320px] w-full">
              <GraphSvg
                graph={graph}
                nodeStates={currentStep?.nodeStates}
                edgeStates={currentStep?.edgeStates}
                ariaLabel={`${algoMeta.shortName} visualization graph`}
              />
            </div>

            {/* Accessible Dual-Coded State Legend */}
            <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#E2E8F0] px-2 pt-3 text-xs text-[#64748B] dark:border-[#1E293B] dark:text-[#94A3B8]">
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-3 w-3 rounded-full border-2 border-[#64748B] bg-[#F1F5F9] dark:bg-[#1E293B]" />
                <span>Unvisited (Grey)</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-3 w-3 rounded-full border-2 border-[#2563EB] bg-[#DBEAFE] dark:border-[#60A5FA] dark:bg-[#1E3A8A]" />
                <span>Current Node (Blue)</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-3 w-3 rounded-full border-2 border-[#16A34A] bg-[#DCFCE7] dark:border-[#4ADE80] dark:bg-[#14532D]" />
                <span>Visited (Green)</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block w-5 border-t-2 border-dashed border-[#D97706]" />
                <span>Candidate Edge (Orange)</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block w-5 border-t-[3px] border-solid border-[#16A34A]" />
                <span>Selected Edge (Green)</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block w-5 border-t-2 border-dotted border-[#DC2626]" />
                <span>Rejected Edge (Red)</span>
              </span>
            </div>
          </div>
        </div>

        {/* Right Zone: Step Explanation & Data Structure Panel (~35%) */}
        <aside className="lg:col-span-5 xl:col-span-4">
          <div className="rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-5 shadow-xs dark:border-[#1E293B] dark:bg-[#0F172A] space-y-5">
            {currentStep ? (
              <>
                <div className="space-y-2 border-b border-[#E2E8F0] pb-4 dark:border-[#1E293B]">
                  <div className="flex items-center justify-between text-xs text-[#64748B] dark:text-[#94A3B8]">
                    <span>{algoMeta.shortName}</span>
                    <span className="font-mono font-medium text-[#182230] dark:text-[#F1F5F9] tabular-nums">
                      Step {safeStepIndex + 1} of {steps.length}
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#E2E8F0] dark:bg-[#1E293B]">
                    <div
                      className="h-full rounded-full bg-[#4F46E5] transition-all duration-150"
                      style={{
                        width: `${Math.round(((safeStepIndex + 1) / steps.length) * 100)}%`,
                      }}
                    />
                  </div>
                  <h2 className="pt-1 font-display text-base font-bold text-[#182230] dark:text-[#F1F5F9]">
                    {currentStep.operation}
                  </h2>
                </div>

                <div className="space-y-3">
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wide text-[#64748B] dark:text-[#94A3B8]">
                      What is happening
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#182230] dark:text-[#E2E8F0]">
                      {currentStep.whatIsHappening}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wide text-[#64748B] dark:text-[#94A3B8]">
                      Why the algorithm does this
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
                      {currentStep.whyDoingIt}
                    </p>
                  </div>
                </div>

                {/* Live Algorithm Data Structures */}
                <div className="space-y-4 border-t border-[#E2E8F0] pt-4 dark:border-[#1E293B]">
                  {currentStep.data.passInfo && (
                    <div className="text-xs font-medium text-[#0F766E] dark:text-[#2DD4BF]">
                      {currentStep.data.passInfo}
                    </div>
                  )}

                  {currentStep.data.negativeCycleDetected && (
                    <div className="rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-3 py-2 text-xs font-semibold text-[#991B1B] dark:border-[#7F1D1D] dark:bg-[#450A0A] dark:text-[#FCA5A5]">
                      Negative-weight cycle detected — shortest paths are undefined.
                    </div>
                  )}

                  {currentStep.data.queue !== undefined && (
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wide text-[#64748B] dark:text-[#94A3B8]">
                        Queue (Front → Back)
                      </div>
                      <div className="mt-1.5 flex flex-wrap gap-1.5 font-mono text-xs">
                        {currentStep.data.queue.length === 0 ? (
                          <span className="text-[#64748B] dark:text-[#94A3B8]">Empty</span>
                        ) : (
                          currentStep.data.queue.map((item, i) => (
                            <span
                              key={`${item}-${i}`}
                              className="rounded-md border border-[#E2E8F0] bg-[#F5F7FB] px-2.5 py-1 font-semibold text-[#182230] dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#F1F5F9]"
                            >
                              {item}
                            </span>
                          ))
                        )}
                      </div>
                    </div>
                  )}

                  {currentStep.data.stack !== undefined && (
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wide text-[#64748B] dark:text-[#94A3B8]">
                        Stack (Bottom → Top)
                      </div>
                      <div className="mt-1.5 flex flex-wrap gap-1.5 font-mono text-xs">
                        {currentStep.data.stack.length === 0 ? (
                          <span className="text-[#64748B] dark:text-[#94A3B8]">Empty</span>
                        ) : (
                          currentStep.data.stack.map((item, i) => (
                            <span
                              key={`${item}-${i}`}
                              className={`rounded-md border px-2.5 py-1 font-semibold ${
                                i === currentStep.data.stack!.length - 1
                                  ? 'border-[#4F46E5] bg-[#EEF2FF] text-[#4F46E5] dark:border-[#6366F1] dark:bg-[#1E1B4B] dark:text-[#A5B4FC]'
                                  : 'border-[#E2E8F0] bg-[#F5F7FB] text-[#182230] dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#F1F5F9]'
                              }`}
                            >
                              {item}
                            </span>
                          ))
                        )}
                      </div>
                    </div>
                  )}

                  {currentStep.data.traversalOrder && (
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wide text-[#64748B] dark:text-[#94A3B8]">
                        {selectedAlgorithm === 'prim' ? 'MST Node Order' : 'Traversal Order'}
                      </div>
                      <p className="mt-1 font-mono text-xs font-medium text-[#182230] dark:text-[#F1F5F9]">
                        {currentStep.data.traversalOrder.length > 0
                          ? currentStep.data.traversalOrder.join(' → ')
                          : 'None yet'}
                      </p>
                    </div>
                  )}

                  {currentStep.data.levels && (
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wide text-[#64748B] dark:text-[#94A3B8]">
                        Node Levels
                      </div>
                      <div className="mt-1.5 grid grid-cols-3 gap-1.5 font-mono text-xs tabular-nums">
                        {Object.entries(currentStep.data.levels).map(([node, lvl]) => (
                          <div
                            key={node}
                            className="flex items-center justify-between rounded-md border border-[#E2E8F0] bg-[#F5F7FB] px-2 py-1 dark:border-[#334155] dark:bg-[#1E293B]"
                          >
                            <span className="font-semibold text-[#182230] dark:text-[#F1F5F9]">{node}</span>
                            <span className="text-[#64748B] dark:text-[#94A3B8]">L{lvl}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {currentStep.data.distances && (
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wide text-[#64748B] dark:text-[#94A3B8]">
                        Distances &amp; Predecessors
                      </div>
                      <div className="mt-1.5 overflow-hidden rounded-lg border border-[#E2E8F0] dark:border-[#334155]">
                        <table className="w-full text-left text-xs">
                          <thead className="bg-[#F5F7FB] text-[#64748B] dark:bg-[#1E293B] dark:text-[#94A3B8]">
                            <tr>
                              <th className="px-2.5 py-1.5 font-semibold">Node</th>
                              <th className="px-2.5 py-1.5 font-semibold">Distance</th>
                              <th className="px-2.5 py-1.5 font-semibold">Prev</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#E2E8F0] font-mono tabular-nums dark:divide-[#1E293B]">
                            {Object.entries(currentStep.data.distances).map(([node, dist]) => (
                              <tr key={node}>
                                <td className="px-2.5 py-1.5 font-semibold text-[#182230] dark:text-[#F1F5F9]">
                                  {node}
                                </td>
                                <td className="px-2.5 py-1.5 text-[#182230] dark:text-[#E2E8F0]">
                                  {dist === null ? '∞' : dist}
                                </td>
                                <td className="px-2.5 py-1.5 text-[#64748B] dark:text-[#94A3B8]">
                                  {currentStep.data.previous?.[node] ?? '—'}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {currentStep.data.matrix && (() => {
                    const mat = currentStep.data.matrix;
                    const updatedSet = new Set(mat.updatedCells ?? []);
                    const helperSet = new Set(mat.helperCells ?? []);
                    const activeK = mat.activeCell?.k ?? -1;

                    // Compute first step index for each stage D0..Dn so students can also jump to any matrix
                    const stageStepMap: Record<number, number> = {};
                    steps.forEach((s, idx) => {
                      const st = s.data.matrix?.stage;
                      if (st !== undefined && stageStepMap[st] === undefined) {
                        stageStepMap[st] = idx;
                      }
                    });
                    // Ensure final stage points to the final completed matrix if available
                    if (steps.length > 0) {
                      const lastSt = steps[steps.length - 1].data.matrix?.stage;
                      if (lastSt !== undefined) {
                        stageStepMap[lastSt] = steps.length - 1;
                      }
                    }

                    return (
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="text-xs font-semibold uppercase tracking-wide text-[#64748B] dark:text-[#94A3B8]">
                            Matrix {mat.matrixName}{' '}
                            <span className="font-normal normal-case">
                              (Stage {mat.stage} of {mat.totalStages})
                            </span>
                          </div>
                          {mat.intermediateVertex && (
                            <div className="text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA]">
                              Intermediate: {mat.intermediateVertex}
                            </div>
                          )}
                        </div>

                        {/* D0 .. Dn Stage Strip */}
                        <div
                          role="group"
                          aria-label="Floyd-Warshall matrix stages"
                          className="flex flex-wrap gap-1"
                        >
                          {Array.from({ length: mat.totalStages + 1 }, (_, st) => {
                            const targetIdx = stageStepMap[st];
                            const isCurrentStage = mat.stage === st;
                            const isAvailable = targetIdx !== undefined;
                            return (
                              <button
                                key={st}
                                type="button"
                                disabled={!isAvailable}
                                onClick={() => {
                                  if (targetIdx !== undefined) {
                                    setIsPlaying(false);
                                    setStepIndex(targetIdx);
                                  }
                                }}
                                className={`rounded border px-2 py-0.5 font-mono text-[11px] font-semibold transition-colors tabular-nums ${
                                  isCurrentStage
                                    ? 'border-[#4F46E5] bg-[#EEF2FF] text-[#4F46E5] dark:border-[#6366F1] dark:bg-[#1E1B4B] dark:text-[#A5B4FC]'
                                    : isAvailable
                                    ? 'border-[#E2E8F0] bg-[#F5F7FB] text-[#64748B] hover:text-[#182230] dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#94A3B8] dark:hover:text-[#F1F5F9]'
                                    : 'border-[#E2E8F0] bg-[#F5F7FB] text-[#94A3B8] opacity-45 dark:border-[#1E293B] dark:bg-[#0F172A]'
                                }`}
                              >
                                D{st}
                              </button>
                            );
                          })}
                        </div>

                        {mat.formula && (
                          <div className="rounded-lg border border-[#E2E8F0] bg-[#F5F7FB] px-3 py-2 font-mono text-xs font-medium text-[#182230] dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#E2E8F0] tabular-nums">
                            {mat.formula}
                          </div>
                        )}

                        <div className="overflow-x-auto rounded-lg border border-[#E2E8F0] dark:border-[#334155]">
                          <table className="w-full border-collapse text-center font-mono text-xs tabular-nums">
                            <thead className="bg-[#F5F7FB] text-[#64748B] dark:bg-[#1E293B] dark:text-[#94A3B8]">
                              <tr>
                                <th className="border-b border-r border-[#E2E8F0] px-2 py-1.5 text-[11px] font-semibold dark:border-[#334155]">
                                  {mat.matrixName}
                                </th>
                                {mat.labels.map((lbl, cIdx) => (
                                  <th
                                    key={lbl}
                                    className={`border-b border-[#E2E8F0] px-2 py-1.5 font-semibold dark:border-[#334155] ${
                                      cIdx === activeK
                                        ? 'bg-[#DBEAFE] text-[#1E40AF] dark:bg-[#1E3A8A] dark:text-[#EFF6FF]'
                                        : ''
                                    }`}
                                  >
                                    {lbl}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody>
                              {mat.values.map((row, rIdx) => (
                                <tr key={mat.labels[rIdx]}>
                                  <th
                                    className={`border-r border-[#E2E8F0] px-2 py-1.5 font-semibold dark:border-[#334155] ${
                                      rIdx === activeK
                                        ? 'bg-[#DBEAFE] text-[#1E40AF] dark:bg-[#1E3A8A] dark:text-[#EFF6FF]'
                                        : 'bg-[#F5F7FB] text-[#64748B] dark:bg-[#1E293B] dark:text-[#94A3B8]'
                                    }`}
                                  >
                                    {mat.labels[rIdx]}
                                  </th>
                                  {row.map((val, cIdx) => {
                                    const key = `${rIdx}-${cIdx}`;
                                    const isNegative = mat.negativeCell === key;
                                    const isUpdated = updatedSet.has(key);
                                    const isHelper = helperSet.has(key);

                                    let cellClass =
                                      'text-[#182230] dark:text-[#E2E8F0]';
                                    if (isNegative) {
                                      cellClass =
                                        'bg-[#FEE2E2] font-bold text-[#991B1B] dark:bg-[#450A0A] dark:text-[#FCA5A5]';
                                    } else if (isUpdated) {
                                      cellClass =
                                        'bg-[#DCFCE7] font-bold text-[#166534] dark:bg-[#14532D] dark:text-[#86EFAC]';
                                    } else if (isHelper) {
                                      cellClass =
                                        'bg-[#FEF3C7] font-semibold text-[#92400E] dark:bg-[#451A03] dark:text-[#FCD34D]';
                                    }

                                    return (
                                      <td
                                        key={cIdx}
                                        className={`border-t border-[#E2E8F0] px-2 py-1.5 dark:border-[#1E293B] ${cellClass}`}
                                      >
                                        {val === null ? '∞' : val}
                                      </td>
                                    );
                                  })}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>

                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-[#64748B] dark:text-[#94A3B8]">
                          <span className="inline-flex items-center gap-1.5">
                            <span className="inline-block h-2.5 w-2.5 rounded-xs border border-[#16A34A] bg-[#DCFCE7] dark:bg-[#14532D]" />
                            <span>Updated cell</span>
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <span className="inline-block h-2.5 w-2.5 rounded-xs border border-[#D97706] bg-[#FEF3C7] dark:bg-[#451A03]" />
                            <span>Path via k</span>
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <span className="inline-block h-2.5 w-2.5 rounded-xs border border-[#2563EB] bg-[#DBEAFE] dark:bg-[#1E3A8A]" />
                            <span>Intermediate k</span>
                          </span>
                        </div>
                      </div>
                    );
                  })()}

                  {currentStep.data.mstWeight !== undefined && (
                    <div className="flex items-center justify-between rounded-lg border border-[#E2E8F0] bg-[#F5F7FB] px-3 py-2 dark:border-[#334155] dark:bg-[#1E293B]">
                      <span className="text-xs font-semibold uppercase tracking-wide text-[#64748B] dark:text-[#94A3B8]">
                        Total MST Weight
                      </span>
                      <span className="font-mono text-base font-bold text-[#16A34A] dark:text-[#4ADE80] tabular-nums">
                        {currentStep.data.mstWeight}
                      </span>
                    </div>
                  )}

                  {currentStep.data.unionFindSets && (
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wide text-[#64748B] dark:text-[#94A3B8]">
                        Union-Find Sets
                      </div>
                      <div className="mt-1.5 flex flex-wrap gap-1.5 font-mono text-xs">
                        {currentStep.data.unionFindSets.map((set, idx) => (
                          <span
                            key={idx}
                            className="rounded-md border border-[#E2E8F0] bg-[#F5F7FB] px-2 py-1 text-[#182230] dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#F1F5F9]"
                          >
                            {`{${set.join(', ')}}`}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {currentStep.data.sortedEdges && (
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wide text-[#64748B] dark:text-[#94A3B8]">
                        Sorted Edges
                      </div>
                      <div className="mt-1.5 max-h-44 space-y-1 overflow-y-auto pr-1 font-mono text-xs tabular-nums">
                        {currentStep.data.sortedEdges.map((edge) => {
                          const statusText =
                            edge.status === 'selected'
                              ? 'Selected'
                              : edge.status === 'rejected'
                              ? 'Rejected'
                              : edge.status === 'candidate'
                              ? 'Checking'
                              : 'Pending';
                          const statusColor =
                            edge.status === 'selected'
                              ? 'text-[#16A34A] dark:text-[#4ADE80]'
                              : edge.status === 'rejected'
                              ? 'text-[#DC2626] dark:text-[#F87171]'
                              : edge.status === 'candidate'
                              ? 'text-[#D97706] dark:text-[#FBBF24]'
                              : 'text-[#64748B] dark:text-[#94A3B8]';
                          return (
                            <div
                              key={edge.id}
                              className="flex items-center justify-between rounded-md border border-[#E2E8F0] bg-[#FFFFFF] px-2.5 py-1 dark:border-[#334155] dark:bg-[#1E293B]"
                            >
                              <span className="font-semibold text-[#182230] dark:text-[#F1F5F9]">
                                {edge.label} (w={edge.weight})
                              </span>
                              <span className={`font-sans font-medium ${statusColor}`}>
                                {statusText}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="py-8 text-center text-sm text-[#64748B] dark:text-[#94A3B8]">
                Resolve the graph message above to begin step-by-step execution.
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
};
