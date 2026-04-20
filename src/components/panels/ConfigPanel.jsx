/**
 * ConfigPanel — Right-side panel for editing the selected node's configuration.
 * Renders a dynamic form based on the node type.
 */

import useWorkflowStore from "../../store/workflowStore";
import { NODE_TYPE_CONFIG } from "../nodes";
import StartNodeForm from "../forms/StartNodeForm";
import TaskNodeForm from "../forms/TaskNodeForm";
import ApprovalNodeForm from "../forms/ApprovalNodeForm";
import AutomatedNodeForm from "../forms/AutomatedNodeForm";
import EndNodeForm from "../forms/EndNodeForm";

const FORM_MAP = {
  startNode: StartNodeForm,
  taskNode: TaskNodeForm,
  approvalNode: ApprovalNodeForm,
  automatedNode: AutomatedNodeForm,
  endNode: EndNodeForm,
};

export default function ConfigPanel() {
  const selectedNodeId = useWorkflowStore((s) => s.selectedNodeId);
  const nodes = useWorkflowStore((s) => s.nodes);
  const updateNodeData = useWorkflowStore((s) => s.updateNodeData);
  const deleteNode = useWorkflowStore((s) => s.deleteNode);
  const setSelectedNode = useWorkflowStore((s) => s.setSelectedNode);

  const selectedNode = nodes.find((n) => n.id === selectedNodeId);

  if (!selectedNode) {
    return (
      <div className="config-panel config-panel-empty">
        <div className="empty-state">
          <div className="empty-icon">🖱️</div>
          <h3>No Node Selected</h3>
          <p>Click on a node in the canvas to configure it</p>
        </div>
      </div>
    );
  }

  const nodeConfig = NODE_TYPE_CONFIG.find(
    (c) => c.type === selectedNode.type
  );
  const FormComponent = FORM_MAP[selectedNode.type];

  const handleChange = (updates) => {
    updateNodeData(selectedNode.id, updates);
  };

  const handleDelete = () => {
    deleteNode(selectedNode.id);
    setSelectedNode(null);
  };

  return (
    <div className="config-panel">
      <div
        className="config-panel-header"
        style={{ "--node-color": nodeConfig?.color || "#666" }}
      >
        <div className="config-header-title">
          <span className="config-header-icon">{nodeConfig?.icon}</span>
          <div>
            <h3>{nodeConfig?.label || "Node"} Configuration</h3>
            <span className="config-node-id">{selectedNode.id}</span>
          </div>
        </div>
        <button
          className="btn-close"
          onClick={() => setSelectedNode(null)}
          title="Close panel"
        >
          ×
        </button>
      </div>

      <div className="config-panel-body">
        {FormComponent && (
          <FormComponent data={selectedNode.data} onChange={handleChange} />
        )}
      </div>

      <div className="config-panel-footer">
        <button className="btn btn-danger" onClick={handleDelete}>
          🗑️ Delete Node
        </button>
      </div>
    </div>
  );
}
