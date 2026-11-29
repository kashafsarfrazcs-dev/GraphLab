import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  FilePlus2,
  Link2,
  MousePointer,
  PlayCircle,
  PlusCircle,
  Shuffle,
  Trash2,
} from 'lucide-react';
import { GraphData, GraphEdge, GraphNode } from '../types/graph';
import { GraphSvg } from './GraphSvg';

interface GraphBuilderViewProps {
  graph: GraphData;
  onChangeGraph: (nextGraph: GraphData) => void;
  onOpenVisualizer: () => void;
}

interface FeedbackMessage {
  type: 'success' | 'error';
  text: string;
}

function getNextNodeLabel(existingNodes: GraphNode[]): string {
  const used = new Set(existingNodes.map((n) => n.label));
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  for (const ch of alphabet) {
    if (!used.has(ch)) return ch;
  }
  let idx = 1;
  while (used.has(`N${idx}`)) idx++;
  return `N${idx}`;
}

function generateRandomGraph(directed: boolean): GraphData {
  const nodeCount = 5 + Math.floor(Math.random() * 3); // 5 to 7 nodes
  const labels = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.slice(0, nodeCount).split('');
  const centerX = 380;
  const centerY = 220;
  const rx = 230;
  const ry = 142;
  const angleOffset = Math.random() * Math.PI * 2;

  const nodes: GraphNode[] = labels.map((label, i) => {
    const angle = angleOffset + (i / nodeCount) * Math.PI * 2;
    const jitterX = Math.round((Math.random() - 0.5) * 34);
    const jitterY = Math.round((Math.random() - 0.5) * 26);
    const x = Math.max(64, Math.min(696, Math.round(centerX + Math.cos(angle) * rx + jitterX)));
    const y = Math.max(60, Math.min(380, Math.round(centerY + Math.sin(angle) * ry + jitterY)));
    return { id: label, label, x, y };
  });

  const edges: GraphEdge[] = [];
  const edgeKeys = new Set<string>();

  const addEdge = (u: string, v: string) => {
    const key = directed ? `${u}->${v}` : [u, v].sort().join('--');
    if (u === v || edgeKeys.has(key)) return false;
    edgeKeys.add(key);
    const weight = 1 + Math.floor(Math.random() * 12);
    edges.push({
      id: `e-${u}-${v}-${Date.now()}-${edges.length}`,
      source: u,
      target: v,
      weight,
    });
    return true;
  };

  // Build a connected spanning tree first
  for (let i = 1; i < nodeCount; i++) {
    const parentIdx = Math.floor(Math.random() * i);
    const flip = directed && Math.random() < 0.35;
    if (flip) {
      addEdge(nodes[i].id, nodes[parentIdx].id);
    } else {
      addEdge(nodes[parentIdx].id, nodes[i].id);
    }
  }

  // Add 2 to 4 extra edges for alternate paths and cycles
  const extraTarget = 2 + Math.floor(Math.random() * 3);
  let added = 0;
  let attempts = 0;
  while (added < extraTarget && attempts < 40) {
    attempts++;
    const a = nodes[Math.floor(Math.random() * nodeCount)].id;
    const b = nodes[Math.floor(Math.random() * nodeCount)].id;
    if (addEdge(a, b)) {
      added++;
    }
  }

  return { nodes, edges, directed };
}

export const GraphBuilderView: React.FC<GraphBuilderViewProps> = ({
  graph,
  onChangeGraph,
  onOpenVisualizer,
}) => {
  const [tool, setTool] = useState<'select' | 'addNode' | 'connect'>('select');
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [selectedEdgeId, setSelectedEdgeId] = useState<string | null>(null);
  const [pendingSourceId, setPendingSourceId] = useState<string | null>(null);

  const [edgeWeightInput, setEdgeWeightInput] = useState<string>('4');
  const [editWeightInput, setEditWeightInput] = useState<string>('');
  const [feedback, setFeedback] = useState<FeedbackMessage | null>(null);

  const selectedEdge = graph.edges.find((e) => e.id === selectedEdgeId) ?? null;

  const showMessage = (type: 'success' | 'error', text: string) => {
    setFeedback({ type, text });
  };

  const handleCanvasClick = (x: number, y: number) => {
    if (tool !== 'addNode') return;
    if (graph.nodes.length >= 16) {
      showMessage('error', 'Maximum of 16 nodes reached to keep the graph readable.');
      return;
    }
    const label = getNextNodeLabel(graph.nodes);
    const newNode: GraphNode = { id: label, label, x, y };
    onChangeGraph({
      ...graph,
      nodes: [...graph.nodes, newNode],
    });
    setSelectedNodeId(newNode.id);
    setSelectedEdgeId(null);
    showMessage('success', `Added node ${label}.`);
  };

  const connectNodes = (fromId: string, toId: string) => {
    if (fromId === toId) {
      showMessage('error', 'Self-loops are not allowed. Choose a different target node.');
      return;
    }

    const parsedWeight = Number(edgeWeightInput);
    if (edgeWeightInput.trim() === '' || !Number.isFinite(parsedWeight)) {
      showMessage('error', 'Enter a valid numeric edge weight first.');
      return;
    }

    const duplicate = graph.edges.some((e) => {
      if (graph.directed) {
        return e.source === fromId && e.target === toId;
      }
      return (
        (e.source === fromId && e.target === toId) ||
        (e.source === toId && e.target === fromId)
      );
    });

    if (duplicate) {
      showMessage('error', `Edge between ${fromId} and ${toId} already exists.`);
      return;
    }

    const newEdge: GraphEdge = {
      id: `e-${fromId}-${toId}-${Date.now()}`,
      source: fromId,
      target: toId,
      weight: parsedWeight,
    };

    onChangeGraph({
      ...graph,
      edges: [...graph.edges, newEdge],
    });
    setSelectedEdgeId(newEdge.id);
    setEditWeightInput(String(parsedWeight));
    setSelectedNodeId(null);
    showMessage(
      'success',
      `Connected ${fromId} ${graph.directed ? '→' : '–'} ${toId} (weight ${parsedWeight}).`
    );
  };

  const handleNodeClick = (nodeId: string) => {
    if (tool === 'connect') {
      if (!pendingSourceId) {
        setPendingSourceId(nodeId);
        setSelectedNodeId(nodeId);
        setSelectedEdgeId(null);
        showMessage('success', `Selected ${nodeId}. Now click a second node to connect.`);
      } else if (pendingSourceId === nodeId) {
        setPendingSourceId(null);
        showMessage('error', 'Cancelled selection. Click a starting node to connect.');
      } else {
        connectNodes(pendingSourceId, nodeId);
        setPendingSourceId(null);
      }
      return;
    }

    setSelectedNodeId(nodeId);
    setSelectedEdgeId(null);
  };

  const handleEdgeClick = (edgeId: string) => {
    const found = graph.edges.find((e) => e.id === edgeId);
    setSelectedEdgeId(edgeId);
    setSelectedNodeId(null);
    setPendingSourceId(null);
    if (found) {
      setEditWeightInput(String(found.weight));
    }
  };

  const handleNodeMove = (nodeId: string, x: number, y: number) => {
    onChangeGraph({
      ...graph,
      nodes: graph.nodes.map((n) => (n.id === nodeId ? { ...n, x, y } : n)),
    });
  };

  const handleUpdateEdgeWeight = () => {
    if (!selectedEdge) return;
    const parsed = Number(editWeightInput);
    if (editWeightInput.trim() === '' || !Number.isFinite(parsed)) {
      showMessage('error', 'Enter a valid numeric weight.');
      return;
    }
    onChangeGraph({
      ...graph,
      edges: graph.edges.map((e) =>
        e.id === selectedEdge.id ? { ...e, weight: parsed } : e
      ),
    });
    showMessage(
      'success',
      `Updated ${selectedEdge.source} ${graph.directed ? '→' : '–'} ${selectedEdge.target} weight to ${parsed}.`
    );
  };

  const handleDeleteSelected = () => {
    if (selectedNodeId) {
      const removed = selectedNodeId;
      onChangeGraph({
        ...graph,
        nodes: graph.nodes.filter((n) => n.id !== removed),
        edges: graph.edges.filter(
          (e) => e.source !== removed && e.target !== removed
        ),
      });
      setSelectedNodeId(null);
      setPendingSourceId(null);
      showMessage('success', `Deleted node ${removed}.`);
      return;
    }

    if (selectedEdge) {
      onChangeGraph({
        ...graph,
        edges: graph.edges.filter((e) => e.id !== selectedEdge.id),
      });
      setSelectedEdgeId(null);
      showMessage(
        'success',
        `Deleted edge ${selectedEdge.source}–${selectedEdge.target}.`
      );
    }
  };

  const handleRandomGraph = () => {
    const random = generateRandomGraph(graph.directed);
    onChangeGraph(random);
    setSelectedNodeId(null);
    setSelectedEdgeId(null);
    setPendingSourceId(null);
    setTool('select');
    showMessage(
      'success',
      `Generated a random ${random.directed ? 'directed' : 'undirected'} graph with ${random.nodes.length} nodes and ${random.edges.length} edges.`
    );
  };

  const handleNewGraph = () => {
    onChangeGraph({ nodes: [], edges: [], directed: graph.directed });
    setSelectedNodeId(null);
    setSelectedEdgeId(null);
    setPendingSourceId(null);
    setTool('addNode');
    showMessage('success', 'Started a new blank graph. Click anywhere on the canvas to place nodes.');
  };

  const handleToggleDirected = (directed: boolean) => {
    if (directed === graph.directed) return;
    onChangeGraph({ ...graph, directed });
    showMessage(
      'success',
      directed ? 'Switched graph to directed edges.' : 'Switched graph to undirected edges.'
    );
  };

  const toolHint =
    tool === 'addNode'
      ? 'Click anywhere on the canvas below to add a node.'
      : tool === 'connect'
      ? pendingSourceId
        ? `Click a target node to connect from ${pendingSourceId} with weight ${edgeWeightInput}.`
        : 'Click the first node, then click a second node to connect them.'
      : 'Click a node or edge to select, edit, or delete it. Drag nodes to reposition.';

  return (
    <div className="space-y-5">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#182230] dark:text-[#F1F5F9]">
            Graph Builder
          </h1>
          <p className="text-sm text-[#64748B] dark:text-[#94A3B8]">
            Generate a random graph or create your own custom graph by choosing nodes and edges.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenVisualizer}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#4F46E5] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#4338CA] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] whitespace-nowrap shrink-0"
        >
          <PlayCircle className="h-4 w-4" aria-hidden="true" />
          <span>Run in Visualizer</span>
        </button>
      </header>

      {/* Focused Graph Builder Toolbar */}
      <section className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-4 shadow-xs dark:border-[#1E293B] dark:bg-[#0F172A] space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Custom Graph Editing Tools */}
          <div className="flex flex-wrap items-center gap-2">
            <div
              role="group"
              aria-label="Graph builder tools"
              className="inline-flex flex-wrap rounded-lg border border-[#E2E8F0] bg-[#F5F7FB] p-1 dark:border-[#1E293B] dark:bg-[#1E293B]"
            >
              <button
                type="button"
                onClick={() => {
                  setTool('select');
                  setPendingSourceId(null);
                }}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition-colors whitespace-nowrap ${
                  tool === 'select'
                    ? 'bg-[#FFFFFF] text-[#4F46E5] shadow-xs dark:bg-[#0F172A] dark:text-[#A5B4FC]'
                    : 'text-[#64748B] hover:text-[#182230] dark:text-[#94A3B8] dark:hover:text-[#F1F5F9]'
                }`}
              >
                <MousePointer className="h-4 w-4" aria-hidden="true" />
                <span>Select / Move</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setTool('addNode');
                  setPendingSourceId(null);
                }}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition-colors whitespace-nowrap ${
                  tool === 'addNode'
                    ? 'bg-[#FFFFFF] text-[#4F46E5] shadow-xs dark:bg-[#0F172A] dark:text-[#A5B4FC]'
                    : 'text-[#64748B] hover:text-[#182230] dark:text-[#94A3B8] dark:hover:text-[#F1F5F9]'
                }`}
              >
                <PlusCircle className="h-4 w-4" aria-hidden="true" />
                <span>Add Node</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setTool('connect');
                  setPendingSourceId(null);
                }}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition-colors whitespace-nowrap ${
                  tool === 'connect'
                    ? 'bg-[#FFFFFF] text-[#4F46E5] shadow-xs dark:bg-[#0F172A] dark:text-[#A5B4FC]'
                    : 'text-[#64748B] hover:text-[#182230] dark:text-[#94A3B8] dark:hover:text-[#F1F5F9]'
                }`}
              >
                <Link2 className="h-4 w-4" aria-hidden="true" />
                <span>Add Edge</span>
              </button>
            </div>

            {tool === 'connect' && (
              <div className="flex items-center gap-2 rounded-lg border border-[#E2E8F0] bg-[#F5F7FB] px-3 py-1 dark:border-[#1E293B] dark:bg-[#1E293B]">
                <label
                  htmlFor="builder-edge-weight"
                  className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8] whitespace-nowrap"
                >
                  Edge Weight
                </label>
                <input
                  id="builder-edge-weight"
                  type="number"
                  value={edgeWeightInput}
                  onChange={(e) => setEdgeWeightInput(e.target.value)}
                  className="h-7 w-16 rounded border border-[#E2E8F0] bg-[#FFFFFF] px-2 font-mono text-sm text-[#182230] tabular-nums focus:border-[#4F46E5] focus:outline-none dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#F1F5F9]"
                />
              </div>
            )}
          </div>

          {/* Random Graph, New Graph & Edge Direction */}
          <div className="flex flex-wrap items-center gap-2">
            <div
              role="group"
              aria-label="Graph edge direction"
              className="inline-flex rounded-lg border border-[#E2E8F0] bg-[#F5F7FB] p-0.5 dark:border-[#1E293B] dark:bg-[#1E293B]"
            >
              <button
                type="button"
                onClick={() => handleToggleDirected(false)}
                className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  !graph.directed
                    ? 'bg-[#FFFFFF] text-[#182230] shadow-xs dark:bg-[#0F172A] dark:text-[#F1F5F9]'
                    : 'text-[#64748B] hover:text-[#182230] dark:text-[#94A3B8] dark:hover:text-[#F1F5F9]'
                }`}
              >
                Undirected
              </button>
              <button
                type="button"
                onClick={() => handleToggleDirected(true)}
                className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  graph.directed
                    ? 'bg-[#FFFFFF] text-[#182230] shadow-xs dark:bg-[#0F172A] dark:text-[#F1F5F9]'
                    : 'text-[#64748B] hover:text-[#182230] dark:text-[#94A3B8] dark:hover:text-[#F1F5F9]'
                }`}
              >
                Directed
              </button>
            </div>

            <button
              type="button"
              onClick={handleRandomGraph}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#0F766E] px-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#0D655E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] whitespace-nowrap"
            >
              <Shuffle className="h-4 w-4" aria-hidden="true" />
              <span>Random Graph</span>
            </button>

            <button
              type="button"
              onClick={handleNewGraph}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] px-3 text-xs font-semibold text-[#182230] transition-colors hover:bg-[#F5F7FB] dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#F1F5F9] dark:hover:bg-[#334155] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] whitespace-nowrap"
            >
              <FilePlus2 className="h-4 w-4 text-[#4F46E5] dark:text-[#A5B4FC]" aria-hidden="true" />
              <span>New Graph</span>
            </button>
          </div>
        </div>

        {/* Contextual Selection Bar / Clear Hint */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E8F0] pt-3 dark:border-[#1E293B]">
          {selectedEdge ? (
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-sm font-medium text-[#182230] dark:text-[#F1F5F9]">
                Selected Edge:{' '}
                <span className="font-mono font-semibold text-[#4F46E5] dark:text-[#A5B4FC]">
                  {selectedEdge.source} {graph.directed ? '→' : '–'} {selectedEdge.target}
                </span>
              </span>
              <div className="flex items-center gap-2">
                <label
                  htmlFor="edit-edge-weight"
                  className="text-xs text-[#64748B] dark:text-[#94A3B8]"
                >
                  Weight:
                </label>
                <input
                  id="edit-edge-weight"
                  type="number"
                  value={editWeightInput}
                  onChange={(e) => setEditWeightInput(e.target.value)}
                  className="h-8 w-20 rounded-md border border-[#E2E8F0] bg-[#FFFFFF] px-2 font-mono text-sm text-[#182230] tabular-nums focus:border-[#4F46E5] focus:outline-none dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#F1F5F9]"
                />
                <button
                  type="button"
                  onClick={handleUpdateEdgeWeight}
                  className="h-8 rounded-md bg-[#0F766E] px-3 text-xs font-semibold text-white hover:bg-[#0D655E]"
                >
                  Update Weight
                </button>
              </div>
              <button
                type="button"
                onClick={handleDeleteSelected}
                className="inline-flex h-8 items-center gap-1 rounded-md border border-[#FECACA] bg-[#FEF2F2] px-2.5 text-xs font-semibold text-[#DC2626] hover:bg-[#FEE2E2] dark:border-[#7F1D1D] dark:bg-[#450A0A] dark:text-[#FCA5A5]"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Delete Edge</span>
              </button>
            </div>
          ) : selectedNodeId ? (
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-sm font-medium text-[#182230] dark:text-[#F1F5F9]">
                Selected Node:{' '}
                <span className="font-mono font-semibold text-[#4F46E5] dark:text-[#A5B4FC]">
                  {selectedNodeId}
                </span>
              </span>
              <button
                type="button"
                onClick={handleDeleteSelected}
                className="inline-flex h-8 items-center gap-1 rounded-md border border-[#FECACA] bg-[#FEF2F2] px-2.5 text-xs font-semibold text-[#DC2626] hover:bg-[#FEE2E2] dark:border-[#7F1D1D] dark:bg-[#450A0A] dark:text-[#FCA5A5]"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Delete Node {selectedNodeId}</span>
              </button>
            </div>
          ) : (
            <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
              {toolHint}
            </p>
          )}

          <div className="text-xs text-[#64748B] dark:text-[#94A3B8] tabular-nums">
            {graph.nodes.length} nodes <span aria-hidden="true">·</span> {graph.edges.length} edges
          </div>
        </div>

        {/* Feedback Banner */}
        {feedback && (
          <div
            role="status"
            className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-sm ${
              feedback.type === 'success'
                ? 'border-[#BBF7D0] bg-[#F0FDF4] text-[#166534] dark:border-[#14532D] dark:bg-[#052E16] dark:text-[#86EFAC]'
                : 'border-[#FECACA] bg-[#FEF2F2] text-[#991B1B] dark:border-[#7F1D1D] dark:bg-[#450A0A] dark:text-[#FCA5A5]'
            }`}
          >
            {feedback.type === 'success' ? (
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#16A34A] dark:text-[#4ADE80]" aria-hidden="true" />
            ) : (
              <AlertCircle className="h-4 w-4 shrink-0 text-[#DC2626] dark:text-[#F87171]" aria-hidden="true" />
            )}
            <span>{feedback.text}</span>
          </div>
        )}
      </section>

      {/* Main SVG Graph Canvas */}
      <section className="rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-3 shadow-xs dark:border-[#1E293B] dark:bg-[#0F172A]">
        <div className="aspect-[16/9] min-h-[360px] w-full">
          {graph.nodes.length === 0 ? (
            <div
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const x = Math.round(((e.clientX - rect.left) / rect.width) * 760);
                const y = Math.round(((e.clientY - rect.top) / rect.height) * 440);
                const clampedX = Math.max(44, Math.min(716, x));
                const clampedY = Math.max(44, Math.min(396, y));
                const label = getNextNodeLabel(graph.nodes);
                onChangeGraph({
                  ...graph,
                  nodes: [{ id: label, label, x: clampedX, y: clampedY }],
                });
                setTool('addNode');
                setSelectedNodeId(label);
                showMessage('success', `Added node ${label}. Click anywhere to add more nodes.`);
              }}
              className="flex h-full w-full cursor-crosshair flex-col items-center justify-center rounded-xl border border-dashed border-[#CBD5E1] bg-[#F5F7FB] p-6 text-center dark:border-[#334155] dark:bg-[#0B1120]"
            >
              <p className="font-display text-base font-semibold text-[#182230] dark:text-[#F1F5F9]">
                New Blank Graph Ready
              </p>
              <p className="mt-1 max-w-md text-sm text-[#64748B] dark:text-[#94A3B8]">
                Click anywhere inside this canvas to place your first node, or click Random Graph to generate one automatically.
              </p>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleRandomGraph();
                }}
                className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-[#0F766E] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0D655E]"
              >
                <Shuffle className="h-4 w-4" aria-hidden="true" />
                <span>Generate Random Graph</span>
              </button>
            </div>
          ) : (
            <GraphSvg
              graph={graph}
              interactive
              addNodeMode={tool === 'addNode'}
              selectedNodeId={selectedNodeId}
              pendingSourceId={pendingSourceId}
              selectedEdgeId={selectedEdgeId}
              onCanvasClick={handleCanvasClick}
              onNodeClick={handleNodeClick}
              onEdgeClick={handleEdgeClick}
              onNodeMove={handleNodeMove}
              ariaLabel="Interactive Graph Builder canvas"
            />
          )}
        </div>
      </section>
    </div>
  );
};
