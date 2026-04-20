/**
 * NodePalette — Left sidebar with draggable node types.
 * Users drag nodes from here onto the React Flow canvas.
 */

import { NODE_TYPE_CONFIG } from "../nodes";

export default function NodePalette() {
  const onDragStart = (event, nodeType) => {
    event.dataTransfer.setData("application/reactflow", nodeType);
    event.dataTransfer.effectAllowed = "move";
  };

  return (
    <div className="node-palette">
      <div className="palette-header">
        <h3>Node Types</h3>
        <p className="palette-hint">Drag nodes onto the canvas</p>
      </div>

      <div className="palette-list">
        {NODE_TYPE_CONFIG.map((config) => (
          <div
            key={config.type}
            className="palette-item"
            draggable
            onDragStart={(e) => onDragStart(e, config.type)}
            style={{ "--node-color": config.color }}
          >
            <div className="palette-item-icon">{config.icon}</div>
            <div className="palette-item-info">
              <span className="palette-item-label">{config.label}</span>
              <span className="palette-item-desc">{config.description}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
