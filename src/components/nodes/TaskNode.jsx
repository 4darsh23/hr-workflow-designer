/**
 * TaskNode — Human task step
 * Blue-themed rectangular node.
 */

import { memo } from "react";
import { Handle, Position } from "@xyflow/react";

function TaskNode({ data, selected }) {
  return (
    <div className={`custom-node task-node ${selected ? "selected" : ""}`}>
      <Handle
        type="target"
        position={Position.Top}
        className="handle handle-target"
      />
      <div className="node-icon">📋</div>
      <div className="node-content">
        <div className="node-label">{data.title || "Task"}</div>
        <div className="node-type-badge">Task</div>
        {data.assignee && (
          <div className="node-meta">👤 {data.assignee}</div>
        )}
      </div>
      <Handle
        type="source"
        position={Position.Bottom}
        className="handle handle-source"
      />
    </div>
  );
}

export default memo(TaskNode);
