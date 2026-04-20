/**
 * App.jsx — Main application component.
 * Three-panel layout: NodePalette (left) | React Flow Canvas (center) | ConfigPanel (right)
 * With Toolbar (top) and SandboxPanel (bottom, toggleable).
 */

import { useCallback, useRef, useState } from "react";
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  ReactFlowProvider,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";

import useWorkflowStore from "./store/workflowStore";
import { nodeTypes } from "./components/nodes";
import NodePalette from "./components/panels/NodePalette";
import ConfigPanel from "./components/panels/ConfigPanel";
import SandboxPanel from "./components/panels/SandboxPanel";
import Toolbar from "./components/panels/Toolbar";

import "./App.css";

function WorkflowCanvas() {
  const reactFlowWrapper = useRef(null);
  const [reactFlowInstance, setReactFlowInstance] = useState(null);
  const [sandboxOpen, setSandboxOpen] = useState(false);

  const nodes = useWorkflowStore((s) => s.nodes);
  const edges = useWorkflowStore((s) => s.edges);
  const onNodesChange = useWorkflowStore((s) => s.onNodesChange);
  const onEdgesChange = useWorkflowStore((s) => s.onEdgesChange);
  const onConnect = useWorkflowStore((s) => s.onConnect);
  const addNode = useWorkflowStore((s) => s.addNode);
  const setSelectedNode = useWorkflowStore((s) => s.setSelectedNode);
  const selectedNodeId = useWorkflowStore((s) => s.selectedNodeId);
  const activeSimulationNodeId = useWorkflowStore(
    (s) => s.activeSimulationNodeId
  );

  // Handle drop from palette
  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  }, []);

  const onDrop = useCallback(
    (event) => {
      event.preventDefault();
      const type = event.dataTransfer.getData("application/reactflow");
      if (!type || !reactFlowInstance) return;

      const position = reactFlowInstance.screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      addNode(type, position);
    },
    [reactFlowInstance, addNode]
  );

  // Handle node selection
  const onNodeClick = useCallback(
    (_event, node) => {
      setSelectedNode(node.id);
    },
    [setSelectedNode]
  );

  const onPaneClick = useCallback(() => {
    setSelectedNode(null);
  }, [setSelectedNode]);

  // Add simulation glow class to active node
  const styledNodes = nodes.map((node) => ({
    ...node,
    className:
      node.id === activeSimulationNodeId ? "simulation-active" : undefined,
    selected: node.id === selectedNodeId,
  }));

  return (
    <div className="app-layout">
      <Toolbar
        onToggleSandbox={() => setSandboxOpen(!sandboxOpen)}
        sandboxOpen={sandboxOpen}
      />

      <div className="app-body">
        <NodePalette />

        <div
          className="canvas-wrapper"
          ref={reactFlowWrapper}
        >
          <ReactFlow
            nodes={styledNodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onInit={setReactFlowInstance}
            onDrop={onDrop}
            onDragOver={onDragOver}
            onNodeClick={onNodeClick}
            onPaneClick={onPaneClick}
            nodeTypes={nodeTypes}
            fitView
            deleteKeyCode={["Backspace", "Delete"]}
            className="workflow-canvas"
          >
            <Background color="#334155" gap={20} size={1} />
            <Controls className="flow-controls" />
            <MiniMap
              className="flow-minimap"
              nodeColor={(node) => {
                switch (node.type) {
                  case "startNode":
                    return "#22c55e";
                  case "taskNode":
                    return "#3b82f6";
                  case "approvalNode":
                    return "#f59e0b";
                  case "automatedNode":
                    return "#a855f7";
                  case "endNode":
                    return "#ef4444";
                  default:
                    return "#64748b";
                }
              }}
              maskColor="rgba(15, 23, 42, 0.7)"
            />
          </ReactFlow>
        </div>

        <ConfigPanel />
      </div>

      <SandboxPanel
        isOpen={sandboxOpen}
        onClose={() => setSandboxOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <ReactFlowProvider>
      <WorkflowCanvas />
    </ReactFlowProvider>
  );
}
