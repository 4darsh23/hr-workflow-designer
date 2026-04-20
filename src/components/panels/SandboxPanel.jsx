/**
 * SandboxPanel — Workflow test/simulation panel.
 * Serializes the workflow, sends to mock /simulate API,
 * and displays a step-by-step execution log timeline.
 */

import { useCallback } from "react";
import useWorkflowStore from "../../store/workflowStore";
import { useMockApi } from "../../hooks/useMockApi";
import { simulateWorkflow } from "../../mock/api";
import { validateWorkflow } from "../../utils/validation";

export default function SandboxPanel({ isOpen, onClose }) {
  const nodes = useWorkflowStore((s) => s.nodes);
  const edges = useWorkflowStore((s) => s.edges);
  const simulationLog = useWorkflowStore((s) => s.simulationLog);
  const simulationStatus = useWorkflowStore((s) => s.simulationStatus);
  const simulationWarnings = useWorkflowStore((s) => s.simulationWarnings);
  const simulationError = useWorkflowStore((s) => s.simulationError);
  const setSimulationState = useWorkflowStore((s) => s.setSimulationState);
  const resetSimulation = useWorkflowStore((s) => s.resetSimulation);
  const serializeWorkflow = useWorkflowStore((s) => s.serializeWorkflow);

  const { loading, execute: runSimulate } = useMockApi(simulateWorkflow);

  const handleRunSimulation = useCallback(async () => {
    // Validate first
    const validation = validateWorkflow(nodes, edges);
    if (!validation.isValid) {
      setSimulationState({
        simulationStatus: "error",
        simulationError: validation.errors.join(" "),
        simulationWarnings: validation.warnings,
        simulationLog: [],
      });
      return;
    }

    setSimulationState({
      simulationStatus: "running",
      simulationLog: [],
      simulationWarnings: validation.warnings,
      simulationError: null,
    });

    const workflow = serializeWorkflow();
    const result = await runSimulate(workflow);

    if (result?.success) {
      // Animate step by step
      const log = result.log || [];
      for (let i = 0; i < log.length; i++) {
        await new Promise((r) => setTimeout(r, 600));
        setSimulationState({
          simulationLog: log.slice(0, i + 1),
          activeSimulationNodeId: log[i].nodeId,
        });
      }
      setSimulationState({
        simulationStatus: "completed",
        simulationWarnings: [
          ...validation.warnings,
          ...(result.warnings || []),
        ],
        activeSimulationNodeId: null,
      });
    } else {
      setSimulationState({
        simulationStatus: "error",
        simulationError: result?.error || "Simulation failed",
      });
    }
  }, [nodes, edges, serializeWorkflow, runSimulate, setSimulationState]);

  if (!isOpen) return null;

  const getStatusIcon = (step) => {
    switch (step.status) {
      case "completed":
        return "✅";
      case "approved":
        return "👍";
      case "rejected":
        return "👎";
      case "skipped":
        return "⏭️";
      default:
        return "⏳";
    }
  };

  const getStatusClass = (step) => {
    switch (step.status) {
      case "completed":
        return "step-completed";
      case "approved":
        return "step-approved";
      case "rejected":
        return "step-rejected";
      default:
        return "step-pending";
    }
  };

  return (
    <div className="sandbox-panel">
      <div className="sandbox-header">
        <h3>🧪 Workflow Sandbox</h3>
        <div className="sandbox-actions">
          <button
            className="btn btn-primary"
            onClick={handleRunSimulation}
            disabled={loading || simulationStatus === "running"}
          >
            {loading || simulationStatus === "running"
              ? "⏳ Running..."
              : "▶ Run Simulation"}
          </button>
          <button
            className="btn btn-ghost"
            onClick={resetSimulation}
            disabled={simulationStatus === "running"}
          >
            ↻ Reset
          </button>
          <button className="btn-close" onClick={onClose}>
            ×
          </button>
        </div>
      </div>

      <div className="sandbox-body">
        {simulationError && (
          <div className="sandbox-error">
            <span>❌</span>
            <span>{simulationError}</span>
          </div>
        )}

        {simulationWarnings.length > 0 && (
          <div className="sandbox-warnings">
            {simulationWarnings.map((w, i) => (
              <div key={i} className="sandbox-warning">
                ⚠️ {w}
              </div>
            ))}
          </div>
        )}

        {simulationLog.length > 0 && (
          <div className="simulation-timeline">
            {simulationLog.map((step, index) => (
              <div
                key={index}
                className={`timeline-step ${getStatusClass(step)}`}
              >
                <div className="timeline-connector">
                  <div className="timeline-dot">{getStatusIcon(step)}</div>
                  {index < simulationLog.length - 1 && (
                    <div className="timeline-line" />
                  )}
                </div>
                <div className="timeline-content">
                  <div className="timeline-header">
                    <span className="timeline-label">{step.label}</span>
                    <span className={`timeline-status status-${step.status}`}>
                      {step.status}
                    </span>
                  </div>
                  <p className="timeline-message">
                    {step.result?.message || "Processing..."}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {simulationStatus === "idle" && simulationLog.length === 0 && (
          <div className="sandbox-empty">
            <p>Click "Run Simulation" to test your workflow</p>
          </div>
        )}

        {simulationStatus === "completed" && (
          <div className="sandbox-complete">
            ✅ Simulation completed — {simulationLog.length} steps executed
          </div>
        )}
      </div>
    </div>
  );
}
