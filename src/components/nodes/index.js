/**
 * Node type registry — maps type keys to components.
 */

import StartNode from "./StartNode";
import TaskNode from "./TaskNode";
import ApprovalNode from "./ApprovalNode";
import AutomatedNode from "./AutomatedNode";
import EndNode from "./EndNode";

export const nodeTypes = {
  startNode: StartNode,
  taskNode: TaskNode,
  approvalNode: ApprovalNode,
  automatedNode: AutomatedNode,
  endNode: EndNode,
};

/**
 * Node type metadata for the palette sidebar.
 */
export const NODE_TYPE_CONFIG = [
  {
    type: "startNode",
    label: "Start",
    icon: "▶",
    color: "#22c55e",
    description: "Workflow entry point",
  },
  {
    type: "taskNode",
    label: "Task",
    icon: "📋",
    color: "#3b82f6",
    description: "Human task step",
  },
  {
    type: "approvalNode",
    label: "Approval",
    icon: "✅",
    color: "#f59e0b",
    description: "Manager/HR approval",
  },
  {
    type: "automatedNode",
    label: "Automated",
    icon: "⚡",
    color: "#a855f7",
    description: "System action",
  },
  {
    type: "endNode",
    label: "End",
    icon: "⏹",
    color: "#ef4444",
    description: "Workflow completion",
  },
];
