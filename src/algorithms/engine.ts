import {
  AlgorithmExecutionResult,
  AlgorithmId,
  EdgeVisualState,
  GraphData,
  GraphEdge,
  NodeVisualState,
  VisualizerStep,
} from '../types/graph';

interface AdjEntry {
  to: string;
  weight: number;
  edgeId: string;
}

function buildAdjacency(
  graph: GraphData,
  forceUndirected = false
): Record<string, AdjEntry[]> {
  const adj: Record<string, AdjEntry[]> = {};
  const labelMap: Record<string, string> = {};
  for (const n of graph.nodes) {
    adj[n.id] = [];
    labelMap[n.id] = n.label;
  }

  for (const e of graph.edges) {
    if (adj[e.source]) {
      adj[e.source].push({ to: e.target, weight: e.weight, edgeId: e.id });
    }
    if ((!graph.directed || forceUndirected) && adj[e.target]) {
      adj[e.target].push({ to: e.source, weight: e.weight, edgeId: e.id });
    }
  }

  for (const id of Object.keys(adj)) {
    adj[id].sort((a, b) =>
      (labelMap[a.to] || a.to).localeCompare(labelMap[b.to] || b.to)
    );
  }
  return adj;
}

function createInitialNodeStates(
  graph: GraphData
): Record<string, NodeVisualState> {
  const map: Record<string, NodeVisualState> = {};
  for (const n of graph.nodes) {
    map[n.id] = 'unvisited';
  }
  return map;
}

function createInitialEdgeStates(
  graph: GraphData
): Record<string, EdgeVisualState> {
  const map: Record<string, EdgeVisualState> = {};
  for (const e of graph.edges) {
    map[e.id] = 'default';
  }
  return map;
}

function labelOf(graph: GraphData, id: string): string {
  return graph.nodes.find((n) => n.id === id)?.label ?? id;
}

function runBFS(graph: GraphData, startId: string): AlgorithmExecutionResult {
  const adj = buildAdjacency(graph);
  const steps: VisualizerStep[] = [];
  const nodeStates = createInitialNodeStates(graph);
  const edgeStates = createInitialEdgeStates(graph);

  const visited = new Set<string>([startId]);
  const queue: string[] = [startId];
  const traversalOrder: string[] = [];
  const levels: Record<string, number> = { [startId]: 0 };

  nodeStates[startId] = 'current';
  steps.push({
    stepNumber: 1,
    operation: 'Initialize Queue',
    whatIsHappening: `Placed starting node ${labelOf(graph, startId)} into the queue at Level 0.`,
    whyDoingIt: 'BFS explores nodes in order of their distance (in edges) from the start node.',
    nodeStates: { ...nodeStates },
    edgeStates: { ...edgeStates },
    data: {
      queue: queue.map((id) => labelOf(graph, id)),
      traversalOrder: [],
      levels: { [labelOf(graph, startId)]: 0 },
    },
  });

  while (queue.length > 0) {
    const u = queue.shift()!;
    for (const id of Object.keys(nodeStates)) {
      if (nodeStates[id] === 'current') nodeStates[id] = 'visited';
    }
    nodeStates[u] = 'current';
    traversalOrder.push(u);

    const labeledLevels: Record<string, number> = {};
    for (const [k, v] of Object.entries(levels)) {
      labeledLevels[labelOf(graph, k)] = v;
    }

    steps.push({
      stepNumber: steps.length + 1,
      operation: `Dequeue Node ${labelOf(graph, u)}`,
      whatIsHappening: `Removed ${labelOf(graph, u)} (Level ${levels[u]}) from the front of the queue to inspect its neighbors.`,
      whyDoingIt: 'FIFO order guarantees all nodes at Level ' + levels[u] + ' are processed before Level ' + (levels[u] + 1) + '.',
      nodeStates: { ...nodeStates },
      edgeStates: { ...edgeStates },
      data: {
        queue: queue.map((id) => labelOf(graph, id)),
        traversalOrder: traversalOrder.map((id) => labelOf(graph, id)),
        levels: labeledLevels,
      },
    });

    for (const { to: v, edgeId } of adj[u] || []) {
      if (edgeStates[edgeId] === 'selected') continue;

      edgeStates[edgeId] = 'candidate';

      const currentLevels: Record<string, number> = {};
      for (const [k, val] of Object.entries(levels)) {
        currentLevels[labelOf(graph, k)] = val;
      }

      if (!visited.has(v)) {
        visited.add(v);
        levels[v] = levels[u] + 1;
        queue.push(v);
        currentLevels[labelOf(graph, v)] = levels[v];

        steps.push({
          stepNumber: steps.length + 1,
          operation: `Discover ${labelOf(graph, v)} via ${labelOf(graph, u)}–${labelOf(graph, v)}`,
          whatIsHappening: `Neighbor ${labelOf(graph, v)} is unvisited. Marked it visited at Level ${levels[v]} and added it to the back of the queue.`,
          whyDoingIt: 'Marking nodes visited when discovered prevents adding the same node multiple times.',
          nodeStates: { ...nodeStates, [v]: 'visited' },
          edgeStates: { ...edgeStates },
          data: {
            queue: queue.map((id) => labelOf(graph, id)),
            traversalOrder: traversalOrder.map((id) => labelOf(graph, id)),
            levels: currentLevels,
          },
        });

        nodeStates[v] = 'visited';
        edgeStates[edgeId] = 'selected';
      } else {
        edgeStates[edgeId] = 'rejected';
        steps.push({
          stepNumber: steps.length + 1,
          operation: `Skip Visited Neighbor ${labelOf(graph, v)}`,
          whatIsHappening: `Checked edge ${labelOf(graph, u)}–${labelOf(graph, v)}, but ${labelOf(graph, v)} has already been visited.`,
          whyDoingIt: 'Skipping already-visited nodes avoids cycles and redundant work.',
          nodeStates: { ...nodeStates },
          edgeStates: { ...edgeStates },
          data: {
            queue: queue.map((id) => labelOf(graph, id)),
            traversalOrder: traversalOrder.map((id) => labelOf(graph, id)),
            levels: currentLevels,
          },
        });
      }
    }

    nodeStates[u] = 'visited';
  }

  const finalLevels: Record<string, number> = {};
  for (const [k, val] of Object.entries(levels)) {
    finalLevels[labelOf(graph, k)] = val;
  }

  steps.push({
    stepNumber: steps.length + 1,
    operation: 'BFS Complete',
    whatIsHappening: `Queue is empty. Visited ${traversalOrder.length} of ${graph.nodes.length} nodes in order: ${traversalOrder.map((id) => labelOf(graph, id)).join(' → ')}.`,
    whyDoingIt: 'All reachable vertices from the start node have been explored level by level.',
    nodeStates: { ...nodeStates },
    edgeStates: { ...edgeStates },
    data: {
      queue: [],
      traversalOrder: traversalOrder.map((id) => labelOf(graph, id)),
      levels: finalLevels,
    },
  });

  return { steps };
}

function runDFS(graph: GraphData, startId: string): AlgorithmExecutionResult {
  const adj = buildAdjacency(graph);
  const steps: VisualizerStep[] = [];
  const nodeStates = createInitialNodeStates(graph);
  const edgeStates = createInitialEdgeStates(graph);

  const visited = new Set<string>();
  const stack: { node: string; viaEdge?: string }[] = [{ node: startId }];
  const traversalOrder: string[] = [];

  steps.push({
    stepNumber: 1,
    operation: `Push Start Node ${labelOf(graph, startId)}`,
    whatIsHappening: `Pushed ${labelOf(graph, startId)} onto the top of the stack.`,
    whyDoingIt: 'DFS uses a Last-In, First-Out (LIFO) stack to dive deeply down one branch before backtracking.',
    nodeStates: { ...nodeStates },
    edgeStates: { ...edgeStates },
    data: {
      stack: [labelOf(graph, startId)],
      traversalOrder: [],
    },
  });

  while (stack.length > 0) {
    const popped = stack.pop()!;
    const u = popped.node;

    if (visited.has(u)) {
      if (popped.viaEdge && edgeStates[popped.viaEdge] !== 'selected') {
        edgeStates[popped.viaEdge] = 'rejected';
      }
      steps.push({
        stepNumber: steps.length + 1,
        operation: `Pop & Skip ${labelOf(graph, u)}`,
        whatIsHappening: `Popped ${labelOf(graph, u)} from the stack, but it was already visited via another path.`,
        whyDoingIt: 'A node can be pushed onto the stack from multiple neighbors; ignoring repeats prevents loops.',
        nodeStates: { ...nodeStates },
        edgeStates: { ...edgeStates },
        data: {
          stack: stack.map((s) => labelOf(graph, s.node)),
          traversalOrder: traversalOrder.map((id) => labelOf(graph, id)),
        },
      });
      continue;
    }

    for (const id of Object.keys(nodeStates)) {
      if (nodeStates[id] === 'current') nodeStates[id] = 'visited';
    }

    visited.add(u);
    nodeStates[u] = 'current';
    traversalOrder.push(u);
    if (popped.viaEdge) {
      edgeStates[popped.viaEdge] = 'selected';
    }

    steps.push({
      stepNumber: steps.length + 1,
      operation: `Pop & Visit ${labelOf(graph, u)}`,
      whatIsHappening: `Popped ${labelOf(graph, u)} from the stack and marked it visited.`,
      whyDoingIt: 'Visiting the top item immediately lets DFS follow the newest discovered branch first.',
      nodeStates: { ...nodeStates },
      edgeStates: { ...edgeStates },
      data: {
        stack: stack.map((s) => labelOf(graph, s.node)),
        traversalOrder: traversalOrder.map((id) => labelOf(graph, id)),
      },
    });

    const neighbors = adj[u] || [];
    const unvisitedNeighbors = neighbors.filter((n) => !visited.has(n.to));

    // Mark edges to already-visited nodes (excluding tree edge) as rejected if still default
    for (const n of neighbors) {
      if (visited.has(n.to) && edgeStates[n.edgeId] === 'default') {
        edgeStates[n.edgeId] = 'rejected';
      }
    }

    if (unvisitedNeighbors.length > 0) {
      // Push in reverse order so alphabetically first neighbor sits on top of the stack
      for (let i = unvisitedNeighbors.length - 1; i >= 0; i--) {
        const n = unvisitedNeighbors[i];
        stack.push({ node: n.to, viaEdge: n.edgeId });
        if (edgeStates[n.edgeId] === 'default') {
          edgeStates[n.edgeId] = 'candidate';
        }
      }

      steps.push({
        stepNumber: steps.length + 1,
        operation: `Push Neighbors of ${labelOf(graph, u)}`,
        whatIsHappening: `Pushed unvisited neighbor(s) [${unvisitedNeighbors.map((n) => labelOf(graph, n.to)).join(', ')}] onto the stack.`,
        whyDoingIt: 'The top of the stack will be popped next, continuing deep exploration.',
        nodeStates: { ...nodeStates },
        edgeStates: { ...edgeStates },
        data: {
          stack: stack.map((s) => labelOf(graph, s.node)),
          traversalOrder: traversalOrder.map((id) => labelOf(graph, id)),
        },
      });
    }
  }

  for (const id of Object.keys(nodeStates)) {
    if (nodeStates[id] === 'current') nodeStates[id] = 'visited';
  }

  steps.push({
    stepNumber: steps.length + 1,
    operation: 'DFS Complete',
    whatIsHappening: `Stack is empty. Visited ${traversalOrder.length} of ${graph.nodes.length} nodes: ${traversalOrder.map((id) => labelOf(graph, id)).join(' → ')}.`,
    whyDoingIt: 'Every branch reachable from the starting vertex has been fully explored and backtracked.',
    nodeStates: { ...nodeStates },
    edgeStates: { ...edgeStates },
    data: {
      stack: [],
      traversalOrder: traversalOrder.map((id) => labelOf(graph, id)),
    },
  });

  return { steps };
}

function runDijkstra(graph: GraphData, startId: string): AlgorithmExecutionResult {
  const negativeEdge = graph.edges.find((e) => e.weight < 0);
  if (negativeEdge) {
    return {
      steps: [],
      error: `Dijkstra's algorithm requires non-negative edge weights. Edge ${labelOf(graph, negativeEdge.source)}–${labelOf(graph, negativeEdge.target)} has weight ${negativeEdge.weight}. Please use Bellman-Ford or remove negative weights in Graph Builder.`,
    };
  }

  const adj = buildAdjacency(graph);
  const steps: VisualizerStep[] = [];
  const nodeStates = createInitialNodeStates(graph);
  const edgeStates = createInitialEdgeStates(graph);

  const dist: Record<string, number | null> = {};
  const prev: Record<string, string | null> = {};
  const bestEdgeTo: Record<string, string> = {};
  const settled = new Set<string>();

  for (const n of graph.nodes) {
    dist[n.id] = n.id === startId ? 0 : null;
    prev[n.id] = null;
  }

  const formatDist = () => {
    const d: Record<string, number | null> = {};
    const p: Record<string, string | null> = {};
    for (const n of graph.nodes) {
      d[n.label] = dist[n.id];
      p[n.label] = prev[n.id] ? labelOf(graph, prev[n.id]!) : null;
    }
    return { distances: d, previous: p };
  };

  steps.push({
    stepNumber: 1,
    operation: 'Initialize Distances',
    whatIsHappening: `Set distance to ${labelOf(graph, startId)} = 0 and all other nodes to ∞.`,
    whyDoingIt: 'Before exploring edges, only the starting node has a known zero-cost path.',
    nodeStates: { ...nodeStates },
    edgeStates: { ...edgeStates },
    data: formatDist(),
  });

  while (settled.size < graph.nodes.length) {
    let u: string | null = null;
    let bestVal = Infinity;
    for (const n of graph.nodes) {
      if (!settled.has(n.id) && dist[n.id] !== null && dist[n.id]! < bestVal) {
        bestVal = dist[n.id]!;
        u = n.id;
      }
    }

    if (u === null) break;

    for (const id of Object.keys(nodeStates)) {
      if (nodeStates[id] === 'current') nodeStates[id] = 'visited';
    }
    nodeStates[u] = 'current';
    settled.add(u);

    steps.push({
      stepNumber: steps.length + 1,
      operation: `Select Minimum Node ${labelOf(graph, u)}`,
      whatIsHappening: `Picked unvisited node ${labelOf(graph, u)} with smallest distance ${dist[u]} and locked it in.`,
      whyDoingIt: 'With non-negative weights, no future detour can reach ' + labelOf(graph, u) + ' for less than ' + dist[u] + '.',
      nodeStates: { ...nodeStates },
      edgeStates: { ...edgeStates },
      data: formatDist(),
    });

    for (const { to: v, weight, edgeId } of adj[u] || []) {
      if (settled.has(v)) continue;

      const oldEdgeState = edgeStates[edgeId];
      edgeStates[edgeId] = 'candidate';

      const newCost = dist[u]! + weight;
      const currentV = dist[v];
      const improves = currentV === null || newCost < currentV;

      steps.push({
        stepNumber: steps.length + 1,
        operation: `Check Edge ${labelOf(graph, u)}–${labelOf(graph, v)} (w=${weight})`,
        whatIsHappening: `Testing path to ${labelOf(graph, v)} via ${labelOf(graph, u)}: ${dist[u]} + ${weight} = ${newCost} vs current ${currentV === null ? '∞' : currentV}.`,
        whyDoingIt: 'Edge relaxation checks whether routing through ' + labelOf(graph, u) + ' improves the best known cost to ' + labelOf(graph, v) + '.',
        nodeStates: { ...nodeStates },
        edgeStates: { ...edgeStates },
        data: formatDist(),
      });

      if (improves) {
        if (bestEdgeTo[v] && bestEdgeTo[v] !== edgeId) {
          edgeStates[bestEdgeTo[v]] = 'rejected';
        }
        dist[v] = newCost;
        prev[v] = u;
        bestEdgeTo[v] = edgeId;
        edgeStates[edgeId] = 'selected';

        steps.push({
          stepNumber: steps.length + 1,
          operation: `Relax ${labelOf(graph, v)} → ${newCost}`,
          whatIsHappening: `Updated dist[${labelOf(graph, v)}] = ${newCost} with predecessor ${labelOf(graph, u)}.`,
          whyDoingIt: `Found a shorter route to ${labelOf(graph, v)}, so we record the better distance and edge.`,
          nodeStates: { ...nodeStates },
          edgeStates: { ...edgeStates },
          data: formatDist(),
        });
      } else {
        edgeStates[edgeId] = oldEdgeState === 'selected' ? 'selected' : 'rejected';
        steps.push({
          stepNumber: steps.length + 1,
          operation: `Keep Existing Path to ${labelOf(graph, v)}`,
          whatIsHappening: `Path via ${labelOf(graph, u)} (${newCost}) is not shorter than ${currentV}. No update needed.`,
          whyDoingIt: 'Dijkstra only updates distances when a strictly shorter path is discovered.',
          nodeStates: { ...nodeStates },
          edgeStates: { ...edgeStates },
          data: formatDist(),
        });
      }
    }

    nodeStates[u] = 'visited';
  }

  steps.push({
    stepNumber: steps.length + 1,
    operation: "Dijkstra's Algorithm Complete",
    whatIsHappening: `All reachable shortest paths from ${labelOf(graph, startId)} are finalized.`,
    whyDoingIt: 'Every reachable vertex has been settled with its minimum total path weight.',
    nodeStates: { ...nodeStates },
    edgeStates: { ...edgeStates },
    data: formatDist(),
  });

  return { steps };
}

function runBellmanFord(graph: GraphData, startId: string): AlgorithmExecutionResult {
  const steps: VisualizerStep[] = [];
  const nodeStates = createInitialNodeStates(graph);
  const edgeStates = createInitialEdgeStates(graph);

  const dist: Record<string, number | null> = {};
  const prev: Record<string, string | null> = {};
  const bestEdgeTo: Record<string, string> = {};

  for (const n of graph.nodes) {
    dist[n.id] = n.id === startId ? 0 : null;
    prev[n.id] = null;
  }

  interface DirectedArc {
    u: string;
    v: string;
    weight: number;
    edgeId: string;
  }

  const arcs: DirectedArc[] = [];
  for (const e of graph.edges) {
    arcs.push({ u: e.source, v: e.target, weight: e.weight, edgeId: e.id });
    if (!graph.directed) {
      arcs.push({ u: e.target, v: e.source, weight: e.weight, edgeId: e.id });
    }
  }

  const formatDist = (passInfo: string, negativeCycleDetected = false) => {
    const d: Record<string, number | null> = {};
    const p: Record<string, string | null> = {};
    for (const n of graph.nodes) {
      d[n.label] = dist[n.id];
      p[n.label] = prev[n.id] ? labelOf(graph, prev[n.id]!) : null;
    }
    return {
      distances: d,
      previous: p,
      passInfo,
      negativeCycleDetected,
    };
  };

  const V = graph.nodes.length;
  nodeStates[startId] = 'current';
  steps.push({
    stepNumber: 1,
    operation: 'Initialize Distances',
    whatIsHappening: `Set dist[${labelOf(graph, startId)}] = 0 and all other distances to ∞. Ready to run up to V - 1 = ${Math.max(V - 1, 0)} relaxation passes.`,
    whyDoingIt: 'A simple path has at most V - 1 edges, so relaxing all edges V - 1 times finds all shortest paths.',
    nodeStates: { ...nodeStates },
    edgeStates: { ...edgeStates },
    data: formatDist(`Initialization (0 / ${Math.max(V - 1, 0)} passes)`),
  });

  for (let pass = 1; pass <= Math.max(V - 1, 0); pass++) {
    let updatedInPass = false;

    for (const arc of arcs) {
      if (dist[arc.u] === null) continue;

      for (const id of Object.keys(nodeStates)) {
        nodeStates[id] = dist[id] !== null ? 'visited' : 'unvisited';
      }
      nodeStates[arc.u] = 'current';

      const prevEdgeState = edgeStates[arc.edgeId];
      edgeStates[arc.edgeId] = 'candidate';

      const newDist = dist[arc.u]! + arc.weight;
      const curDist = dist[arc.v];

      if (curDist === null || newDist < curDist) {
        if (bestEdgeTo[arc.v] && bestEdgeTo[arc.v] !== arc.edgeId) {
          edgeStates[bestEdgeTo[arc.v]] = 'default';
        }
        dist[arc.v] = newDist;
        prev[arc.v] = arc.u;
        bestEdgeTo[arc.v] = arc.edgeId;
        edgeStates[arc.edgeId] = 'selected';
        nodeStates[arc.v] = 'visited';
        updatedInPass = true;

        steps.push({
          stepNumber: steps.length + 1,
          operation: `Pass ${pass}: Relax ${labelOf(graph, arc.u)} → ${labelOf(graph, arc.v)}`,
          whatIsHappening: `Updated dist[${labelOf(graph, arc.v)}] from ${curDist === null ? '∞' : curDist} to ${newDist} (${dist[arc.u]} + ${arc.weight}).`,
          whyDoingIt: `Pass ${pass} propagates shorter paths up to ${pass} edge(s) long, even with negative weights.`,
          nodeStates: { ...nodeStates },
          edgeStates: { ...edgeStates },
          data: formatDist(`Pass ${pass} of ${V - 1}`),
        });
      } else {
        edgeStates[arc.edgeId] = prevEdgeState === 'selected' ? 'selected' : 'rejected';
        steps.push({
          stepNumber: steps.length + 1,
          operation: `Pass ${pass}: Check ${labelOf(graph, arc.u)} → ${labelOf(graph, arc.v)}`,
          whatIsHappening: `Candidate ${dist[arc.u]} + ${arc.weight} = ${newDist} is not less than ${curDist}. Kept existing distance.`,
          whyDoingIt: 'No relaxation occurs unless the candidate distance is strictly smaller.',
          nodeStates: { ...nodeStates },
          edgeStates: { ...edgeStates },
          data: formatDist(`Pass ${pass} of ${V - 1}`),
        });
        if (prevEdgeState === 'selected') {
          edgeStates[arc.edgeId] = 'selected';
        }
      }
    }

    if (!updatedInPass) {
      for (const id of Object.keys(nodeStates)) {
        nodeStates[id] = dist[id] !== null ? 'visited' : 'unvisited';
      }
      steps.push({
        stepNumber: steps.length + 1,
        operation: `Pass ${pass}: No Changes (Converged)`,
        whatIsHappening: `No distances improved during Pass ${pass}. Stopping early before the negative cycle check.`,
        whyDoingIt: 'If an entire pass produces zero updates, further passes cannot change distances unless a negative cycle exists.',
        nodeStates: { ...nodeStates },
        edgeStates: { ...edgeStates },
        data: formatDist(`Converged at Pass ${pass}`),
      });
      break;
    }
  }

  // Pass V: Check for negative-weight cycles
  let negArc: DirectedArc | null = null;
  for (const arc of arcs) {
    if (dist[arc.u] !== null && (dist[arc.v] === null || dist[arc.u]! + arc.weight < dist[arc.v]!)) {
      negArc = arc;
      break;
    }
  }

  if (negArc) {
    edgeStates[negArc.edgeId] = 'rejected';
    nodeStates[negArc.u] = 'current';
    nodeStates[negArc.v] = 'current';
    steps.push({
      stepNumber: steps.length + 1,
      operation: 'Negative Cycle Detected!',
      whatIsHappening: `On the final verification pass, edge ${labelOf(graph, negArc.u)} → ${labelOf(graph, negArc.v)} (w=${negArc.weight}) still lowered distance!`,
      whyDoingIt: 'If a distance decreases after V - 1 passes, a reachable negative-weight cycle exists and shortest paths are undefined.',
      nodeStates: { ...nodeStates },
      edgeStates: { ...edgeStates },
      data: formatDist('Negative Cycle Check (Failed)', true),
    });
  } else {
    for (const id of Object.keys(nodeStates)) {
      nodeStates[id] = dist[id] !== null ? 'visited' : 'unvisited';
    }
    steps.push({
      stepNumber: steps.length + 1,
      operation: 'Bellman-Ford Complete',
      whatIsHappening: 'Negative cycle check passed: no edge can be relaxed further. Shortest paths are finalized.',
      whyDoingIt: 'Confirming stability in the V-th pass proves no reachable negative-weight cycles exist.',
      nodeStates: { ...nodeStates },
      edgeStates: { ...edgeStates },
      data: formatDist('Complete · No negative cycles', false),
    });
  }

  return { steps };
}

function runFloydWarshall(graph: GraphData): AlgorithmExecutionResult {
  const steps: VisualizerStep[] = [];
  const nodes = graph.nodes;
  const V = nodes.length;
  const labels = nodes.map((n) => n.label);
  const idxMap: Record<string, number> = {};
  nodes.forEach((n, i) => {
    idxMap[n.id] = i;
  });

  const D: (number | null)[][] = Array.from({ length: V }, (_, i) =>
    Array.from({ length: V }, (_, j) => (i === j ? 0 : null))
  );

  for (const e of graph.edges) {
    const u = idxMap[e.source];
    const v = idxMap[e.target];
    if (u === undefined || v === undefined) continue;
    if (D[u][v] === null || e.weight < D[u][v]!) {
      D[u][v] = e.weight;
    }
    if (!graph.directed && (D[v][u] === null || e.weight < D[v][u]!)) {
      D[v][u] = e.weight;
    }
  }

  const cloneMatrix = (mat: (number | null)[][] = D) => mat.map((row) => [...row]);
  const nodeStates = createInitialNodeStates(graph);
  const edgeStates = createInitialEdgeStates(graph);

  // Stage 0: D0 Initial Distance Matrix
  steps.push({
    stepNumber: 1,
    operation: 'Matrix D0 (Initial Direct Distances)',
    whatIsHappening: `Created the initial ${V}×${V} matrix D0 using direct edge weights. Distance from any node to itself is 0, and pairs with no direct edge start at ∞.`,
    whyDoingIt: 'D0 represents paths with 0 intermediate vertices. Each next stage D1..D' + V + ' allows one more intermediate vertex.',
    nodeStates: { ...nodeStates },
    edgeStates: { ...edgeStates },
    data: {
      matrix: {
        matrixName: 'D0',
        stage: 0,
        totalStages: V,
        intermediateVertex: null,
        labels,
        values: cloneMatrix(),
      },
    },
  });

  let negativeCycle = false;

  for (let k = 0; k < V; k++) {
    const stage = k + 1;
    const matrixName = `D${stage}`;
    const kNode = nodes[k];
    const prevD = cloneMatrix(D);

    for (const n of nodes) {
      nodeStates[n.id] = idxMap[n.id] < k ? 'visited' : 'unvisited';
    }
    nodeStates[kNode.id] = 'current';
    for (const e of graph.edges) {
      edgeStates[e.id] =
        e.source === kNode.id || e.target === kNode.id ? 'candidate' : 'default';
    }

    const stageUpdatedCells: string[] = [];

    for (let i = 0; i < V; i++) {
      for (let j = 0; j < V; j++) {
        const dik = prevD[i][k];
        const dkj = prevD[k][j];
        if (dik === null || dkj === null) continue;

        const viaK = dik + dkj;
        const oldVal = D[i][j];

        if (oldVal === null || viaK < oldVal) {
          D[i][j] = viaK;
          const cellKey = `${i}-${j}`;
          stageUpdatedCells.push(cellKey);

          const stepEdges = { ...edgeStates };
          for (const e of graph.edges) {
            const connectsIK =
              (e.source === nodes[i].id && e.target === kNode.id) ||
              (!graph.directed && e.target === nodes[i].id && e.source === kNode.id);
            const connectsKJ =
              (e.source === kNode.id && e.target === nodes[j].id) ||
              (!graph.directed && e.target === kNode.id && e.source === nodes[j].id);
            if (connectsIK || connectsKJ) {
              stepEdges[e.id] = 'selected';
            }
          }

          const oldStr = oldVal === null ? '∞' : String(oldVal);
          const formula = `D[${nodes[i].label}][${nodes[j].label}] = min(${oldStr}, ${dik} + ${dkj}) = ${viaK}`;

          if (i === j && viaK < 0) {
            negativeCycle = true;
            steps.push({
              stepNumber: steps.length + 1,
              operation: `${matrixName}: Negative Cycle Detected at ${nodes[i].label}`,
              whatIsHappening: `Routing ${nodes[i].label} → ${kNode.label} → ${nodes[i].label} gives diagonal distance ${viaK} (< 0).`,
              whyDoingIt: 'A negative distance from a vertex back to itself proves a negative-weight cycle exists, so shortest paths can decrease endlessly.',
              nodeStates: { ...nodeStates, [nodes[i].id]: 'current' },
              edgeStates: stepEdges,
              data: {
                negativeCycleDetected: true,
                matrix: {
                  matrixName,
                  stage,
                  totalStages: V,
                  intermediateVertex: kNode.label,
                  labels,
                  values: cloneMatrix(),
                  activeCell: { i, j, k },
                  helperCells: [`${i}-${k}`, `${k}-${j}`],
                  updatedCells: [cellKey],
                  negativeCell: cellKey,
                  formula,
                },
              },
            });
            break;
          }

          steps.push({
            stepNumber: steps.length + 1,
            operation: `${matrixName}: Improve (${nodes[i].label}, ${nodes[j].label}) via ${kNode.label}`,
            whatIsHappening: `Going ${nodes[i].label} → ${kNode.label} → ${nodes[j].label} costs ${dik} + ${dkj} = ${viaK}, which beats the previous distance ${oldStr}.`,
            whyDoingIt: `Using ${kNode.label} as an intermediate vertex creates a shorter path between ${nodes[i].label} and ${nodes[j].label}.`,
            nodeStates: { ...nodeStates },
            edgeStates: stepEdges,
            data: {
              matrix: {
                matrixName,
                stage,
                totalStages: V,
                intermediateVertex: kNode.label,
                labels,
                values: cloneMatrix(),
                activeCell: { i, j, k },
                helperCells: [`${i}-${k}`, `${k}-${j}`],
                updatedCells: [cellKey],
                formula,
              },
            },
          });
        }
      }
      if (negativeCycle) break;
    }

    if (negativeCycle) break;

    steps.push({
      stepNumber: steps.length + 1,
      operation:
        stageUpdatedCells.length > 0
          ? `Matrix ${matrixName} Complete (via ${kNode.label})`
          : `Matrix ${matrixName} (via ${kNode.label}) — No Changes`,
      whatIsHappening:
        stageUpdatedCells.length > 0
          ? `Finished Stage ${stage} using intermediate vertex ${kNode.label}. Updated ${stageUpdatedCells.length} distance cell(s) in ${matrixName}.`
          : `Tested every pair (i, j) through ${kNode.label}, and no existing distance improved, so ${matrixName} matches D${stage - 1}.`,
      whyDoingIt: `${matrixName} now stores the shortest paths allowed to use intermediate vertices {${labels.slice(0, stage).join(', ')}}.`,
      nodeStates: { ...nodeStates },
      edgeStates: { ...edgeStates },
      data: {
        matrix: {
          matrixName,
          stage,
          totalStages: V,
          intermediateVertex: kNode.label,
          labels,
          values: cloneMatrix(),
          activeCell: { i: -1, j: -1, k },
          updatedCells: [...stageUpdatedCells],
        },
      },
    });
  }

  if (!negativeCycle) {
    for (const n of nodes) nodeStates[n.id] = 'visited';
    for (const e of graph.edges) edgeStates[e.id] = 'default';

    steps.push({
      stepNumber: steps.length + 1,
      operation: `Final Matrix D${V} (All-Pairs Shortest Paths)`,
      whatIsHappening: `Completed all ${V} stages (D0 through D${V}). Matrix D${V} gives the shortest path between every pair of vertices (∞ means unreachable).`,
      whyDoingIt: 'Every vertex has been evaluated as an intermediate stopover and no negative cycles were found.',
      nodeStates: { ...nodeStates },
      edgeStates: { ...edgeStates },
      data: {
        negativeCycleDetected: false,
        matrix: {
          matrixName: `D${V}`,
          stage: V,
          totalStages: V,
          intermediateVertex: null,
          labels,
          values: cloneMatrix(),
        },
      },
    });
  }

  return { steps };
}

function runPrim(graph: GraphData, startId: string): AlgorithmExecutionResult {
  const warning = graph.directed
    ? "Prim's algorithm finds a Minimum Spanning Tree on undirected graphs. Existing edges are treated as undirected for this run."
    : undefined;

  const steps: VisualizerStep[] = [];
  const nodeStates = createInitialNodeStates(graph);
  const edgeStates = createInitialEdgeStates(graph);
  const inMst = new Set<string>([startId]);
  let mstWeight = 0;

  nodeStates[startId] = 'current';
  steps.push({
    stepNumber: 1,
    operation: `Start MST at ${labelOf(graph, startId)}`,
    whatIsHappening: `Added starting vertex ${labelOf(graph, startId)} to the Minimum Spanning Tree.`,
    whyDoingIt: "Prim's algorithm grows one connected tree outward from a chosen root vertex.",
    nodeStates: { ...nodeStates },
    edgeStates: { ...edgeStates },
    data: {
      mstWeight: 0,
      traversalOrder: [labelOf(graph, startId)],
    },
  });

  const mstOrder = [startId];

  while (inMst.size < graph.nodes.length) {
    const cutEdges: { edge: GraphEdge; nextNode: string }[] = [];

    for (const e of graph.edges) {
      const sIn = inMst.has(e.source);
      const tIn = inMst.has(e.target);

      if (sIn && tIn) {
        if (edgeStates[e.id] !== 'selected') {
          edgeStates[e.id] = 'rejected';
        }
      } else if (sIn && !tIn) {
        cutEdges.push({ edge: e, nextNode: e.target });
        edgeStates[e.id] = 'candidate';
      } else if (!sIn && tIn) {
        cutEdges.push({ edge: e, nextNode: e.source });
        edgeStates[e.id] = 'candidate';
      }
    }

    if (cutEdges.length === 0) {
      steps.push({
        stepNumber: steps.length + 1,
        operation: 'No More Cut Edges',
        whatIsHappening: `Graph is disconnected: ${graph.nodes.length - inMst.size} node(s) cannot be reached from ${labelOf(graph, startId)}.`,
        whyDoingIt: 'A spanning tree can only cover the connected component containing the starting vertex.',
        nodeStates: { ...nodeStates },
        edgeStates: { ...edgeStates },
        data: {
          mstWeight,
          traversalOrder: mstOrder.map((id) => labelOf(graph, id)),
        },
      });
      break;
    }

    cutEdges.sort((a, b) => a.edge.weight - b.edge.weight);
    const chosen = cutEdges[0];

    steps.push({
      stepNumber: steps.length + 1,
      operation: 'Inspect Candidate Cut Edges',
      whatIsHappening: `Found ${cutEdges.length} candidate edge(s) crossing from the MST to unvisited nodes. Lightest is ${labelOf(graph, chosen.edge.source)}–${labelOf(graph, chosen.edge.target)} (weight ${chosen.edge.weight}).`,
      whyDoingIt: 'By the Cut Property, the minimum-weight edge crossing the cut is always safe to add to an MST.',
      nodeStates: { ...nodeStates },
      edgeStates: { ...edgeStates },
      data: {
        mstWeight,
        traversalOrder: mstOrder.map((id) => labelOf(graph, id)),
      },
    });

    for (const id of Object.keys(nodeStates)) {
      if (nodeStates[id] === 'current') nodeStates[id] = 'visited';
    }
    inMst.add(chosen.nextNode);
    mstOrder.push(chosen.nextNode);
    mstWeight += chosen.edge.weight;
    nodeStates[chosen.nextNode] = 'current';
    edgeStates[chosen.edge.id] = 'selected';

    // Reset other candidate edges back to default before next cut evaluation
    for (const c of cutEdges.slice(1)) {
      if (edgeStates[c.edge.id] === 'candidate') {
        edgeStates[c.edge.id] = 'default';
      }
    }

    steps.push({
      stepNumber: steps.length + 1,
      operation: `Add Edge ${labelOf(graph, chosen.edge.source)}–${labelOf(graph, chosen.edge.target)} (w=${chosen.edge.weight})`,
      whatIsHappening: `Added ${labelOf(graph, chosen.nextNode)} to the MST. Total MST weight is now ${mstWeight}.`,
      whyDoingIt: 'Growing the MST with the lightest cut edge maintains minimum total cost without creating a cycle.',
      nodeStates: { ...nodeStates },
      edgeStates: { ...edgeStates },
      data: {
        mstWeight,
        traversalOrder: mstOrder.map((id) => labelOf(graph, id)),
      },
    });
  }

  for (const id of Object.keys(nodeStates)) {
    if (nodeStates[id] === 'current') nodeStates[id] = 'visited';
  }
  for (const e of graph.edges) {
    if (edgeStates[e.id] !== 'selected') {
      edgeStates[e.id] = inMst.has(e.source) && inMst.has(e.target) ? 'rejected' : 'default';
    }
  }

  steps.push({
    stepNumber: steps.length + 1,
    operation: "Prim's MST Complete",
    whatIsHappening: `Connected ${inMst.size} node(s) using ${mstOrder.length - 1} edge(s) with total MST weight ${mstWeight}.`,
    whyDoingIt: 'All reachable vertices are connected with minimum possible total edge weight.',
    nodeStates: { ...nodeStates },
    edgeStates: { ...edgeStates },
    data: {
      mstWeight,
      traversalOrder: mstOrder.map((id) => labelOf(graph, id)),
    },
  });

  return { steps, warning };
}

function runKruskal(graph: GraphData): AlgorithmExecutionResult {
  const warning = graph.directed
    ? "Kruskal's algorithm finds a Minimum Spanning Tree on undirected graphs. Existing edges are treated as undirected for this run."
    : undefined;

  const steps: VisualizerStep[] = [];
  const nodeStates = createInitialNodeStates(graph);
  const edgeStates = createInitialEdgeStates(graph);

  const sortedEdges = [...graph.edges].sort((a, b) => {
    if (a.weight !== b.weight) return a.weight - b.weight;
    return `${labelOf(graph, a.source)}-${labelOf(graph, a.target)}`.localeCompare(
      `${labelOf(graph, b.source)}-${labelOf(graph, b.target)}`
    );
  });

  const parent: Record<string, string> = {};
  const rank: Record<string, number> = {};
  for (const n of graph.nodes) {
    parent[n.id] = n.id;
    rank[n.id] = 0;
  }

  const find = (x: string): string => {
    while (parent[x] !== x) {
      x = parent[x];
    }
    return x;
  };

  const union = (a: string, b: string) => {
    const ra = find(a);
    const rb = find(b);
    if (ra === rb) return;
    if (rank[ra] < rank[rb]) parent[ra] = rb;
    else if (rank[ra] > rank[rb]) parent[rb] = ra;
    else {
      parent[rb] = ra;
      rank[ra]++;
    }
  };

  const getSets = (): string[][] => {
    const groups: Record<string, string[]> = {};
    for (const n of graph.nodes) {
      const root = find(n.id);
      if (!groups[root]) groups[root] = [];
      groups[root].push(n.label);
    }
    return Object.values(groups).sort((a, b) => a[0].localeCompare(b[0]));
  };

  const edgeStatus: Record<string, 'pending' | 'candidate' | 'selected' | 'rejected'> = {};
  for (const e of sortedEdges) edgeStatus[e.id] = 'pending';

  const formatSorted = () =>
    sortedEdges.map((e) => ({
      id: e.id,
      label: `${labelOf(graph, e.source)}–${labelOf(graph, e.target)}`,
      weight: e.weight,
      status: edgeStatus[e.id],
    }));

  let mstWeight = 0;
  let selectedCount = 0;

  steps.push({
    stepNumber: 1,
    operation: 'Sort Edges & Init Union-Find',
    whatIsHappening: `Sorted ${sortedEdges.length} edges by ascending weight and placed each of the ${graph.nodes.length} nodes into its own disjoint set.`,
    whyDoingIt: 'Kruskal inspects the cheapest edges first and uses Union-Find to prevent cycles.',
    nodeStates: { ...nodeStates },
    edgeStates: { ...edgeStates },
    data: {
      sortedEdges: formatSorted(),
      unionFindSets: getSets(),
      mstWeight: 0,
    },
  });

  for (const e of sortedEdges) {
    if (selectedCount >= Math.max(graph.nodes.length - 1, 0)) {
      edgeStatus[e.id] = 'rejected';
      edgeStates[e.id] = 'rejected';
      continue;
    }

    edgeStatus[e.id] = 'candidate';
    edgeStates[e.id] = 'candidate';

    const prevSource = nodeStates[e.source];
    const prevTarget = nodeStates[e.target];
    nodeStates[e.source] = 'current';
    nodeStates[e.target] = 'current';

    steps.push({
      stepNumber: steps.length + 1,
      operation: `Inspect Edge ${labelOf(graph, e.source)}–${labelOf(graph, e.target)} (w=${e.weight})`,
      whatIsHappening: `Checking whether ${labelOf(graph, e.source)} and ${labelOf(graph, e.target)} belong to different Union-Find components.`,
      whyDoingIt: 'If both endpoints are already in the same component, adding this edge would form a cycle.',
      nodeStates: { ...nodeStates },
      edgeStates: { ...edgeStates },
      data: {
        sortedEdges: formatSorted(),
        unionFindSets: getSets(),
        mstWeight,
      },
    });

    if (find(e.source) !== find(e.target)) {
      union(e.source, e.target);
      edgeStatus[e.id] = 'selected';
      edgeStates[e.id] = 'selected';
      nodeStates[e.source] = 'visited';
      nodeStates[e.target] = 'visited';
      mstWeight += e.weight;
      selectedCount++;

      steps.push({
        stepNumber: steps.length + 1,
        operation: `Select ${labelOf(graph, e.source)}–${labelOf(graph, e.target)} (MST +${e.weight})`,
        whatIsHappening: `${labelOf(graph, e.source)} and ${labelOf(graph, e.target)} were in different sets. Merged their sets and added edge to MST (total = ${mstWeight}).`,
        whyDoingIt: 'Connecting two separate components with the lightest available edge is guaranteed safe.',
        nodeStates: { ...nodeStates },
        edgeStates: { ...edgeStates },
        data: {
          sortedEdges: formatSorted(),
          unionFindSets: getSets(),
          mstWeight,
        },
      });
    } else {
      edgeStatus[e.id] = 'rejected';
      edgeStates[e.id] = 'rejected';
      nodeStates[e.source] = prevSource === 'visited' ? 'visited' : 'unvisited';
      nodeStates[e.target] = prevTarget === 'visited' ? 'visited' : 'unvisited';

      steps.push({
        stepNumber: steps.length + 1,
        operation: `Reject ${labelOf(graph, e.source)}–${labelOf(graph, e.target)} (Cycle)`,
        whatIsHappening: `Both ${labelOf(graph, e.source)} and ${labelOf(graph, e.target)} are already in the same Union-Find set. Rejected edge.`,
        whyDoingIt: 'Adding an edge inside the same connected component creates a cycle, which trees forbid.',
        nodeStates: { ...nodeStates },
        edgeStates: { ...edgeStates },
        data: {
          sortedEdges: formatSorted(),
          unionFindSets: getSets(),
          mstWeight,
        },
      });
    }
  }

  for (const n of graph.nodes) {
    if (nodeStates[n.id] === 'current') nodeStates[n.id] = 'visited';
  }

  steps.push({
    stepNumber: steps.length + 1,
    operation: "Kruskal's MST Complete",
    whatIsHappening: `Selected ${selectedCount} edge(s) with total Minimum Spanning Tree weight ${mstWeight}.`,
    whyDoingIt: 'All remaining edges either connect already-merged components or exceed the V - 1 tree edge limit.',
    nodeStates: { ...nodeStates },
    edgeStates: { ...edgeStates },
    data: {
      sortedEdges: formatSorted(),
      unionFindSets: getSets(),
      mstWeight,
    },
  });

  return { steps, warning };
}

export function executeAlgorithm(
  algorithm: AlgorithmId,
  graph: GraphData,
  startNodeId: string
): AlgorithmExecutionResult {
  if (graph.nodes.length === 0) {
    return {
      steps: [],
      error:
        'The current graph is empty. Load a sample graph or add nodes in the Graph Builder first.',
    };
  }

  const validStart =
    graph.nodes.find((n) => n.id === startNodeId)?.id ?? graph.nodes[0].id;

  switch (algorithm) {
    case 'bfs':
      return runBFS(graph, validStart);
    case 'dfs':
      return runDFS(graph, validStart);
    case 'dijkstra':
      return runDijkstra(graph, validStart);
    case 'bellman-ford':
      return runBellmanFord(graph, validStart);
    case 'floyd-warshall':
      return runFloydWarshall(graph);
    case 'prim':
      return runPrim(graph, validStart);
    case 'kruskal':
      return runKruskal(graph);
  }
}
