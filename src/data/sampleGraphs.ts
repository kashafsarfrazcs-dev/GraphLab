import { GraphData } from '../types/graph';

export const DEFAULT_UNDIRECTED_GRAPH: GraphData = {
  directed: false,
  nodes: [
    { id: 'A', label: 'A', x: 130, y: 120 },
    { id: 'B', label: 'B', x: 350, y: 80 },
    { id: 'C', label: 'C', x: 580, y: 125 },
    { id: 'D', label: 'D', x: 160, y: 315 },
    { id: 'E', label: 'E', x: 380, y: 340 },
    { id: 'F', label: 'F', x: 605, y: 300 },
  ],
  edges: [
    { id: 'e-A-B', source: 'A', target: 'B', weight: 4 },
    { id: 'e-A-D', source: 'A', target: 'D', weight: 2 },
    { id: 'e-B-C', source: 'B', target: 'C', weight: 5 },
    { id: 'e-B-D', source: 'B', target: 'D', weight: 1 },
    { id: 'e-B-E', source: 'B', target: 'E', weight: 6 },
    { id: 'e-C-E', source: 'C', target: 'E', weight: 3 },
    { id: 'e-C-F', source: 'C', target: 'F', weight: 2 },
    { id: 'e-D-E', source: 'D', target: 'E', weight: 7 },
    { id: 'e-E-F', source: 'E', target: 'F', weight: 4 },
  ],
};

export const SIMPLE_FOUR_NODE_GRAPH: GraphData = {
  directed: false,
  nodes: [
    { id: 'A', label: 'A', x: 180, y: 220 },
    { id: 'B', label: 'B', x: 380, y: 105 },
    { id: 'C', label: 'C', x: 580, y: 220 },
    { id: 'D', label: 'D', x: 380, y: 335 },
  ],
  edges: [
    { id: 'e-s-A-B', source: 'A', target: 'B', weight: 3 },
    { id: 'e-s-A-D', source: 'A', target: 'D', weight: 5 },
    { id: 'e-s-B-C', source: 'B', target: 'C', weight: 4 },
    { id: 'e-s-B-D', source: 'B', target: 'D', weight: 1 },
    { id: 'e-s-C-D', source: 'C', target: 'D', weight: 2 },
  ],
};

export const NEGATIVE_WEIGHT_DIRECTED_GRAPH: GraphData = {
  directed: true,
  nodes: [
    { id: 'A', label: 'A', x: 120, y: 210 },
    { id: 'B', label: 'B', x: 310, y: 95 },
    { id: 'C', label: 'C', x: 310, y: 325 },
    { id: 'D', label: 'D', x: 520, y: 135 },
    { id: 'E', label: 'E', x: 580, y: 295 },
  ],
  edges: [
    { id: 'e-A-B', source: 'A', target: 'B', weight: 6 },
    { id: 'e-A-C', source: 'A', target: 'C', weight: 7 },
    { id: 'e-B-D', source: 'B', target: 'D', weight: 5 },
    { id: 'e-B-C', source: 'B', target: 'C', weight: 8 },
    { id: 'e-C-D', source: 'C', target: 'D', weight: -3 },
    { id: 'e-D-B', source: 'D', target: 'B', weight: -2 },
    { id: 'e-C-E', source: 'C', target: 'E', weight: 9 },
    { id: 'e-D-E', source: 'D', target: 'E', weight: 4 },
  ],
};

export const SAMPLE_GRAPH_PRESETS = [
  {
    id: 'default',
    label: '6-Node Weighted (Undirected)',
    graph: DEFAULT_UNDIRECTED_GRAPH,
  },
  {
    id: 'simple',
    label: '4-Node Starter (Undirected)',
    graph: SIMPLE_FOUR_NODE_GRAPH,
  },
  {
    id: 'negative',
    label: '5-Node Negative Weights (Directed)',
    graph: NEGATIVE_WEIGHT_DIRECTED_GRAPH,
  },
] as const;

export function cloneGraph(graph: GraphData): GraphData {
  return {
    directed: graph.directed,
    nodes: graph.nodes.map((n) => ({ ...n })),
    edges: graph.edges.map((e) => ({ ...e })),
  };
}
