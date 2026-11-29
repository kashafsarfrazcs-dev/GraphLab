import React, { useState } from 'react';
import { ArrowLeftRight } from 'lucide-react';
import { ALGORITHM_MAP, ALGORITHMS_DATA } from '../data/algorithmsData';
import { AlgorithmId } from '../types/graph';

const QUICK_PAIRS: { label: string; a: AlgorithmId; b: AlgorithmId }[] = [
  { label: 'BFS vs DFS', a: 'bfs', b: 'dfs' },
  { label: 'Dijkstra vs Bellman-Ford', a: 'dijkstra', b: 'bellman-ford' },
  { label: 'Bellman-Ford vs Floyd-Warshall', a: 'bellman-ford', b: 'floyd-warshall' },
  { label: 'Prim vs Kruskal', a: 'prim', b: 'kruskal' },
];

export const CompareView: React.FC = () => {
  const [algoA, setAlgoA] = useState<AlgorithmId>('bfs');
  const [algoB, setAlgoB] = useState<AlgorithmId>('dfs');

  const dataA = ALGORITHM_MAP[algoA];
  const dataB = ALGORITHM_MAP[algoB];

  const rows: {
    feature: string;
    valueA: string;
    valueB: string;
    mono?: boolean;
  }[] = [
    {
      feature: 'Approach',
      valueA: dataA.compare.approach,
      valueB: dataB.compare.approach,
    },
    {
      feature: 'Data structure',
      valueA: dataA.compare.dataStructure,
      valueB: dataB.compare.dataStructure,
    },
    {
      feature: 'Time complexity',
      valueA: dataA.compare.timeComplexity,
      valueB: dataB.compare.timeComplexity,
      mono: true,
    },
    {
      feature: 'Space complexity',
      valueA: dataA.compare.spaceComplexity,
      valueB: dataB.compare.spaceComplexity,
      mono: true,
    },
    {
      feature: 'Main purpose',
      valueA: dataA.compare.mainPurpose,
      valueB: dataB.compare.mainPurpose,
    },
    {
      feature: 'Advantages',
      valueA: dataA.compare.advantages,
      valueB: dataB.compare.advantages,
    },
    {
      feature: 'Limitations',
      valueA: dataA.compare.limitations,
      valueB: dataB.compare.limitations,
    },
    {
      feature: 'Suitable use cases',
      valueA: dataA.compare.suitableUseCases,
      valueB: dataB.compare.suitableUseCases,
    },
  ];

  const handleSwap = () => {
    setAlgoA(algoB);
    setAlgoB(algoA);
  };

  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <h1 className="font-display text-2xl font-bold text-[#182230] dark:text-[#F1F5F9]">
          Compare Algorithms
        </h1>
        <p className="text-sm text-[#64748B] dark:text-[#94A3B8]">
          Select any two graph algorithms to compare their approach, complexity, and ideal use cases side by side.
        </p>
      </header>

      {/* Selector Bar */}
      <section className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-4 shadow-xs dark:border-[#1E293B] dark:bg-[#0F172A] space-y-4">
        <div className="grid grid-cols-1 items-end gap-3 md:grid-cols-[1fr_auto_1fr]">
          <div className="flex flex-col gap-1">
            <label htmlFor="compare-a" className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
              First Algorithm
            </label>
            <select
              id="compare-a"
              value={algoA}
              onChange={(e) => setAlgoA(e.target.value as AlgorithmId)}
              className="h-10 w-full rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] px-3 text-sm font-medium text-[#182230] focus:border-[#4F46E5] focus:outline-none dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#F1F5F9]"
            >
              {ALGORITHMS_DATA.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.name}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={handleSwap}
            aria-label="Swap selected algorithms"
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] px-3 text-sm font-medium text-[#64748B] transition-colors hover:bg-[#F5F7FB] hover:text-[#182230] dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#94A3B8] dark:hover:bg-[#334155] dark:hover:text-[#F1F5F9] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]"
          >
            <ArrowLeftRight className="h-4 w-4" aria-hidden="true" />
            <span className="md:hidden">Swap</span>
          </button>

          <div className="flex flex-col gap-1">
            <label htmlFor="compare-b" className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
              Second Algorithm
            </label>
            <select
              id="compare-b"
              value={algoB}
              onChange={(e) => setAlgoB(e.target.value as AlgorithmId)}
              className="h-10 w-full rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] px-3 text-sm font-medium text-[#182230] focus:border-[#4F46E5] focus:outline-none dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#F1F5F9]"
            >
              {ALGORITHMS_DATA.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 border-t border-[#E2E8F0] pt-3 dark:border-[#1E293B]">
          <span className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">Quick pairs:</span>
          {QUICK_PAIRS.map((pair) => {
            const active = algoA === pair.a && algoB === pair.b;
            return (
              <button
                key={pair.label}
                type="button"
                onClick={() => {
                  setAlgoA(pair.a);
                  setAlgoB(pair.b);
                }}
                className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                  active
                    ? 'border-[#4F46E5] bg-[#EEF2FF] text-[#4F46E5] dark:border-[#6366F1] dark:bg-[#1E1B4B] dark:text-[#A5B4FC]'
                    : 'border-[#E2E8F0] bg-[#F5F7FB] text-[#182230] hover:bg-[#EEF2FF] dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#E2E8F0] dark:hover:bg-[#334155]'
                }`}
              >
                {pair.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Aligned Side-by-Side Comparison Table */}
      <section className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] shadow-xs dark:border-[#1E293B] dark:bg-[#0F172A]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] table-fixed border-collapse text-left">
            <thead>
              <tr className="border-b border-[#E2E8F0] bg-[#F5F7FB] dark:border-[#1E293B] dark:bg-[#1E293B]">
                <th className="w-1/5 px-5 py-3.5 text-xs font-semibold uppercase tracking-wide text-[#64748B] dark:text-[#94A3B8]">
                  Feature
                </th>
                <th className="w-2/5 border-l border-[#E2E8F0] px-5 py-3.5 font-display text-sm font-bold text-[#4F46E5] dark:border-[#334155] dark:text-[#A5B4FC]">
                  {dataA.shortName}
                </th>
                <th className="w-2/5 border-l border-[#E2E8F0] px-5 py-3.5 font-display text-sm font-bold text-[#0F766E] dark:border-[#334155] dark:text-[#2DD4BF]">
                  {dataB.shortName}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E293B]">
              {rows.map((row) => (
                <tr key={row.feature} className="align-top">
                  <th
                    scope="row"
                    className="px-5 py-4 text-sm font-semibold text-[#182230] dark:text-[#F1F5F9]"
                  >
                    {row.feature}
                  </th>
                  <td
                    className={`border-l border-[#E2E8F0] px-5 py-4 text-sm leading-relaxed text-[#182230] dark:border-[#1E293B] dark:text-[#E2E8F0] ${
                      row.mono ? 'font-mono font-medium tabular-nums' : ''
                    }`}
                  >
                    {row.valueA}
                  </td>
                  <td
                    className={`border-l border-[#E2E8F0] px-5 py-4 text-sm leading-relaxed text-[#182230] dark:border-[#1E293B] dark:text-[#E2E8F0] ${
                      row.mono ? 'font-mono font-medium tabular-nums' : ''
                    }`}
                  >
                    {row.valueB}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
