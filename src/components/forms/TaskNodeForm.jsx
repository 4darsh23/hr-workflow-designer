/**
 * TaskNodeForm — Configuration form for the Task Node.
 * Fields: title (required), description, assignee, due date, custom fields.
 */

import KeyValueEditor from "./KeyValueEditor";

export default function TaskNodeForm({ data, onChange }) {
  return (
    <div className="node-form">
      <div className="form-group">
        <label className="form-label">
          Title <span className="required">*</span>
        </label>
        <input
          type="text"
          className="form-input"
          placeholder="e.g., Collect Employee Documents"
          value={data.title || ""}
          onChange={(e) => onChange({ title: e.target.value })}
        />
        {!data.title && (
          <span className="form-error">Title is required</span>
        )}
      </div>

      <div className="form-group">
        <label className="form-label">Description</label>
        <textarea
          className="form-textarea"
          placeholder="Describe this task..."
          rows={3}
          value={data.description || ""}
          onChange={(e) => onChange({ description: e.target.value })}
        />
      </div>

      <div className="form-group">
        <label className="form-label">Assignee</label>
        <input
          type="text"
          className="form-input"
          placeholder="e.g., HR Manager"
          value={data.assignee || ""}
          onChange={(e) => onChange({ assignee: e.target.value })}
        />
      </div>

      <div className="form-group">
        <label className="form-label">Due Date</label>
        <input
          type="date"
          className="form-input"
          value={data.dueDate || ""}
          onChange={(e) => onChange({ dueDate: e.target.value })}
        />
      </div>

      <KeyValueEditor
        label="Custom Fields"
        pairs={data.customFields || []}
        onChange={(customFields) => onChange({ customFields })}
      />
    </div>
  );
}
