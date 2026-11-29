import React, { useRef, useState } from 'react';
import {
  EdgeVisualState,
  GraphData,
  NodeVisualState,
} from '../types/graph';

interface GraphSvgProps {
  graph: GraphData;
  nodeStates?: Record<string, NodeVisualState>;
  edgeStates?: Record<string, EdgeVisualState>;
  selectedNodeId?: string | null;
  pendingSourceId?: string | null;
  selectedEdgeId?: string | null;
  interactive?: boolean;
  addNodeMode?: boolean;
  onCanvasClick?: (x: number, y: number) => void;
  onNodeClick?: (nodeId: string) => void;
  onEdgeClick?: (edgeId: string) => void;
  onNodeMove?: (nodeId: string, x: number, y: number) => void;
  ariaLabel?: string;
}

const VIEWBOX_WIDTH = 760;
const VIEWBOX_HEIGHT = 440;
const NODE_RADIUS = 24;

export const GraphSvg: React.FC<GraphSvgProps> = ({
  graph,
  nodeStates = {},
  edgeStates = {},
  selectedNodeId = null,
  pendingSourceId = null,
  selectedEdgeId = null,
  interactive = false,
  addNodeMode = false,
  onCanvasClick,
  onNodeClick,
  onEdgeClick,
  onNodeMove,
  ariaLabel = 'Interactive graph visualization',
}) => {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const dragMovedRef = useRef(false);

  const nodeMap = new Map(graph.nodes.map((n) => [n.id, n]));

  const toSvgCoords = (clientX: number, clientY: number) => {
    const svg = svgRef.current;
    if (!svg) return { x: 0, y: 0 };
    const rect = svg.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * VIEWBOX_WIDTH;
    const y = ((clientY - rect.top) / rect.height) * VIEWBOX_HEIGHT;
    return {
      x: Math.max(36, Math.min(VIEWBOX_WIDTH - 36, Math.round(x))),
      y: Math.max(36, Math.min(VIEWBOX_HEIGHT - 36, Math.round(y))),
    };
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!draggingId || !interactive || !onNodeMove) return;
    dragMovedRef.current = true;
    const coords = toSvgCoords(e.clientX, e.clientY);
    onNodeMove(draggingId, coords.x, coords.y);
  };

  const handlePointerUp = () => {
    setDraggingId(null);
  };

  const handleSvgClick = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!interactive || !addNodeMode || !onCanvasClick) return;
    if ((e.target as HTMLElement).dataset?.graphElement === 'true') return;
    const coords = toSvgCoords(e.clientX, e.clientY);
    onCanvasClick(coords.x, coords.y);
  };

  const getNodeStyle = (id: string) => {
    if (pendingSourceId === id || selectedNodeId === id) {
      return {
        fill: 'var(--svg-node-selected-fill)',
        stroke: 'var(--svg-node-selected-stroke)',
        strokeWidth: 3,
        text: 'var(--svg-node-selected-text)',
      };
    }

    const state = nodeStates[id] ?? 'unvisited';
    switch (state) {
      case 'current':
        return {
          fill: 'var(--svg-node-current-fill)',
          stroke: 'var(--svg-node-current-stroke)',
          strokeWidth: 3.5,
          text: 'var(--svg-node-current-text)',
        };
      case 'visited':
        return {
          fill: 'var(--svg-node-visited-fill)',
          stroke: 'var(--svg-node-visited-stroke)',
          strokeWidth: 2.5,
          text: 'var(--svg-node-visited-text)',
        };
      case 'unvisited':
      default:
        return {
          fill: 'var(--svg-node-unvisited-fill)',
          stroke: 'var(--svg-node-unvisited-stroke)',
          strokeWidth: 2,
          text: 'var(--svg-node-unvisited-text)',
        };
    }
  };

  const getEdgeStyle = (id: string) => {
    if (selectedEdgeId === id) {
      return {
        stroke: 'var(--svg-node-selected-stroke)',
        width: 3.5,
        dash: undefined,
        marker: 'url(#arrow-indigo)',
        badgeBorder: 'var(--svg-node-selected-stroke)',
        badgeText: 'var(--svg-node-selected-text)',
      };
    }

    const state = edgeStates[id] ?? 'default';
    switch (state) {
      case 'candidate':
        return {
          stroke: '#D97706',
          width: 3.2,
          dash: '6 4',
          marker: 'url(#arrow-orange)',
          badgeBorder: '#D97706',
          badgeText: '#D97706',
        };
      case 'selected':
        return {
          stroke: '#16A34A',
          width: 3.5,
          dash: undefined,
          marker: 'url(#arrow-green)',
          badgeBorder: '#16A34A',
          badgeText: '#16A34A',
        };
      case 'rejected':
        return {
          stroke: '#DC2626',
          width: 2.5,
          dash: '3 4',
          marker: 'url(#arrow-red)',
          badgeBorder: '#DC2626',
          badgeText: '#DC2626',
        };
      case 'default':
      default:
        return {
          stroke: 'var(--svg-edge-default)',
          width: 2.2,
          dash: undefined,
          marker: 'url(#arrow-default)',
          badgeBorder: 'var(--svg-badge-border)',
          badgeText: 'var(--svg-badge-text)',
        };
    }
  };

  return (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${VIEWBOX_WIDTH} ${VIEWBOX_HEIGHT}`}
      role="img"
      aria-label={ariaLabel}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
      onClick={handleSvgClick}
      style={{ backgroundColor: 'var(--svg-bg)' }}
      className={`h-full w-full select-none rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] ${
        addNodeMode ? 'cursor-crosshair' : ''
      }`}
    >
      <defs>
        <pattern
          id="graph-grid-dots"
          width="24"
          height="24"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="12" cy="12" r="1" style={{ fill: 'var(--svg-grid-dot)' }} />
        </pattern>
        {[
          { id: 'arrow-default', color: '#64748B' },
          { id: 'arrow-orange', color: '#D97706' },
          { id: 'arrow-green', color: '#16A34A' },
          { id: 'arrow-red', color: '#DC2626' },
          { id: 'arrow-indigo', color: '#6366F1' },
        ].map((m) => (
          <marker
            key={m.id}
            id={m.id}
            viewBox="0 0 10 10"
            refX="8.5"
            refY="5"
            markerWidth="6.5"
            markerHeight="6.5"
            orient="auto-start-reverse"
          >
            <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill={m.color} />
          </marker>
        ))}
      </defs>

      <rect width={VIEWBOX_WIDTH} height={VIEWBOX_HEIGHT} fill="url(#graph-grid-dots)" />

      {/* Edges */}
      <g>
        {graph.edges.map((edge) => {
          const s = nodeMap.get(edge.source);
          const t = nodeMap.get(edge.target);
          if (!s || !t) return null;

          const dx = t.x - s.x;
          const dy = t.y - s.y;
          const len = Math.hypot(dx, dy) || 1;
          const ux = dx / len;
          const uy = dy / len;

          const startX = s.x + ux * NODE_RADIUS;
          const startY = s.y + uy * NODE_RADIUS;
          const endOffset = graph.directed ? NODE_RADIUS + 4 : NODE_RADIUS;
          const endX = t.x - ux * endOffset;
          const endY = t.y - uy * endOffset;

          const hasOpposite =
            graph.directed &&
            graph.edges.some(
              (other) =>
                other.id !== edge.id &&
                other.source === edge.target &&
                other.target === edge.source
            );

          const style = getEdgeStyle(edge.id);

          let pathD = `M ${startX} ${startY} L ${endX} ${endY}`;
          let labelX = (s.x + t.x) / 2;
          let labelY = (s.y + t.y) / 2;

          if (hasOpposite) {
            const perpX = -uy * 22;
            const perpY = ux * 22;
            const cx = (s.x + t.x) / 2 + perpX;
            const cy = (s.y + t.y) / 2 + perpY;
            pathD = `M ${startX} ${startY} Q ${cx} ${cy} ${endX} ${endY}`;
            labelX = 0.25 * startX + 0.5 * cx + 0.25 * endX;
            labelY = 0.25 * startY + 0.5 * cy + 0.25 * endY;
          }

          const weightStr = String(edge.weight);
          const badgeWidth = Math.max(24, weightStr.length * 8 + 12);

          return (
            <g
              key={edge.id}
              data-graph-element="true"
              onClick={(e) => {
                if (!interactive || !onEdgeClick) return;
                e.stopPropagation();
                onEdgeClick(edge.id);
              }}
              className={interactive ? 'cursor-pointer' : ''}
            >
              <path
                d={pathD}
                fill="none"
                stroke="transparent"
                strokeWidth="16"
                data-graph-element="true"
              />
              <path
                d={pathD}
                fill="none"
                stroke={style.stroke}
                strokeWidth={style.width}
                strokeDasharray={style.dash}
                markerEnd={graph.directed ? style.marker : undefined}
                strokeLinecap="round"
                data-graph-element="true"
                className="transition-colors duration-150"
              />
              <rect
                x={labelX - badgeWidth / 2}
                y={labelY - 11}
                width={badgeWidth}
                height={22}
                rx={6}
                style={{
                  fill: 'var(--svg-badge-bg)',
                  stroke: style.badgeBorder,
                }}
                strokeWidth={1.25}
                data-graph-element="true"
              />
              <text
                x={labelX}
                y={labelY + 4}
                textAnchor="middle"
                fontSize="12"
                fontWeight="600"
                style={{ fill: style.badgeText }}
                className="font-mono tabular-nums pointer-events-none"
                data-graph-element="true"
              >
                {weightStr}
              </text>
            </g>
          );
        })}
      </g>

      {/* Nodes */}
      <g>
        {graph.nodes.map((node) => {
          const style = getNodeStyle(node.id);
          const isCurrent = nodeStates[node.id] === 'current';

          return (
            <g
              key={node.id}
              data-graph-element="true"
              onPointerDown={(e) => {
                if (!interactive) return;
                e.stopPropagation();
                dragMovedRef.current = false;
                if (!addNodeMode && onNodeMove) {
                  setDraggingId(node.id);
                }
              }}
              onClick={(e) => {
                if (!interactive || !onNodeClick) return;
                e.stopPropagation();
                if (!dragMovedRef.current) {
                  onNodeClick(node.id);
                }
              }}
              className={interactive ? 'cursor-pointer' : ''}
            >
              {isCurrent && (
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={NODE_RADIUS + 6}
                  fill="none"
                  style={{ stroke: 'var(--svg-node-current-ring)' }}
                  strokeWidth={2}
                  data-graph-element="true"
                />
              )}
              <circle
                cx={node.x}
                cy={node.y}
                r={NODE_RADIUS}
                style={{
                  fill: style.fill,
                  stroke: style.stroke,
                }}
                strokeWidth={style.strokeWidth}
                data-graph-element="true"
                className="transition-colors duration-150"
              />
              <text
                x={node.x}
                y={node.y + 5}
                textAnchor="middle"
                fontSize="14"
                fontWeight="700"
                style={{ fill: style.text }}
                className="font-display pointer-events-none"
                data-graph-element="true"
              >
                {node.label}
              </text>
            </g>
          );
        })}
      </g>
    </svg>
  );
};
