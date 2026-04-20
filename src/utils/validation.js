/**
 * Validation Utilities
 * Validates workflow graph structure before simulation.
 */

/**
 * Validate the workflow graph and return an array of error/warning messages.
 */
export function validateWorkflow(nodes, edges) {
  const errors = [];
  const warnings = [];

  // 1. Must have at least one Start node
  const startNodes = nodes.filter((n) => n.type === "startNode");
  if (startNodes.length === 0) {
    errors.push("Workflow must have a Start node.");
  } else if (startNodes.length > 1) {
    warnings.push("Workflow has multiple Start nodes. Only the first will be used.");
  }

  // 2. Must have at least one End node
  const endNodes = nodes.filter((n) => n.type === "endNode");
  if (endNodes.length === 0) {
    errors.push("Workflow must have an End node.");
  }

  // 3. Check for disconnected nodes
  const connectedNodeIds = new Set();
  for (const edge of edges) {
    connectedNodeIds.add(edge.source);
    connectedNodeIds.add(edge.target);
  }
  const disconnected = nodes.filter(
    (n) => !connectedNodeIds.has(n.id) && nodes.length > 1
  );
  if (disconnected.length > 0) {
    warnings.push(
      `${disconnected.length} node(s) are not connected: ${disconnected.map((n) => n.data?.title || n.type).join(", ")}`
    );
  }

  // 4. Check for cycles (simple DFS)
  const hasCycle = detectCycle(nodes, edges);
  if (hasCycle) {
    errors.push("Workflow contains a cycle, which may cause infinite loops.");
  }

  // 5. Start node should not have incoming edges
  for (const startNode of startNodes) {
    const incoming = edges.filter((e) => e.target === startNode.id);
    if (incoming.length > 0) {
      warnings.push("Start node should not have incoming connections.");
    }
  }

  // 6. End node should not have outgoing edges
  for (const endNode of endNodes) {
    const outgoing = edges.filter((e) => e.source === endNode.id);
    if (outgoing.length > 0) {
      warnings.push("End node should not have outgoing connections.");
    }
  }

  return { errors, warnings, isValid: errors.length === 0 };
}

/**
 * Detect cycles in the directed graph using DFS.
 */
function detectCycle(nodes, edges) {
  const adjacency = {};
  for (const edge of edges) {
    if (!adjacency[edge.source]) adjacency[edge.source] = [];
    adjacency[edge.source].push(edge.target);
  }

  const WHITE = 0, GRAY = 1, BLACK = 2;
  const colors = {};
  for (const node of nodes) {
    colors[node.id] = WHITE;
  }

  function dfs(nodeId) {
    colors[nodeId] = GRAY;
    const neighbors = adjacency[nodeId] || [];
    for (const neighbor of neighbors) {
      if (colors[neighbor] === GRAY) return true; // Back edge = cycle
      if (colors[neighbor] === WHITE && dfs(neighbor)) return true;
    }
    colors[nodeId] = BLACK;
    return false;
  }

  for (const node of nodes) {
    if (colors[node.id] === WHITE) {
      if (dfs(node.id)) return true;
    }
  }
  return false;
}
