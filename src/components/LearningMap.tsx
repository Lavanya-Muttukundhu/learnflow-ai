import { useMemo } from "react";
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
import dagre from "@dagrejs/dagre";
import { MapData } from "./LearningMapGenerator";
import CustomNode from "./CustomNode";

interface LearningMapProps {
  mapData: MapData;
  selectedLevel: string;
}

const nodeTypes = {
  custom: CustomNode,
};

const getLayoutedElements = (nodes: Node[], edges: Edge[]) => {
  const dagreGraph = new dagre.graphlib.Graph();
  dagreGraph.setDefaultEdgeLabel(() => ({}));
  
  const nodeWidth = 300;
  const nodeHeight = 200;
  
  dagreGraph.setGraph({ 
    rankdir: 'TB',
    nodesep: 80,
    ranksep: 100,
    marginx: 50,
    marginy: 50,
  });

  nodes.forEach((node) => {
    dagreGraph.setNode(node.id, { width: nodeWidth, height: nodeHeight });
  });

  edges.forEach((edge) => {
    dagreGraph.setEdge(edge.source, edge.target);
  });

  dagre.layout(dagreGraph);

  nodes.forEach((node) => {
    const nodeWithPosition = dagreGraph.node(node.id);
    node.position = {
      x: nodeWithPosition.x - nodeWidth / 2,
      y: nodeWithPosition.y - nodeHeight / 2,
    };
  });

  return { nodes, edges };
};

const LearningMap = ({ mapData, selectedLevel }: LearningMapProps) => {
  // Filter nodes based on selected level
  const filteredNodes = useMemo(() => {
    if (selectedLevel === "all") return mapData.nodes;
    return mapData.nodes.filter((node) => node.level === selectedLevel);
  }, [mapData.nodes, selectedLevel]);

  // Create React Flow nodes
  const initialNodes: Node[] = useMemo(() => {
    return filteredNodes.map((node) => ({
      id: node.id,
      type: "custom",
      position: { x: 0, y: 0 },
      data: {
        label: node.label,
        description: node.description,
        resources: node.resources,
        level: node.level,
      },
    }));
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

  const { nodes: layoutedNodes, edges: layoutedEdges } = useMemo(
    () => getLayoutedElements(initialNodes, initialEdges),
    [initialNodes, initialEdges]
  );

  const [nodes, , onNodesChange] = useNodesState(layoutedNodes);
  const [edges, , onEdgesChange] = useEdgesState(layoutedEdges);

  return (
    <div className="h-[700px] bg-card/30 backdrop-blur-sm rounded-2xl border border-border/50 overflow-hidden shadow-soft">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        nodeTypes={nodeTypes}
        connectionLineType={ConnectionLineType.SmoothStep}
        fitView
        fitViewOptions={{ padding: 0.2 }}
        minZoom={0.3}
        maxZoom={1.2}
        className="bg-gradient-to-br from-background/50 to-muted/20"
        proOptions={{ hideAttribution: true }}
      >
        <Background 
          color="hsl(var(--border))" 
          gap={20} 
          size={1}
        />
        <Controls className="bg-card/90 backdrop-blur border border-border/50 rounded-lg shadow-soft" />
        <MiniMap
          className="bg-card/90 backdrop-blur border border-border/50 rounded-lg shadow-soft"
          nodeColor={(node) => {
            const level = node.data.level;
            if (level === "beginner") return "hsl(var(--node-beginner))";
            if (level === "intermediate") return "hsl(var(--node-intermediate))";
            if (level === "advanced") return "hsl(var(--node-advanced))";
            return "hsl(var(--node-primary))";
          }}
          pannable
          zoomable
        />
      </ReactFlow>
    </div>
  );
};

export default LearningMap;
