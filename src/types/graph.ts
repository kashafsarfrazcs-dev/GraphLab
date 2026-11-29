export type SectionId =
  | 'dashboard'
  | 'algorithms'
  | 'builder'
  | 'visualizer'
  | 'compare'
  | 'learn'
  | 'quiz';

export type AlgorithmId =
  | 'bfs'
  | 'dfs'
  | 'dijkstra'
  | 'bellman-ford'
  | 'floyd-warshall'
  | 'prim'
  | 'kruskal';

export interface GraphNode {
  id: string;
  label: string;
  x: number;
  y: number;
}

export interface GraphEdge {
  id: string;
  source: string;
  target: string;
  weight: number;
}

export interface GraphData {
  nodes: GraphNode[];
  edges: GraphEdge[];
  directed: boolean;
}

export type NodeVisualState = 'unvisited' | 'current' | 'visited';
export type EdgeVisualState = 'default' | 'candidate' | 'selected' | 'rejected';

export interface VisualizerDataSnapshot {
  queue?: string[];
  stack?: string[];
  traversalOrder?: string[];
  levels?: Record<string, number>;
  distances?: Record<string, number | null>;
  previous?: Record<string, string | null>;
  passInfo?: string;
  matrix?: {
    matrixName: string;
    stage: number;
    totalStages: number;
    intermediateVertex: string | null;
    labels: string[];
    values: (number | null)[][];
    activeCell?: { i: number; j: number; k: number };
    helperCells?: string[];
    updatedCells?: string[];
    negativeCell?: string;
    formula?: string;
  };
  sortedEdges?: {
    id: string;
    label: string;
    weight: number;
    status: 'pending' | 'candidate' | 'selected' | 'rejected';
  }[];
  unionFindSets?: string[][];
  mstWeight?: number;
  negativeCycleDetected?: boolean;
}

export interface VisualizerStep {
  stepNumber: number;
  operation: string;
  whatIsHappening: string;
  whyDoingIt: string;
  nodeStates: Record<string, NodeVisualState>;
  edgeStates: Record<string, EdgeVisualState>;
  data: VisualizerDataSnapshot;
}

export interface AlgorithmExecutionResult {
  steps: VisualizerStep[];
  error?: string;
  warning?: string;
}

export interface AlgorithmDetail {
  id: AlgorithmId;
  name: string;
  shortName: string;
  category: 'Traversal' | 'Shortest Path' | 'Minimum Spanning Tree';
  requiresStartNode: boolean;
  oneSentenceSummary: string;
  whatItIs: string;
  whatProblemItSolves: string;
  howItWorks: string[];
  realLifeExample: string;
  timeComplexity: string;
  spaceComplexity: string;
  compare: {
    approach: string;
    dataStructure: string;
    timeComplexity: string;
    spaceComplexity: string;
    mainPurpose: string;
    advantages: string;
    limitations: string;
    suitableUseCases: string;
  };
  lesson: {
    topicHeading: string;
    whatIsIt: string;
    whyUseIt: string;
    howDoesItWork: string[];
    stepByStepExample: {
      intro: string;
      steps: string[];
      diagramType: AlgorithmId;
    };
    pseudocode: string;
    timeComplexityDetail: string;
    spaceComplexityDetail: string;
    advantages: string[];
    limitations: string[];
    shortRecap: string;
  };
}

export interface QuizQuestion {
  id: number;
  algorithm: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}
