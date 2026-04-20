/**
 * Toolbar — Top bar with workflow name, save/load/clear/export/import actions.
 */

import { useState, useRef } from "react";
import useWorkflowStore from "../../store/workflowStore";
import { useMockApi } from "../../hooks/useMockApi";
import { saveWorkflow, listWorkflows, loadWorkflow } from "../../mock/api";

export default function Toolbar({ onToggleSandbox, sandboxOpen }) {
  const workflowName = useWorkflowStore((s) => s.workflowName);
  const setWorkflowName = useWorkflowStore((s) => s.setWorkflowName);
  const serializeWorkflow = useWorkflowStore((s) => s.serializeWorkflow);
  const loadFromSerialized = useWorkflowStore((s) => s.loadFromSerialized);
  const clearCanvas = useWorkflowStore((s) => s.clearCanvas);
  const nodes = useWorkflowStore((s) => s.nodes);

  const [showLoadModal, setShowLoadModal] = useState(false);
  const [savedWorkflows, setSavedWorkflows] = useState([]);
  const fileInputRef = useRef(null);

  const { loading: saving, execute: executeSave } = useMockApi(saveWorkflow);
  const { loading: loadingList, execute: executeList } =
    useMockApi(listWorkflows);
  const { execute: executeLoad } = useMockApi(loadWorkflow);

  const handleSave = async () => {
    const workflow = serializeWorkflow();
    const result = await executeSave(workflow);
    if (result?.success) {
      alert("✅ Workflow saved successfully!");
    }
  };

  const handleShowLoad = async () => {
    const result = await executeList();
    if (result?.success) {
      setSavedWorkflows(result.data || []);
      setShowLoadModal(true);
    }
  };

  const handleLoad = async (id) => {
    const result = await executeLoad(id);
    if (result?.success) {
      loadFromSerialized(result.data);
      setShowLoadModal(false);
    }
  };

  const handleClear = () => {
    if (
      nodes.length === 0 ||
      window.confirm("Clear canvas? This cannot be undone.")
    ) {
      clearCanvas();
    }
  };

  // Export workflow as JSON file
  const handleExport = () => {
    const workflow = serializeWorkflow();
    const blob = new Blob([JSON.stringify(workflow, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${workflowName.replace(/\s+/g, "_")}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Import workflow from JSON file
  const handleImport = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const workflow = JSON.parse(event.target.result);
        loadFromSerialized(workflow);
      } catch {
        alert("Invalid workflow file.");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  return (
    <>
      <div className="toolbar">
        <div className="toolbar-left">
          <div className="toolbar-brand">
            <span className="brand-icon">⚙️</span>
            <span className="brand-text">HR Workflow Designer</span>
          </div>
          <div className="toolbar-divider" />
          <input
            type="text"
            className="toolbar-name-input"
            value={workflowName}
            onChange={(e) => setWorkflowName(e.target.value)}
            placeholder="Workflow name..."
          />
        </div>

        <div className="toolbar-right">
          <button
            className="btn btn-toolbar"
            onClick={handleSave}
            disabled={saving}
          >
            {saving ? "⏳" : "💾"} Save
          </button>
          <button
            className="btn btn-toolbar"
            onClick={handleShowLoad}
            disabled={loadingList}
          >
            📂 Load
          </button>
          <button className="btn btn-toolbar" onClick={handleExport}>
            📤 Export
          </button>
          <button
            className="btn btn-toolbar"
            onClick={() => fileInputRef.current?.click()}
          >
            📥 Import
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json"
            style={{ display: "none" }}
            onChange={handleImport}
          />
          <div className="toolbar-divider" />
          <button
            className={`btn btn-toolbar ${sandboxOpen ? "btn-active" : ""}`}
            onClick={onToggleSandbox}
          >
            🧪 Sandbox
          </button>
          <button className="btn btn-toolbar btn-danger-outline" onClick={handleClear}>
            🗑️ Clear
          </button>
        </div>
      </div>

      {/* Load Modal */}
      {showLoadModal && (
        <div className="modal-overlay" onClick={() => setShowLoadModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Load Workflow</h3>
              <button
                className="btn-close"
                onClick={() => setShowLoadModal(false)}
              >
                ×
              </button>
            </div>
            <div className="modal-body">
              {savedWorkflows.length === 0 ? (
                <p className="modal-empty">No saved workflows found.</p>
              ) : (
                <div className="workflow-list">
                  {savedWorkflows.map((w) => (
                    <div
                      key={w.id}
                      className="workflow-list-item"
                      onClick={() => handleLoad(w.id)}
                    >
                      <div className="wl-name">{w.name}</div>
                      <div className="wl-meta">
                        {w.nodeCount} nodes · Last updated:{" "}
                        {new Date(w.updatedAt).toLocaleDateString()}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
