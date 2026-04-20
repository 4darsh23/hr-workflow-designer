/**
 * ApprovalNode — Manager/HR approval step
 * Amber/orange themed with dual output handles (approved/rejected).
 */

import { memo } from "react";
import { Handle, Position } from "@xyflow/react";

function ApprovalNode({ data, selected }) {
  return (
    <div className={`custom-node approval-node ${selected ? "selected" : ""}`}>
      <Handle
        type="target"
        position={Position.Top}
        className="handle handle-target"
      />
      <div className="node-icon">✅</div>
      <div className="node-content">
        <div className="node-label">{data.title || "Approval"}</div>
        <div className="node-type-badge">Approval</div>
        {data.approverRole && (
          <div className="node-meta">🔑 {data.approverRole}</div>
        )}
      </div>
      <div className="approval-handles">
        <Handle
          type="source"
          position={Position.Bottom}
          id="approved"
          className="handle handle-approved"
          style={{ left: "30%" }}
        />
        <Handle
          type="source"
          position={Position.Bottom}
          id="rejected"
          className="handle handle-rejected"
          style={{ left: "70%" }}
        />
      </div>
      <div className="approval-labels">
        <span className="approval-label approved-label">✓</span>
        <span className="approval-label rejected-label">✗</span>
      </div>
    </div>
  );
}

export default memo(ApprovalNode);
