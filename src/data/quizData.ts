import { QuizQuestion } from '../types/graph';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    algorithm: 'BFS',
    question: 'Which data structure does Breadth-First Search (BFS) use to explore vertices level by level?',
    options: [
      'Stack (LIFO)',
      'Queue (FIFO)',
      'Union-Find (Disjoint Set)',
      'Adjacency Matrix',
    ],
    correctIndex: 1,
    explanation:
      'BFS uses a First-In, First-Out (FIFO) Queue so that vertices discovered earlier (closer to the start) are processed before deeper vertices.',
  },
  {
    id: 2,
    algorithm: 'BFS',
    question: 'When is BFS guaranteed to find the shortest path between two vertices?',
    options: [
      'Only when the graph is a tree',
      'Whenever all edges have equal or unit weight (unweighted graph)',
      'Whenever the graph contains negative edge weights',
      'Only in directed acyclic graphs',
    ],
    correctIndex: 1,
    explanation:
      'Because BFS explores nodes in order of edge count (Level 0, Level 1, Level 2...), the first time it reaches a target in an unweighted graph is guaranteed to use the minimum number of edges.',
  },
  {
    id: 3,
    algorithm: 'DFS',
    question: 'What is the time complexity of Depth-First Search (DFS) on a graph represented with adjacency lists?',
    options: ['O(V)', 'O(V log V)', 'O(V + E)', 'O(V²)'],
    correctIndex: 2,
    explanation:
      'DFS visits each vertex at most once O(V) and inspects each edge at most once in directed graphs or twice in undirected graphs O(E), giving O(V + E).',
  },
  {
    id: 4,
    algorithm: 'DFS',
    question: 'Which task is Depth-First Search (DFS) particularly well suited for compared to BFS?',
    options: [
      'Finding shortest paths in weighted road maps',
      'Finding minimum-hop paths in unweighted social graphs',
      'Topological sorting and detecting cycles in a graph',
      'Computing an all-pairs shortest path matrix',
    ],
    correctIndex: 2,
    explanation:
      'DFS naturally tracks recursion/finishing order and active ancestor paths, making it ideal for topological sorting and cycle detection.',
  },
  {
    id: 5,
    algorithm: 'Dijkstra',
    question: "Why does Dijkstra's algorithm fail when a graph contains negative edge weights?",
    options: [
      'It cannot store negative integers in a priority queue',
      'Once a node is marked visited/settled, Dijkstra assumes no future path can lower its distance',
      'It enters an infinite loop on any directed edge',
      'It requires the graph to be disconnected',
    ],
    correctIndex: 1,
    explanation:
      "Dijkstra's greedy assumption relies on path costs never decreasing as more edges are added. A negative edge later in the graph could create a cheaper path to an already settled node.",
  },
  {
    id: 6,
    algorithm: 'Dijkstra',
    question: "At each step of Dijkstra's algorithm, which vertex is selected next from the unvisited set?",
    options: [
      'The vertex with the highest degree',
      'The vertex most recently added to a stack',
      'The unvisited vertex with the smallest tentative distance from the source',
      'Any random unvisited vertex',
    ],
    correctIndex: 2,
    explanation:
      'Dijkstra greedily picks the unvisited vertex with the smallest current known distance so it can safely lock in its shortest path and relax its neighbors.',
  },
  {
    id: 7,
    algorithm: 'Bellman-Ford',
    question: 'How many full passes over all edges does the Bellman-Ford algorithm perform before checking for negative cycles?',
    options: ['V passes', 'V - 1 passes', 'E - 1 passes', 'log V passes'],
    correctIndex: 1,
    explanation:
      'A simple shortest path in a graph of V vertices can contain at most V - 1 edges, so V - 1 relaxation passes are guaranteed to settle all shortest paths if no negative cycle exists.',
  },
  {
    id: 8,
    algorithm: 'Bellman-Ford',
    question: 'How does the Bellman-Ford algorithm detect a negative-weight cycle?',
    options: [
      'If any edge weight is less than zero during initialization',
      'If a vertex has more than two incoming edges',
      'If any edge can still be relaxed during an extra V-th pass',
      'If the priority queue becomes empty early',
    ],
    correctIndex: 2,
    explanation:
      'If no negative cycle exists, all shortest distances stabilize after V - 1 passes. Any further distance reduction on the V-th pass proves a negative-weight cycle is reachable.',
  },
  {
    id: 9,
    algorithm: 'Floyd-Warshall',
    question: 'What problem does the Floyd-Warshall algorithm solve?',
    options: [
      'Single-source shortest paths in O(V + E)',
      'Minimum Spanning Tree construction',
      'All-pairs shortest paths between every pair of vertices',
      'Bipartite graph coloring',
    ],
    correctIndex: 2,
    explanation:
      'Floyd-Warshall computes a V × V matrix containing the shortest path distance between every pair of vertices (i, j) in the graph.',
  },
  {
    id: 10,
    algorithm: 'Floyd-Warshall',
    question: 'What are the time and space complexities of the Floyd-Warshall algorithm?',
    options: [
      'Time O(V²), Space O(V)',
      'Time O(V³), Space O(V²)',
      'Time O(V · E), Space O(V)',
      'Time O(E log E), Space O(V + E)',
    ],
    correctIndex: 1,
    explanation:
      'Floyd-Warshall uses three nested loops over V vertices — O(V³) time — and maintains a V × V distance matrix — O(V²) space.',
  },
  {
    id: 11,
    algorithm: 'Prim',
    question: "How does Prim's algorithm select the next edge to add to the Minimum Spanning Tree?",
    options: [
      'It picks the globally smallest edge anywhere in the graph',
      'It picks the minimum-weight edge connecting a visited MST vertex to an unvisited vertex',
      'It picks the largest-weight edge to avoid cycles',
      'It always picks edges in alphabetical node order',
    ],
    correctIndex: 1,
    explanation:
      "Prim's algorithm maintains a single growing tree and greedily chooses the lightest edge crossing the cut between MST vertices and non-MST vertices.",
  },
  {
    id: 12,
    algorithm: 'Prim',
    question: 'How many edges will a Minimum Spanning Tree contain for a connected graph with V vertices?',
    options: ['V edges', 'V + 1 edges', 'V - 1 edges', 'E / 2 edges'],
    correctIndex: 2,
    explanation:
      'Any tree connecting V vertices without forming a cycle always has exactly V - 1 edges.',
  },
  {
    id: 13,
    algorithm: 'Kruskal',
    question: "Which data structure does Kruskal's algorithm rely on to quickly detect whether adding an edge creates a cycle?",
    options: [
      'FIFO Queue',
      'Union-Find (Disjoint Set Union)',
      '2D Distance Matrix',
      'Adjacency Matrix',
    ],
    correctIndex: 1,
    explanation:
      'Union-Find tracks connected components. If Find(u) equals Find(v), then u and v are already connected, so adding edge (u, v) would form a cycle.',
  },
  {
    id: 14,
    algorithm: 'Kruskal',
    question: "What is the very first step of Kruskal's algorithm?",
    options: [
      'Select a starting vertex and mark it visited',
      'Initialize all distances to infinity',
      'Sort all edges in ascending order of their weights',
      'Run BFS to check node levels',
    ],
    correctIndex: 2,
    explanation:
      "Kruskal's algorithm processes edges globally from lightest to heaviest, so it begins by sorting all edges in non-decreasing weight order.",
  },
  {
    id: 15,
    algorithm: 'Comparison',
    question: 'Which pair of algorithms both require an undirected weighted graph to produce a Minimum Spanning Tree?',
    options: [
      'BFS and Dijkstra',
      'Bellman-Ford and Floyd-Warshall',
      'Prim and Kruskal',
      'DFS and Bellman-Ford',
    ],
    correctIndex: 2,
    explanation:
      "Both Prim's and Kruskal's algorithms construct Minimum Spanning Trees (MSTs) on undirected weighted graphs.",
  },
  {
    id: 16,
    algorithm: 'Comparison',
    question: 'You have a sparse graph with negative edge weights and need shortest paths from node A. Which algorithm should you choose?',
    options: [
      "Dijkstra's Algorithm",
      'Bellman-Ford Algorithm',
      'Breadth-First Search',
      "Prim's Algorithm",
    ],
    correctIndex: 1,
    explanation:
      'Bellman-Ford handles negative edge weights accurately from a single source and detects negative cycles, whereas Dijkstra requires non-negative weights.',
  },
];
