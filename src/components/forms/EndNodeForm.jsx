/**
 * EndNodeForm — Configuration form for the End Node.
 * Fields: end message, summary flag (boolean toggle).
 */

export default function EndNodeForm({ data, onChange }) {
  return (
    <div className="node-form">
      <div className="form-group">
        <label className="form-label">End Message</label>
        <textarea
          className="form-textarea"
          placeholder="e.g., Onboarding completed successfully!"
          rows={3}
          value={data.endMessage || ""}
          onChange={(e) => onChange({ endMessage: e.target.value })}
        />
      </div>

      <div className="form-group">
        <label className="form-label toggle-label">
          <input
            type="checkbox"
            className="form-checkbox"
            checked={data.summaryFlag || false}
            onChange={(e) => onChange({ summaryFlag: e.target.checked })}
          />
          <span>Show Summary</span>
        </label>
        <span className="form-hint">
          Display a summary of all completed steps at the end
        </span>
      </div>
    </div>
  );
}
