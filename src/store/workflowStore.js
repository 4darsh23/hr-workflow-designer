/**
 * Zustand Store — Workflow State Management
 * Central store for nodes, edges, selection, and simulation state.
 */

import { create } from "zustand";
import { applyNodeChanges, applyEdgeChanges, addEdge } from "@xyflow/react";
import { v4 as uuidv4 } from "uuid";

const useWorkflowStore = create((set, get) => ({
  // ─── Workflow Metadata ──────────────────────────────────────────────────────
  workflowId: uuidv4(),
  workflowName: "Untitled Workflow",

  setWorkflowName: (name) => set({ workflowName: name }),

  // ─── Nodes & Edges ─────────────────────────────────────────────────────────
  nodes: [],
  edges: [],

  onNodesChange: (changes) =>
    set((state) => ({
      nodes: applyNodeChanges(changes, state.nodes),
    })),

  onEdgesChange: (changes) =>
    set((state) => ({
      edges: applyEdgeChanges(changes, state.edges),
    })),

  onConnect: (connection) =>
    set((state) => ({
      edges: addEdge(
        { ...connection, id: `e-${uuidv4()}`, animated: true },
        state.edges
      ),
    })),

  addNode: (type, position) => {
    const id = `node-${uuidv4()}`;
    const defaults = getNodeDefaults(type);
    const newNode = {
      id,
      type,
      position,
      data: { ...defaults },
    };
    set((state) => ({
      nodes: [...state.nodes, newNode],
      selectedNodeId: id,
    }));
    return id;
  },

  updateNodeData: (nodeId, updates) =>
    set((state) => ({
      nodes: state.nodes.map((node) =>
        node.id === nodeId
          ? { ...node, data: { ...node.data, ...updates } }
          : node
      ),
    })),

  deleteNode: (nodeId) =>
    set((state) => ({
      nodes: state.nodes.filter((n) => n.id !== nodeId),
      edges: state.edges.filter(
        (e) => e.source !== nodeId && e.target !== nodeId
      ),
      selectedNodeId:
        state.selectedNodeId === nodeId ? null : state.selectedNodeId,
    })),

  deleteEdge: (edgeId) =>
    set((state) => ({
      edges: state.edges.filter((e) => e.id !== edgeId),
    })),

  clearCanvas: () =>
    set({
      nodes: [],
      edges: [],
      selectedNodeId: null,
      simulationLog: [],
      simulationStatus: "idle",
    }),

  // ─── Selection ──────────────────────────────────────────────────────────────
  selectedNodeId: null,

  setSelectedNode: (nodeId) => set({ selectedNodeId: nodeId }),

  getSelectedNode: () => {
    const { nodes, selectedNodeId } = get();
    return nodes.find((n) => n.id === selectedNodeId) || null;
  },

  // ─── Simulation ─────────────────────────────────────────────────────────────
  simulationStatus: "idle", // idle | running | completed | error
  simulationLog: [],
  simulationWarnings: [],
  simulationError: null,
  activeSimulationNodeId: null,

  setSimulationState: (state) => set(state),

  resetSimulation: () =>
    set({
      simulationStatus: "idle",
      simulationLog: [],
      simulationWarnings: [],
      simulationError: null,
      activeSimulationNodeId: null,
    }),

  // ─── Serialization ─────────────────────────────────────────────────────────
  serializeWorkflow: () => {
    const { workflowId, workflowName, nodes, edges } = get();
    return {
      id: workflowId,
      name: workflowName,
      nodes: nodes.map((n) => ({
        id: n.id,
        type: n.type,
        position: n.position,
        data: n.data,
      })),
      edges: edges.map((e) => ({
        id: e.id,
        source: e.source,
        target: e.target,
        sourceHandle: e.sourceHandle || null,
        targetHandle: e.targetHandle || null,
      })),
    };
  },

  loadFromSerialized: (workflow) =>
    set({
      workflowId: workflow.id,
      workflowName: workflow.name,
      nodes: workflow.nodes || [],
      edges: (workflow.edges || []).map((e) => ({ ...e, animated: true })),
      selectedNodeId: null,
      simulationLog: [],
      simulationStatus: "idle",
    }),
}));

// ─── Node Defaults ──────────────────────────────────────────────────────────

function getNodeDefaults(type) {
  switch (type) {
    case "startNode":
      return { title: "Start", metadata: [] };
    case "taskNode":
      return {
        title: "",
        description: "",
        assignee: "",
        dueDate: "",
        customFields: [],
      };
    case "approvalNode":
      return { title: "", approverRole: "Manager", autoApproveThreshold: 0 };
    case "automatedNode":
      return { title: "", actionId: "", actionParams: {} };
    case "endNode":
      return { endMessage: "", summaryFlag: false };
    default:
      return {};
  }
}

export default useWorkflowStore;
