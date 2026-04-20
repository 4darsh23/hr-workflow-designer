/**
 * StartNodeForm — Configuration form for the Start Node.
 * Fields: title, optional metadata key-value pairs.
 */

import KeyValueEditor from "./KeyValueEditor";

export default function StartNodeForm({ data, onChange }) {
  return (
    <div className="node-form">
      <div className="form-group">
        <label className="form-label">Start Title</label>
        <input
          type="text"
          className="form-input"
          placeholder="e.g., Employee Onboarding"
          value={data.title || ""}
          onChange={(e) => onChange({ title: e.target.value })}
        />
      </div>

      <KeyValueEditor
        label="Metadata"
        pairs={data.metadata || []}
        onChange={(metadata) => onChange({ metadata })}
      />
    </div>
  );
}
