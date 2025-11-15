import { useCallback, useMemo } from "react";
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  Node,
  Edge,
  useNodesState,
  useEdgesState,
  ConnectionLineType,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { MapData } from "./LearningMapGenerator";
import CustomNode from "./CustomNode";

interface LearningMapProps {
  mapData: MapData;
  selectedLevel: string;
}

const nodeTypes = {
  custom: CustomNode,
};

const LearningMap = ({ mapData, selectedLevel }: LearningMapProps) => {
  // Filter nodes based on selected level
  const filteredNodes = useMemo(() => {
    if (selectedLevel === "all") return mapData.nodes;
    return mapData.nodes.filter((node) => node.level === selectedLevel);
  }, [mapData.nodes, selectedLevel]);

  // Create React Flow nodes
  const initialNodes: Node[] = useMemo(() => {
    const centerX = 400;
    const centerY = 300;
    const radius = 250;
    
    return filteredNodes.map((node, index) => {
      const angle = (index / filteredNodes.length) * 2 * Math.PI;
      const x = centerX + radius * Math.cos(angle);
      const y = centerY + radius * Math.sin(angle);

      return {
        id: node.id,
        type: "custom",
        position: { x, y },
        data: {
          label: node.label,
          description: node.description,
          resources: node.resources,
          level: node.level,
        },
      };
    });
  }, [filteredNodes]);

  // Create edges based on children relationships
  const initialEdges: Edge[] = useMemo(() => {
    const edges: Edge[] = [];
    const nodeIds = new Set(filteredNodes.map((n) => n.id));

    filteredNodes.forEach((node) => {
      if (node.children) {
        node.children.forEach((childId) => {
          // Only create edge if both nodes are in the filtered set
          if (nodeIds.has(childId)) {
            edges.push({
              id: `${node.id}-${childId}`,
              source: node.id,
              target: childId,
              type: "smoothstep",
              animated: true,
              style: { stroke: "hsl(var(--primary))", strokeWidth: 2 },
            });
          }
        });
      }
    });

    return edges;
  }, [filteredNodes]);

  const [nodes, , onNodesChange] = useNodesState(initialNodes);
  const [edges, , onEdgesChange] = useEdgesState(initialEdges);

  return (
    <div className="h-[600px] bg-card/50 backdrop-blur-sm rounded-2xl border border-border overflow-hidden shadow-node">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        nodeTypes={nodeTypes}
        connectionLineType={ConnectionLineType.SmoothStep}
        fitView
        minZoom={0.5}
        maxZoom={1.5}
        className="bg-gradient-to-br from-background/50 to-muted/30"
      >
        <Background color="hsl(var(--border))" gap={16} />
        <Controls className="bg-card border border-border rounded-lg shadow-soft" />
        <MiniMap
          className="bg-card border border-border rounded-lg shadow-soft"
          nodeColor={(node) => {
            const level = node.data.level;
            if (level === "beginner") return "hsl(var(--node-beginner))";
            if (level === "intermediate") return "hsl(var(--node-intermediate))";
            if (level === "advanced") return "hsl(var(--node-advanced))";
            return "hsl(var(--node-primary))";
          }}
        />
      </ReactFlow>
    </div>
  );
};

export default LearningMap;
