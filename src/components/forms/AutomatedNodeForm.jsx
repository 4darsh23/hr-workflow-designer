/**
 * AutomatedNodeForm — Configuration form for the Automated Step Node.
 * Fields: title, action selection (from mock API), dynamic action parameters.
 */

import { useEffect } from "react";
import { useMockApi } from "../../hooks/useMockApi";
import { getAutomations } from "../../mock/api";

export default function AutomatedNodeForm({ data, onChange }) {
  const { data: automationsResult, execute: fetchAutomations, loading } =
    useMockApi(getAutomations);

  useEffect(() => {
    fetchAutomations();
  }, [fetchAutomations]);

  const automations = automationsResult?.data || [];
  const selectedAction = automations.find((a) => a.id === data.actionId);

  const handleActionChange = (actionId) => {
    const action = automations.find((a) => a.id === actionId);
    const params = {};
    if (action) {
      for (const p of action.params) {
        params[p] = data.actionParams?.[p] || "";
      }
    }
    onChange({ actionId, actionParams: params });
  };

  const handleParamChange = (paramKey, value) => {
    onChange({
      actionParams: { ...data.actionParams, [paramKey]: value },
    });
  };

  return (
    <div className="node-form">
      <div className="form-group">
        <label className="form-label">Title</label>
        <input
          type="text"
          className="form-input"
          placeholder="e.g., Send Welcome Email"
          value={data.title || ""}
          onChange={(e) => onChange({ title: e.target.value })}
        />
      </div>

      <div className="form-group">
        <label className="form-label">Action</label>
        {loading ? (
          <div className="form-loading">Loading actions...</div>
        ) : (
          <select
            className="form-select"
            value={data.actionId || ""}
            onChange={(e) => handleActionChange(e.target.value)}
          >
            <option value="">Select an action...</option>
            {automations.map((action) => (
              <option key={action.id} value={action.id}>
                {action.label}
              </option>
            ))}
          </select>
        )}
      </div>

      {selectedAction && (
        <div className="form-group">
          <label className="form-label">Parameters</label>
          <div className="param-fields">
            {selectedAction.params.map((param) => (
              <div key={param} className="form-group">
                <label className="form-label form-label-sm">{param}</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder={`Enter ${param}...`}
                  value={data.actionParams?.[param] || ""}
                  onChange={(e) => handleParamChange(param, e.target.value)}
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
