/**
 * EndNode — Workflow completion point
 * Red themed circular node with single input handle.
 */

import { memo } from "react";
import { Handle, Position } from "@xyflow/react";

function EndNode({ data, selected }) {
  return (
    <div className={`custom-node end-node ${selected ? "selected" : ""}`}>
      <Handle
        type="target"
        position={Position.Top}
        className="handle handle-target"
      />
      <div className="node-icon">⏹</div>
      <div className="node-content">
        <div className="node-label">End</div>
        <div className="node-type-badge">End</div>
        {data.endMessage && (
          <div className="node-meta">{data.endMessage}</div>
        )}
      </div>
    </div>
  );
}

export default memo(EndNode);
