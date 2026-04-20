/**
 * ApprovalNodeForm — Configuration form for the Approval Node.
 * Fields: title, approver role (select), auto-approve threshold.
 */

const APPROVER_ROLES = ["Manager", "HRBP", "Director", "VP", "CEO"];

export default function ApprovalNodeForm({ data, onChange }) {
  return (
    <div className="node-form">
      <div className="form-group">
        <label className="form-label">Title</label>
        <input
          type="text"
          className="form-input"
          placeholder="e.g., Manager Approval"
          value={data.title || ""}
          onChange={(e) => onChange({ title: e.target.value })}
        />
      </div>

      <div className="form-group">
        <label className="form-label">Approver Role</label>
        <select
          className="form-select"
          value={data.approverRole || "Manager"}
          onChange={(e) => onChange({ approverRole: e.target.value })}
        >
          {APPROVER_ROLES.map((role) => (
            <option key={role} value={role}>
              {role}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label className="form-label">Auto-Approve Threshold</label>
        <input
          type="number"
          className="form-input"
          placeholder="0"
          min={0}
          value={data.autoApproveThreshold || 0}
          onChange={(e) =>
            onChange({ autoApproveThreshold: parseInt(e.target.value, 10) || 0 })
          }
        />
        <span className="form-hint">
          Auto-approve if amount is below this threshold
        </span>
      </div>
    </div>
  );
}
