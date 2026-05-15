# Architecture Notes

## System Shape

The system should be designed as a set of coordinated services rather than one monolithic agent. The agent layer plans and acts, but the platform provides memory, permissions, audit logs, and tool boundaries.

The current implementation is a local-first browser prototype. It keeps the same boundaries the production system should use: seeded repositories, an agent runtime, connector draft builders, approval records, and a Postgres schema in `db/schema.sql`.

## Core Components

### Hub Context Store

Stores structured information about each hub:

- location metadata
- operating hours
- spaces and capacity
- team roles and contacts
- vendors and contracts
- equipment and assets
- local policies
- recurring workflows
- events, tasks, and open risks
- active sponsor and collaborator relationships

### Playbook Registry

Defines reusable workflows as versioned playbooks. A playbook should include:

- trigger conditions
- required context
- steps
- tool permissions
- approval gates
- expected outputs
- escalation paths

### Agent Runtime

Runs task-specific agents that can:

- inspect hub context
- create plans
- ask clarifying questions
- call approved tools
- update task state
- request human approval
- produce audit-friendly summaries

### Task And Approval Layer

Tracks work items, ownership, status, deadlines, approvals, and decision history. This layer should make agent activity visible and interruptible.

### Integration Layer

Connects to tools such as calendars, messaging, documents, ticketing systems, facilities tools, maps, email, and inventory systems.

V1 starts with Slack and Calendar as draft-producing connectors. The connector functions do not post or create external events until an approval has moved from `pending` to `approved`.

### Observability And Governance

Captures:

- agent runs
- tool calls
- approvals
- failures
- policy violations
- user feedback
- cross-hub trends

## Suggested Early Stack

The prototype currently uses:

- browser-native JavaScript modules for the dashboard
- Node's built-in test runner
- an in-memory repository seeded with 4 pilot hubs
- Postgres-ready schema definitions in `db/schema.sql`

The production path remains:

- TypeScript for application and agent orchestration code
- PostgreSQL for hub context, tasks, approvals, and audit logs
- A queue for async workflows
- A web dashboard for operators
- Connector interfaces for external tools

Final stack choices should follow the first validated workflows rather than arriving fully predetermined.

## Safety Model

The system should default to read-only or draft-producing behavior until a hub explicitly grants more authority. Sensitive actions need approval gates, including spending, external communications, policy changes, access changes, incident escalation, and irreversible tool actions.
