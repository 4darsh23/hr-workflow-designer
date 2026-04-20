/**
 * KeyValueEditor — Reusable component for editing key-value pair lists.
 * Used in Start Node (metadata) and Task Node (custom fields).
 */

import { useCallback } from "react";

export default function KeyValueEditor({ pairs = [], onChange, label = "Fields" }) {
  const handleAdd = useCallback(() => {
    onChange([...pairs, { key: "", value: "" }]);
  }, [pairs, onChange]);

  const handleRemove = useCallback(
    (index) => {
      onChange(pairs.filter((_, i) => i !== index));
    },
    [pairs, onChange]
  );

  const handleChange = useCallback(
    (index, field, value) => {
      const updated = pairs.map((pair, i) =>
        i === index ? { ...pair, [field]: value } : pair
      );
      onChange(updated);
    },
    [pairs, onChange]
  );

  return (
    <div className="kv-editor">
      <div className="kv-header">
        <label className="form-label">{label}</label>
        <button type="button" className="btn-sm btn-ghost" onClick={handleAdd}>
          + Add
        </button>
      </div>
      {pairs.length === 0 && (
        <p className="kv-empty">No {label.toLowerCase()} added</p>
      )}
      {pairs.map((pair, index) => (
        <div key={index} className="kv-row">
          <input
            type="text"
            placeholder="Key"
            value={pair.key}
            onChange={(e) => handleChange(index, "key", e.target.value)}
            className="form-input kv-input"
          />
          <input
            type="text"
            placeholder="Value"
            value={pair.value}
            onChange={(e) => handleChange(index, "value", e.target.value)}
            className="form-input kv-input"
          />
          <button
            type="button"
            className="btn-sm btn-danger"
            onClick={() => handleRemove(index)}
          >
            ×
          </button>
        </div>
      ))}
    </div>
  );
}
