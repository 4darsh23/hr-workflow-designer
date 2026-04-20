/**
 * AutomatedNode — System-triggered automated action
 * Purple themed with lightning icon.
 */

import { memo } from "react";
import { Handle, Position } from "@xyflow/react";

function AutomatedNode({ data, selected }) {
  return (
    <div className={`custom-node automated-node ${selected ? "selected" : ""}`}>
      <Handle
        type="target"
        position={Position.Top}
        className="handle handle-target"
      />
      <div className="node-icon">⚡</div>
      <div className="node-content">
        <div className="node-label">{data.title || "Automated Step"}</div>
        <div className="node-type-badge">Automated</div>
        {data.actionId && (
          <div className="node-meta">🔧 {data.actionId}</div>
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

export default memo(AutomatedNode);
