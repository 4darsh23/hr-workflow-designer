# HR Workflow Designer Module

A functional prototype of an **HR Workflow Designer** built with **React** and **React Flow**. HR admins can visually create, configure, and test internal workflows such as onboarding, leave approval, or document verification.

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## 🏗️ Architecture

```
src/
├── components/
│   ├── nodes/              # Custom React Flow node components
│   │   ├── StartNode.jsx   # Workflow entry point (green)
│   │   ├── TaskNode.jsx    # Human task step (blue)
│   │   ├── ApprovalNode.jsx # Manager approval with dual outputs (amber)
│   │   ├── AutomatedNode.jsx # System action (purple)
│   │   ├── EndNode.jsx     # Workflow completion (red)
│   │   └── index.js        # Node type registry & palette config
│   ├── forms/              # Dynamic configuration forms per node type
│   │   ├── StartNodeForm.jsx
│   │   ├── TaskNodeForm.jsx
│   │   ├── ApprovalNodeForm.jsx
│   │   ├── AutomatedNodeForm.jsx
│   │   ├── EndNodeForm.jsx
│   │   └── KeyValueEditor.jsx  # Reusable key-value pair editor
│   └── panels/             # Major UI panels
│       ├── NodePalette.jsx  # Left sidebar — draggable node types
│       ├── ConfigPanel.jsx  # Right panel — node configuration
│       ├── SandboxPanel.jsx # Bottom panel — simulation timeline
│       └── Toolbar.jsx      # Top bar — save/load/export/import/clear
├── hooks/
│   └── useMockApi.js       # Reusable hook for mock API calls
├── mock/
│   └── api.js              # Mock API layer (localStorage + simulation)
├── store/
│   └── workflowStore.js    # Zustand state management
├── utils/
│   └── validation.js       # Graph validation (cycles, connectivity)
├── App.jsx                 # Main app with 3-panel layout
├── App.css                 # Complete dark-theme styling
└── main.jsx                # Entry point
```

### Key Design Decisions

| Decision | Rationale |
|----------|-----------|
| **Zustand** for state | Lightweight, no boilerplate, excellent React Flow integration via selectors |
| **Vanilla CSS** | Zero build overhead, full control, no utility class coupling |
| **Separated forms** | Each node type has its own form component — easy to extend with new types |
| **Mock API as async functions** | Simulates real API behavior (delays, error states) without external deps |
| **Node type registry** | `index.js` maps types to components + metadata in one place — single source of truth |
| **KeyValueEditor** | Reusable component shared by Start (metadata) and Task (custom fields) nodes |

### Separation of Concerns

- **Canvas logic** → `App.jsx` (drag/drop, React Flow wiring, layout)
- **Node logic** → `components/nodes/` (rendering, handles, visual state)
- **Form logic** → `components/forms/` (configuration UI, validation feedback)
- **API logic** → `mock/api.js` (persistence, simulation engine)
- **State** → `store/workflowStore.js` (single Zustand store, clean selectors)

## ✨ Features Implemented

### Core Requirements
- ✅ **5 Custom Node Types** — Start, Task, Approval, Automated, End
- ✅ **Drag-and-drop** from sidebar palette onto canvas
- ✅ **Edge connections** between nodes
- ✅ **Node selection & editing** via right-side config panel
- ✅ **Delete nodes/edges** via panel button or keyboard (Backspace/Delete)
- ✅ **Auto-validation** — checks for Start/End nodes, connectivity, cycles

### Node Configuration Forms
- ✅ **Start Node** — title, metadata key-value pairs
- ✅ **Task Node** — title (required), description, assignee, due date, custom fields
- ✅ **Approval Node** — title, approver role (select), auto-approve threshold
- ✅ **Automated Node** — title, action from mock API list, dynamic parameters
- ✅ **End Node** — end message, summary flag toggle

### Mock API Layer
- ✅ `GET /automations` — returns available automated actions with param definitions
- ✅ `POST /simulate` — accepts workflow JSON, returns step-by-step execution log
- ✅ Save/Load workflows to localStorage

### Sandbox / Simulation
- ✅ Serializes workflow graph and sends to mock simulate API
- ✅ Step-by-step execution log with timeline UI
- ✅ Validates structure before running (missing nodes, cycles, disconnected nodes)
- ✅ Animated node highlighting during simulation
- ✅ Approval nodes randomly branch (70/30 approved/rejected)

### Bonus Features
- ✅ **Export/Import** workflow as JSON file
- ✅ **MiniMap** with color-coded nodes
- ✅ **Zoom controls**

## 🔮 What I Would Add With More Time

- **Undo/Redo** — track state history with Zustand middleware
- **Auto-layout** — use dagre or elkjs for automatic graph layout
- **Workflow templates** — pre-built onboarding, leave approval, etc.
- **Validation errors on nodes** — visual red borders on invalid nodes
- **Node version history** — track changes per node over time
- **TypeScript** — add type safety for node data interfaces
- **Unit tests** — Jest + React Testing Library for forms and store logic

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| [Vite](https://vitejs.dev/) | Build tool & dev server |
| [React 19](https://react.dev/) | UI framework |
| [@xyflow/react](https://reactflow.dev/) | Workflow canvas (React Flow v12) |
| [Zustand](https://zustand-demo.pmnd.rs/) | State management |
| [uuid](https://www.npmjs.com/package/uuid) | Unique ID generation |

## 📝 Assumptions

1. No authentication or backend persistence required — localStorage is sufficient
2. Approval node simulation uses random 70/30 probability for approved/rejected
3. The automated actions list is hardcoded in the mock API (5 common HR actions)
4. Focus is on architectural clarity and working functionality over pixel-perfect UI
5. Dark theme chosen to match the enterprise reference design provided
