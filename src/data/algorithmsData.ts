import { AlgorithmDetail } from '../types/graph';

export const ALGORITHMS_DATA: AlgorithmDetail[] = [
  {
    id: 'bfs',
    name: 'Breadth-First Search (BFS)',
    shortName: 'BFS',
    category: 'Traversal',
    requiresStartNode: true,
    oneSentenceSummary:
      'Explores a graph level by level from a starting node using a First-In, First-Out queue.',
    whatItIs:
      'Breadth-First Search (BFS) is a fundamental graph traversal algorithm that visits all neighbors of a node before moving deeper into the graph.',
    whatProblemItSolves:
      'Finds all reachable vertices from a source and guarantees the shortest path (fewest edges) in unweighted graphs.',
    howItWorks: [
      'Start by placing the source node into a queue and marking it as visited.',
      'Remove the front node from the queue and examine each of its neighbors.',
      'Mark unvisited neighbors as visited and add them to the back of the queue.',
      'Repeat until the queue becomes empty.',
    ],
    realLifeExample:
      'Finding the shortest number of friend-of-friend connections between two people on a social network.',
    timeComplexity: 'O(V + E)',
    spaceComplexity: 'O(V)',
    compare: {
      approach: 'Level-by-level breadth exploration',
      dataStructure: 'Queue (FIFO)',
      timeComplexity: 'O(V + E)',
      spaceComplexity: 'O(V)',
      mainPurpose: 'Level-order traversal and shortest path in unweighted graphs',
      advantages: 'Guarantees minimum edge count; never gets stuck in deep infinite paths on finite graphs.',
      limitations: 'Can consume significant memory when a graph has a large branching factor.',
      suitableUseCases: 'Social network degrees of separation, peer-to-peer broadcasting, unweighted shortest paths.',
    },
    lesson: {
      topicHeading: 'Lesson 1: Breadth-First Search (BFS)',
      whatIsIt:
        'Breadth-First Search is a systematic way to visit every reachable node in a graph starting from a chosen source node. Instead of diving straight down one path, BFS expands outward in concentric rings—visiting every node 1 step away, then 2 steps away, and so on.',
      whyUseIt:
        'Because BFS always finishes all nodes at distance d before touching any node at distance d + 1, the first time it discovers a node is guaranteed to be along a path with the fewest possible edges.',
      howDoesItWork: [
        'Create a visited set and a Queue (First-In, First-Out).',
        'Mark the start node as visited, assign it Level 0, and enqueue it.',
        'While the queue is not empty, dequeue the front node u.',
        'For every neighbor v of u: if v is not visited, mark v visited, set Level(v) = Level(u) + 1, and enqueue v.',
      ],
      stepByStepExample: {
        intro: 'Consider a small graph where A connects to B and D, and B connects to C and E. Starting BFS at A:',
        steps: [
          'Level 0: Visit A. Queue = [A].',
          'Dequeue A -> discover neighbors B and D at Level 1. Queue = [B, D].',
          'Dequeue B -> discover neighbor C at Level 2 (D is already visited). Queue = [D, C].',
          'Dequeue D -> discover neighbor E at Level 2. Queue = [C, E].',
          'Dequeue C and E -> no new unvisited neighbors. Traversal order: A, B, D, C, E.',
        ],
        diagramType: 'bfs',
      },
      pseudocode: `BFS(Graph, start):
  create queue Q and visited set V
  mark start as visited, level[start] = 0
  Q.enqueue(start)

  while Q is not empty:
    u = Q.dequeue()
    for each neighbor v of u:
      if v is not in V:
        mark v as visited
        level[v] = level[u] + 1
        Q.enqueue(v)`,
      timeComplexityDetail:
        'O(V + E) — Each vertex is enqueued and dequeued at most once O(V), and each edge is inspected at most twice in an undirected graph or once in a directed graph O(E).',
      spaceComplexityDetail:
        'O(V) — The visited set, level map, and queue hold at most V vertices in memory.',
      advantages: [
        'Always finds the shortest path in terms of number of edges for unweighted graphs.',
        'Simple, iterative implementation with predictable level-by-level behavior.',
        'Easy to adapt for bipartite checking and connected components.',
      ],
      limitations: [
        'Ignores edge weights — does not find cheapest weighted paths.',
        'Stores entire frontier levels in the queue, using more memory on wide graphs than DFS.',
      ],
      shortRecap:
        'BFS uses a Queue to explore a graph layer by layer. It runs in O(V + E) time, uses O(V) space, and finds shortest paths when all edges have equal weight.',
    },
  },
  {
    id: 'dfs',
    name: 'Depth-First Search (DFS)',
    shortName: 'DFS',
    category: 'Traversal',
    requiresStartNode: true,
    oneSentenceSummary:
      'Explores as far down each branch as possible before backtracking using a Last-In, First-Out stack.',
    whatItIs:
      'Depth-First Search (DFS) is a graph traversal method that follows a single path deeply until it hits a dead end, then backtracks to explore alternative branches.',
    whatProblemItSolves:
      'Detects cycles, finds connected components, performs topological sorting, and explores mazes or decision trees.',
    howItWorks: [
      'Push the starting node onto a stack (or call recursively).',
      'Pop the top node; if it has not been visited yet, mark it visited.',
      'Push all of its unvisited neighbors onto the stack.',
      'Repeat until the stack is empty and all reachable paths are explored.',
    ],
    realLifeExample:
      'Solving a maze by walking down one corridor until you reach a dead end, then turning back to the last intersection.',
    timeComplexity: 'O(V + E)',
    spaceComplexity: 'O(V)',
    compare: {
      approach: 'Deep branch-first exploration with backtracking',
      dataStructure: 'Stack (LIFO) or Recursion Call Stack',
      timeComplexity: 'O(V + E)',
      spaceComplexity: 'O(V)',
      mainPurpose: 'Cycle detection, topological sort, path existence, connected components',
      advantages: 'Uses less memory on wide graphs; natural fit for recursion and structural graph problems.',
      limitations: 'Does not guarantee the shortest path to a target node.',
      suitableUseCases: 'Maze solving, dependency resolution (topological sort), cycle detection, strongly connected components.',
    },
    lesson: {
      topicHeading: 'Lesson 2: Depth-First Search (DFS)',
      whatIsIt:
        'Depth-First Search dives deep into a graph along one branch before backing up. Think of exploring a cave system by always taking the first unexplored tunnel until you hit a wall, then returning to the previous junction.',
      whyUseIt:
        'DFS reveals the deep structure of a graph. It is the backbone of topological sorting, cycle detection, finding bridges/articulation points, and solving backtracking puzzles.',
      howDoesItWork: [
        'Create an empty Stack (Last-In, First-Out) and a visited set.',
        'Push the start node onto the stack.',
        'While the stack is not empty, pop the top node u.',
        'If u is unvisited, mark u visited and push its unvisited neighbors onto the stack.',
      ],
      stepByStepExample: {
        intro: 'Using a graph where A connects to B and D, and B connects to C and E, starting DFS at A:',
        steps: [
          'Push A. Stack = [A].',
          'Pop A -> mark A visited, push neighbors D and B. Stack = [D, B].',
          'Pop B -> mark B visited, push neighbors E and C. Stack = [D, E, C].',
          'Pop C -> mark C visited (no new neighbors). Stack = [D, E].',
          'Pop E -> mark E visited. Pop D -> mark D visited. Traversal order: A, B, C, E, D.',
        ],
        diagramType: 'dfs',
      },
      pseudocode: `DFS(Graph, start):
  create stack S and visited set V
  S.push(start)

  while S is not empty:
    u = S.pop()
    if u is not in V:
      mark u as visited
      for each neighbor v of u:
        if v is not in V:
          S.push(v)`,
      timeComplexityDetail:
        'O(V + E) — Every reachable vertex and every edge is processed once.',
      spaceComplexityDetail:
        'O(V) — The stack and visited set store at most O(V) vertices in the worst case (a long path of length V).',
      advantages: [
        'Memory efficient on wide graphs with modest depth.',
        'Ideal for detecting cycles, finding connected components, and topological ordering.',
        'Easy to write both recursively and iteratively.',
      ],
      limitations: [
        'The first path found to a destination is not guaranteed to be the shortest.',
        'Deep recursion can risk call-stack overflow on huge graphs unless written iteratively.',
      ],
      shortRecap:
        'DFS uses a Stack to explore deep paths before backtracking. It runs in O(V + E) time and powers structural graph tasks like cycle detection and topological sorting.',
    },
  },
  {
    id: 'dijkstra',
    name: "Dijkstra's Algorithm",
    shortName: 'Dijkstra',
    category: 'Shortest Path',
    requiresStartNode: true,
    oneSentenceSummary:
      'Computes shortest paths from a single source in graphs with non-negative edge weights greedily.',
    whatItIs:
      "Dijkstra's algorithm is a greedy single-source shortest path algorithm that progressively locks in the closest unvisited node and relaxes its outgoing edges.",
    whatProblemItSolves:
      'Finds the minimum total weight path from one starting vertex to all other vertices when no edge has a negative weight.',
    howItWorks: [
      'Set distance to start node as 0 and all other nodes to infinity.',
      'Repeatedly pick the unvisited node u with the smallest known distance.',
      'Mark u as settled (visited) and check each neighbor v.',
      'If distance(u) + weight(u, v) < distance(v), update distance(v) and record u as its predecessor.',
    ],
    realLifeExample:
      'GPS navigation apps calculating the fastest driving route between your current location and destinations.',
    timeComplexity: 'O((V + E) log V)',
    spaceComplexity: 'O(V)',
    compare: {
      approach: 'Greedy selection of minimum-distance unvisited vertex',
      dataStructure: 'Priority Queue (Min-Heap) + Distance Array',
      timeComplexity: 'O((V + E) log V) with binary heap',
      spaceComplexity: 'O(V)',
      mainPurpose: 'Single-source shortest paths with non-negative weights',
      advantages: 'Fast and optimal whenever edge weights are zero or positive.',
      limitations: 'Fails on negative edge weights because settled nodes are never revisited.',
      suitableUseCases: 'Road map routing, network packet routing (OSPF), airline route optimization.',
    },
    lesson: {
      topicHeading: "Lesson 3: Dijkstra's Shortest Path Algorithm",
      whatIsIt:
        "Dijkstra's algorithm finds the cheapest path from one starting vertex to every other vertex in a weighted graph, provided all edge weights are non-negative (>= 0).",
      whyUseIt:
        'In real networks—like roads, fiber cables, or flight connections—edges have different costs or distances. BFS only counts hops, whereas Dijkstra accounts for edge weights while staying very fast.',
      howDoesItWork: [
        'Initialize dist[start] = 0 and dist[v] = ∞ for all other vertices.',
        'Keep all vertices unvisited. Pick the unvisited vertex u with the minimum dist[u].',
        'Mark u as settled/visited—since all weights are >= 0, no future detour can make u cheaper.',
        'Relax every edge (u, v): if dist[u] + w(u, v) < dist[v], update dist[v] and set prev[v] = u.',
      ],
      stepByStepExample: {
        intro: 'Starting at A with edges A-B(4), A-D(2), D-B(1), B-C(5):',
        steps: [
          'Init: dist[A]=0, dist[B]=∞, dist[C]=∞, dist[D]=∞.',
          'Pick A (0): relax A->B (4) and A->D (2). Settled: {A}.',
          'Pick smallest unvisited D (2): relax D->B -> 2 + 1 = 3 < 4! Update dist[B] = 3, prev[B] = D.',
          'Pick smallest unvisited B (3): relax B->C -> 3 + 5 = 8. Update dist[C] = 8.',
          'Final shortest distances from A: A=0, D=2, B=3, C=8.',
        ],
        diagramType: 'dijkstra',
      },
      pseudocode: `Dijkstra(Graph, start):
  for each vertex v:
    dist[v] = infinity
    prev[v] = null
  dist[start] = 0

  while unvisited vertices remain:
    u = unvisited vertex with smallest dist[u]
    mark u as visited
    for each neighbor v of u:
      if dist[u] + weight(u, v) < dist[v]:
        dist[v] = dist[u] + weight(u, v)
        prev[v] = u`,
      timeComplexityDetail:
        'O((V + E) log V) using a binary min-heap priority queue, or O(V²) with a simple array scan.',
      spaceComplexityDetail:
        'O(V) — Stores distance, predecessor, and visited state for each vertex.',
      advantages: [
        'Much faster than Bellman-Ford on graphs with non-negative weights.',
        'Produces a full shortest-path tree from the source via predecessor pointers.',
      ],
      limitations: [
        'Produces incorrect results or fails if any edge weight is negative.',
        'Computes paths from only one source vertex at a time.',
      ],
      shortRecap:
        "Dijkstra greedily settles the closest unvisited node and relaxes its neighbors. Always verify that edge weights are non-negative before running it.",
    },
  },
  {
    id: 'bellman-ford',
    name: 'Bellman-Ford Algorithm',
    shortName: 'Bellman-Ford',
    category: 'Shortest Path',
    requiresStartNode: true,
    oneSentenceSummary:
      'Finds single-source shortest paths even with negative edge weights and detects negative cycles.',
    whatItIs:
      'The Bellman-Ford algorithm computes shortest paths from a single source vertex by repeatedly relaxing every edge in the graph up to V - 1 times.',
    whatProblemItSolves:
      'Handles graphs with negative edge weights where Dijkstra fails, and alerts when a reachable negative-weight cycle makes shortest paths undefined.',
    howItWorks: [
      'Initialize distance to source as 0 and all other vertices as infinity.',
      'Run V - 1 passes; in each pass, attempt to relax every edge in the graph.',
      'Perform one extra pass (pass V) over all edges.',
      'If any distance can still be reduced in pass V, a negative-weight cycle exists.',
    ],
    realLifeExample:
      'Detecting currency exchange arbitrage loops where converting money around a cycle yields a net profit.',
    timeComplexity: 'O(V · E)',
    spaceComplexity: 'O(V)',
    compare: {
      approach: 'Dynamic programming / repeated full-graph edge relaxation',
      dataStructure: 'Edge List + Distance Array',
      timeComplexity: 'O(V · E)',
      spaceComplexity: 'O(V)',
      mainPurpose: 'Single-source shortest paths allowing negative edge weights',
      advantages: 'Supports negative edge weights and reliably detects negative-weight cycles.',
      limitations: 'Slower than Dijkstra on dense graphs with non-negative weights.',
      suitableUseCases: 'Currency arbitrage detection, distance-vector network protocols (RIP), graphs with penalties/rebates.',
    },
    lesson: {
      topicHeading: 'Lesson 4: Bellman-Ford Algorithm',
      whatIsIt:
        'Bellman-Ford is a single-source shortest path algorithm that works even when some edges have negative weights. Instead of greedily locking in nodes like Dijkstra, it systematically relaxes every edge V - 1 times.',
      whyUseIt:
        'Any simple path in a graph with V vertices has at most V - 1 edges. By relaxing all edges V - 1 times, shortest-path information propagates across every possible path length—and a V-th pass catches negative cycles.',
      howDoesItWork: [
        'Set dist[start] = 0 and dist[v] = ∞ for all other vertices.',
        'Repeat V - 1 times: iterate through every edge (u, v, w). If dist[u] + w < dist[v], update dist[v] = dist[u] + w.',
        'Run one extra check pass over all edges.',
        'If any edge can still improve dist[v], report a negative-weight cycle.',
      ],
      stepByStepExample: {
        intro: 'On a directed graph with A->B(6), A->C(7), C->D(-3), D->B(-2) starting at A:',
        steps: [
          'Init: dist[A]=0, others=∞.',
          'Pass 1: A->B sets dist[B]=6; A->C sets dist[C]=7; C->D sets dist[D]=7+(-3)=4; D->B lowers dist[B] to 4+(-2)=2.',
          'Pass 2: Check all edges again; no further improvements occur (converged!).',
          'Negative Cycle Check: No edge relaxes in the final check, so shortest paths are valid.',
        ],
        diagramType: 'bellman-ford',
      },
      pseudocode: `BellmanFord(Vertices, Edges, start):
  dist[v] = infinity for all v; dist[start] = 0

  repeat |V| - 1 times:
    for each edge (u, v, w) in Edges:
      if dist[u] != infinity and dist[u] + w < dist[v]:
        dist[v] = dist[u] + w
        prev[v] = u

  for each edge (u, v, w) in Edges:
    if dist[u] != infinity and dist[u] + w < dist[v]:
      return "Negative cycle detected"`,
      timeComplexityDetail:
        'O(V · E) — Performs up to V - 1 passes, scanning all E edges per pass.',
      spaceComplexityDetail:
        'O(V) — Stores distance and predecessor arrays of size V.',
      advantages: [
        'Works accurately with negative edge weights.',
        'Detects reachable negative-weight cycles automatically.',
        'Simple to distribute across network routers.',
      ],
      limitations: [
        'Significantly slower than Dijkstra on large graphs with non-negative weights.',
      ],
      shortRecap:
        'Bellman-Ford relaxes all edges V - 1 times in O(V · E) time. Use it whenever negative weights or negative cycles may exist.',
    },
  },
  {
    id: 'floyd-warshall',
    name: 'Floyd-Warshall Algorithm',
    shortName: 'Floyd-Warshall',
    category: 'Shortest Path',
    requiresStartNode: false,
    oneSentenceSummary:
      'Computes shortest paths between every pair of vertices simultaneously using dynamic programming.',
    whatItIs:
      'Floyd-Warshall is an all-pairs shortest path algorithm that iteratively considers each vertex as a possible intermediate stopover between every pair (i, j).',
    whatProblemItSolves:
      'Finds a complete V × V distance matrix giving the shortest path between all pairs of vertices in one execution.',
    howItWorks: [
      'Initialize a V × V matrix with direct edge weights (0 on diagonal, infinity where no edge exists).',
      'Pick each vertex k in turn as an intermediate vertex.',
      'For every pair (i, j), check if going i -> k -> j is shorter than the current i -> j distance.',
      'If any diagonal entry D[i][i] becomes negative, a negative cycle exists.',
    ],
    realLifeExample:
      'Precomputing a mileage and travel-time table between every pair of major cities in a logistics atlas.',
    timeComplexity: 'O(V³)',
    spaceComplexity: 'O(V²)',
    compare: {
      approach: 'All-pairs dynamic programming via intermediate vertices',
      dataStructure: '2D Adjacency / Distance Matrix (V × V)',
      timeComplexity: 'O(V³)',
      spaceComplexity: 'O(V²)',
      mainPurpose: 'All-pairs shortest paths in dense or small-to-medium graphs',
      advantages: 'Simple nested loop; computes all pairs at once; handles negative weights (no negative cycles).',
      limitations: 'Cubic O(V³) time and O(V²) space become prohibitive for very large graphs.',
      suitableUseCases: 'City-to-city distance tables, transitive closure, dense weighted graphs with up to a few hundred nodes.',
    },
    lesson: {
      topicHeading: 'Lesson 5: Floyd-Warshall Algorithm',
      whatIsIt:
        'Instead of finding shortest paths from just one starting node, Floyd-Warshall calculates the shortest distance between every pair of vertices (i, j) in the graph at once.',
      whyUseIt:
        'When an application frequently asks "what is the shortest distance between X and Y?" for arbitrary pairs, precomputing a V × V matrix gives instant O(1) lookups.',
      howDoesItWork: [
        'Build a V × V matrix D where D[i][i] = 0, D[i][j] = weight(i, j) for direct edges, and ∞ otherwise.',
        'For k = 1 to V (intermediate vertex):',
        'For every source i and destination j: set D[i][j] = min(D[i][j], D[i][k] + D[k][j]).',
        'After all k, check if any D[i][i] < 0, which indicates a negative cycle.',
      ],
      stepByStepExample: {
        intro: 'Suppose direct edges are A->B(4), B->C(5), and A->C(12):',
        steps: [
          'Initial matrix has D[A][C] = 12, D[A][B] = 4, D[B][C] = 5.',
          'When intermediate vertex k = A: no shorter paths through A.',
          'When intermediate vertex k = B: test A -> B -> C: D[A][B] + D[B][C] = 4 + 5 = 9 < 12.',
          'Update D[A][C] = 9. Matrix now holds all shortest pair distances.',
        ],
        diagramType: 'floyd-warshall',
      },
      pseudocode: `FloydWarshall(Graph):
  initialize V x V matrix D with direct edge weights (0 on diagonal)

  for k from 1 to V:
    for i from 1 to V:
      for j from 1 to V:
        if D[i][k] + D[k][j] < D[i][j]:
          D[i][j] = D[i][k] + D[k][j]`,
      timeComplexityDetail:
        'O(V³) — Three nested loops each running V times.',
      spaceComplexityDetail:
        'O(V²) — Stores the V × V distance matrix.',
      advantages: [
        'Computes shortest paths for all pairs simultaneously in very clean code.',
        'Works on dense graphs and supports negative edge weights.',
        'Detects negative cycles simply by checking if D[i][i] < 0.',
      ],
      limitations: [
        'O(V³) time complexity is too slow for graphs with thousands of vertices.',
        'Requires O(V²) memory even if the graph is sparse.',
      ],
      shortRecap:
        'Floyd-Warshall tests every vertex k as a midpoint between all pairs (i, j). It runs in O(V³) time and produces an all-pairs shortest path matrix.',
    },
  },
  {
    id: 'prim',
    name: "Prim's Algorithm",
    shortName: 'Prim',
    category: 'Minimum Spanning Tree',
    requiresStartNode: true,
    oneSentenceSummary:
      'Grows a Minimum Spanning Tree from a starting vertex by always adding the cheapest edge connecting to an unvisited node.',
    whatItIs:
      "Prim's algorithm constructs a Minimum Spanning Tree (MST) for a connected, weighted undirected graph by expanding a single growing tree one vertex at a time.",
    whatProblemItSolves:
      'Connects all vertices together with the minimum possible total edge weight and zero cycles.',
    howItWorks: [
      'Start with any single vertex in the MST set.',
      'Identify all candidate edges crossing between visited MST vertices and unvisited vertices.',
      'Select the candidate edge with the smallest weight and add its unvisited endpoint to the MST.',
      'Repeat until all reachable vertices are included in the tree.',
    ],
    realLifeExample:
      'Laying fiber-optic cable to connect all university campus buildings using the least total length of cable.',
    timeComplexity: 'O((V + E) log V)',
    spaceComplexity: 'O(V)',
    compare: {
      approach: 'Greedy vertex-growing MST expansion from a start node',
      dataStructure: 'Priority Queue (Min-Heap) + Visited Set',
      timeComplexity: 'O((V + E) log V)',
      spaceComplexity: 'O(V)',
      mainPurpose: 'Minimum Spanning Tree (best on dense graphs)',
      advantages: 'Maintains a single connected tree at every step; faster than Kruskal on dense graphs.',
      limitations: 'Only applies to undirected graphs; requires connected graph to span all vertices.',
      suitableUseCases: 'Campus/power grid wiring, water pipe networks, dense communication mesh design.',
    },
    lesson: {
      topicHeading: "Lesson 6: Prim's Minimum Spanning Tree Algorithm",
      whatIsIt:
        "Prim's algorithm builds a Minimum Spanning Tree (MST)—a subset of edges that connects every vertex in an undirected graph with no cycles and the smallest possible total weight—by growing one tree outward from a chosen start node.",
      whyUseIt:
        'When designing infrastructure like electrical grids or LAN networks, you want every node connected while minimizing total material cost. Prim grows that cheapest backbone step by step.',
      howDoesItWork: [
        'Choose a start node and mark it as part of the MST.',
        'Look at all edges connecting an MST node to a non-MST node (candidate edges).',
        'Pick the candidate edge with the minimum weight.',
        'Add that edge and its new vertex to the MST. Ignore edges whose both ends are already in the MST.',
      ],
      stepByStepExample: {
        intro: 'Starting Prim at node A on our sample network:',
        steps: [
          'Start MST = {A}. Candidate edges: A-D(2), A-B(4). Pick A-D(2).',
          'MST = {A, D}. Candidate edges: D-B(1), A-B(4), D-E(7). Pick cheapest D-B(1).',
          'MST = {A, D, B}. Candidate edges: B-C(5), B-E(6), D-E(7). Pick B-C(5).',
          'MST = {A, D, B, C}. Candidate edges: C-F(2), C-E(3), B-E(6). Pick C-F(2), then C-E(3).',
          'All 6 vertices connected! Total MST weight = 2 + 1 + 5 + 2 + 3 = 13.',
        ],
        diagramType: 'prim',
      },
      pseudocode: `Prim(Graph, start):
  MST_nodes = {start}, MST_edges = []

  while |MST_nodes| < |V|:
    find minimum weight edge (u, v) where u in MST_nodes and v not in MST_nodes
    if no such edge exists: break
    add v to MST_nodes
    add (u, v) to MST_edges`,
      timeComplexityDetail:
        'O((V + E) log V) with a binary heap priority queue, or O(V²) with an adjacency matrix.',
      spaceComplexityDetail:
        'O(V) — Tracks visited MST nodes, minimum cut edges, and parent links.',
      advantages: [
        'Always keeps one connected tree component during execution.',
        'Performs very well on dense graphs with many edges.',
      ],
      limitations: [
        'Requires undirected weighted graphs.',
        'Needs a separate pass per component if the graph is disconnected.',
      ],
      shortRecap:
        "Prim's algorithm grows an MST from one vertex by repeatedly picking the lightest edge across the cut between visited and unvisited vertices.",
    },
  },
  {
    id: 'kruskal',
    name: "Kruskal's Algorithm",
    shortName: 'Kruskal',
    category: 'Minimum Spanning Tree',
    requiresStartNode: false,
    oneSentenceSummary:
      'Builds a Minimum Spanning Tree by sorting all edges by weight and adding non-cycling edges with Union-Find.',
    whatItIs:
      "Kruskal's algorithm constructs a Minimum Spanning Tree by globally sorting edges from lightest to heaviest and greedily merging disconnected components.",
    whatProblemItSolves:
      'Finds a Minimum Spanning Tree (or Minimum Spanning Forest if disconnected) while preventing cycles efficiently.',
    howItWorks: [
      'Sort all edges in ascending order of weight.',
      'Place each vertex in its own disjoint set using Union-Find.',
      'Inspect the next lightest edge (u, v).',
      'If u and v are in different sets, add the edge to the MST and union them; otherwise reject it because it creates a cycle.',
    ],
    realLifeExample:
      'Connecting regional towns with highways by paving the cheapest roads first without creating redundant loops.',
    timeComplexity: 'O(E log E)',
    spaceComplexity: 'O(V + E)',
    compare: {
      approach: 'Global edge-sorting MST construction with cycle avoidance',
      dataStructure: 'Sorted Edge List + Union-Find (Disjoint Set)',
      timeComplexity: 'O(E log E)',
      spaceComplexity: 'O(V + E)',
      mainPurpose: 'Minimum Spanning Tree / Forest (best on sparse graphs)',
      advantages: 'Works naturally on disconnected graphs (produces a forest); very fast on sparse graphs.',
      limitations: 'Must sort all edges upfront; only applies to undirected graphs.',
      suitableUseCases: 'Sparse network design, clustering algorithms (single-linkage), maze generation.',
    },
    lesson: {
      topicHeading: "Lesson 7: Kruskal's Minimum Spanning Tree Algorithm",
      whatIsIt:
        "Kruskal's algorithm finds a Minimum Spanning Tree by focusing on edges rather than starting at a specific vertex. It sorts every edge by weight and picks the cheapest ones that do not form a cycle.",
      whyUseIt:
        'Sorting edges globally and checking cycles with Union-Find makes Kruskal effortless to understand and especially fast on sparse graphs where E is close to V.',
      howDoesItWork: [
        'Sort all edges from smallest weight to largest weight.',
        'Initialize Union-Find so each vertex starts in its own separate group.',
        'Take each edge (u, v) in sorted order.',
        'If Find(u) ≠ Find(v), accept the edge into the MST and Union(u, v). If Find(u) == Find(v), reject it to avoid a cycle.',
      ],
      stepByStepExample: {
        intro: 'Sorting edges on our 6-node sample graph:',
        steps: [
          'Sorted edges start with: B-D(1), A-D(2), C-F(2), C-E(3), A-B(4), E-F(4), B-C(5)...',
          'Pick B-D(1): different sets -> Select. Pick A-D(2): different sets -> Select. Pick C-F(2): Select. Pick C-E(3): Select.',
          'Check A-B(4): A and B are already connected via A-D-B -> Cycle detected! Reject.',
          'Check E-F(4): E and F already connected via E-C-F -> Cycle detected! Reject.',
          'Check B-C(5): merges {A,B,D} with {C,E,F} -> Select! 5 edges chosen, MST weight = 13.',
        ],
        diagramType: 'kruskal',
      },
      pseudocode: `Kruskal(Vertices, Edges):
  sort Edges in ascending order by weight
  initialize UnionFind with each vertex in its own set
  MST_edges = []

  for each edge (u, v, w) in sorted Edges:
    if Find(u) != Find(v):
      Union(u, v)
      add (u, v) to MST_edges`,
      timeComplexityDetail:
        'O(E log E) — Dominated by sorting the E edges; Union-Find operations take near-constant O(α(V)) amortized time.',
      spaceComplexityDetail:
        'O(V + E) — Stores the sorted edge list and Union-Find parent/rank arrays.',
      advantages: [
        'Simple greedy strategy that works cleanly even on disconnected graphs (forming a Minimum Spanning Forest).',
        'Ideal for sparse graphs where E << V².',
      ],
      limitations: [
        'Requires sorting all edges before building the tree.',
        'Only works on undirected graphs.',
      ],
      shortRecap:
        "Kruskal sorts all edges by weight and uses Union-Find to add the cheapest edges that don't form a cycle, running in O(E log E) time.",
    },
  },
];

export const ALGORITHM_MAP = Object.fromEntries(
  ALGORITHMS_DATA.map((a) => [a.id, a])
) as Record<AlgorithmDetail['id'], AlgorithmDetail>;
