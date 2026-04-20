/**
 * Mock API Layer
 * Simulates backend endpoints for the HR Workflow Designer.
 * Uses localStorage for persistence and artificial delays for realism.
 */

const DELAY_MS = 400;

const delay = (ms = DELAY_MS) => new Promise((resolve) => setTimeout(resolve, ms));

// ─── Mock Automated Actions ─────────────────────────────────────────────────

const AUTOMATED_ACTIONS = [
  {
    id: "send_email",
    label: "Send Email",
    params: ["to", "subject"],
  },
  {
    id: "generate_doc",
    label: "Generate Document",
    params: ["template", "recipient"],
  },
  {
    id: "send_slack",
    label: "Send Slack Notification",
    params: ["channel", "message"],
  },
  {
    id: "update_hris",
    label: "Update HRIS Record",
    params: ["employeeId", "field"],
  },
  {
    id: "schedule_meeting",
    label: "Schedule Meeting",
    params: ["attendees", "duration"],
  },
];

/**
 * GET /automations
 * Returns the list of available automated actions.
 */
export async function getAutomations() {
  await delay();
  return { success: true, data: AUTOMATED_ACTIONS };
}

// ─── Workflow Persistence ────────────────────────────────────────────────────

const STORAGE_KEY = "hr_workflows";

function getStoredWorkflows() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function setStoredWorkflows(workflows) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(workflows));
}

/**
 * Save a workflow to localStorage.
 */
export async function saveWorkflow(workflow) {
  await delay();
  const workflows = getStoredWorkflows();
  const index = workflows.findIndex((w) => w.id === workflow.id);

  const record = {
    ...workflow,
    updatedAt: new Date().toISOString(),
  };

  if (index >= 0) {
    workflows[index] = record;
  } else {
    record.createdAt = new Date().toISOString();
    workflows.push(record);
  }

  setStoredWorkflows(workflows);
  return { success: true, data: record };
}

/**
 * Load a specific workflow by ID.
 */
export async function loadWorkflow(id) {
  await delay();
  const workflows = getStoredWorkflows();
  const workflow = workflows.find((w) => w.id === id);
  if (!workflow) {
    return { success: false, error: "Workflow not found" };
  }
  return { success: true, data: workflow };
}

/**
 * List all saved workflows.
 */
export async function listWorkflows() {
  await delay();
  const workflows = getStoredWorkflows();
  return {
    success: true,
    data: workflows.map((w) => ({
      id: w.id,
      name: w.name,
      createdAt: w.createdAt,
      updatedAt: w.updatedAt,
      nodeCount: w.nodes?.length || 0,
    })),
  };
}

/**
 * Delete a workflow by ID.
 */
export async function deleteWorkflow(id) {
  await delay();
  const workflows = getStoredWorkflows();
  const filtered = workflows.filter((w) => w.id !== id);
  setStoredWorkflows(filtered);
  return { success: true };
}

// ─── Workflow Simulation ─────────────────────────────────────────────────────

/**
 * POST /simulate
 * Accepts a serialized workflow and returns a step-by-step execution log.
 */
export async function simulateWorkflow(workflow) {
  await delay(200);

  const { nodes, edges } = workflow;

  // Build adjacency map
  const adjacency = {};
  for (const edge of edges) {
    if (!adjacency[edge.source]) adjacency[edge.source] = [];
    adjacency[edge.source].push({
      target: edge.target,
      sourceHandle: edge.sourceHandle,
    });
  }

  // Find Start node
  const startNode = nodes.find((n) => n.type === "startNode");
  if (!startNode) {
    return {
      success: false,
      error: "No Start Node found in workflow.",
      log: [],
    };
  }

  // Check for End node
  const endNode = nodes.find((n) => n.type === "endNode");
  if (!endNode) {
    return {
      success: false,
      error: "No End Node found in workflow.",
      log: [],
    };
  }

  // BFS traversal to simulate step-by-step
  const visited = new Set();
  const queue = [startNode.id];
  const log = [];
  const nodeMap = Object.fromEntries(nodes.map((n) => [n.id, n]));

  while (queue.length > 0) {
    const currentId = queue.shift();
    if (visited.has(currentId)) continue;
    visited.add(currentId);

    const node = nodeMap[currentId];
    if (!node) continue;

    const stepResult = simulateNode(node);
    log.push(stepResult);

    // Determine next nodes
    const outgoing = adjacency[currentId] || [];

    if (node.type === "approvalNode") {
      // Approval nodes branch: pick approved or rejected path
      const approved = stepResult.result.status === "approved";
      const handle = approved ? "approved" : "rejected";
      const nextEdges = outgoing.filter(
        (e) => e.sourceHandle === handle || (!e.sourceHandle && approved)
      );
      for (const e of nextEdges) {
        if (!visited.has(e.target)) queue.push(e.target);
      }
      // If no matching handle edge, try all outgoing
      if (nextEdges.length === 0) {
        for (const e of outgoing) {
          if (!visited.has(e.target)) queue.push(e.target);
        }
      }
    } else {
      for (const e of outgoing) {
        if (!visited.has(e.target)) queue.push(e.target);
      }
    }
  }

  // Check for unvisited nodes
  const unvisited = nodes.filter((n) => !visited.has(n.id));
  const warnings = unvisited.length
    ? [`${unvisited.length} node(s) were not reachable from the Start node.`]
    : [];

  return { success: true, log, warnings };
}

/**
 * Simulate a single node and return execution result.
 */
function simulateNode(node) {
  const data = node.data || {};
  const base = {
    nodeId: node.id,
    nodeType: node.type,
    label: data.label || data.title || node.type,
    timestamp: new Date().toISOString(),
  };

  switch (node.type) {
    case "startNode":
      return {
        ...base,
        status: "completed",
        result: { message: `Workflow "${data.title || "Untitled"}" started.` },
      };

    case "taskNode":
      return {
        ...base,
        status: "completed",
        result: {
          message: `Task "${data.title || "Untitled"}" assigned to ${data.assignee || "unassigned"}.`,
          assignee: data.assignee || "unassigned",
          dueDate: data.dueDate || null,
        },
      };

    case "approvalNode": {
      const approved = Math.random() > 0.3; // 70% approval rate
      return {
        ...base,
        status: approved ? "approved" : "rejected",
        result: {
          status: approved ? "approved" : "rejected",
          approver: data.approverRole || "Manager",
          message: approved
            ? `Approved by ${data.approverRole || "Manager"}.`
            : `Rejected by ${data.approverRole || "Manager"}.`,
        },
      };
    }

    case "automatedNode":
      return {
        ...base,
        status: "completed",
        result: {
          message: `Automated action "${data.actionId || "unknown"}" executed successfully.`,
          action: data.actionId,
          params: data.actionParams || {},
        },
      };

    case "endNode":
      return {
        ...base,
        status: "completed",
        result: {
          message: data.endMessage || "Workflow completed.",
          showSummary: data.summaryFlag || false,
        },
      };

    default:
      return {
        ...base,
        status: "skipped",
        result: { message: "Unknown node type." },
      };
  }
}
