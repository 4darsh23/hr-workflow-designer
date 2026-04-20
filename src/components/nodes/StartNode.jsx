/**
 * StartNode — Workflow entry point
 * Green-themed circular node with a single output handle.
 */

import { memo } from "react";
import { Handle, Position } from "@xyflow/react";

function StartNode({ data, selected }) {
  return (
    <div className={`custom-node start-node ${selected ? "selected" : ""}`}>
      <div className="node-icon">▶</div>
      <div className="node-content">
        <div className="node-label">{data.title || "Start"}</div>
        <div className="node-type-badge">Start</div>
      </div>
      <Handle
        type="source"
        position={Position.Bottom}
        className="handle handle-source"
      />
    </div>
  );
}

export default memo(StartNode);
