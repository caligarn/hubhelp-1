# Global Hub Agent

An agentic operations system for helping people run hubs around the world.

The project is focused on giving each hub a reliable operating layer: local context, shared playbooks, task routing, observability, and human-approved automation. The goal is not to replace hub teams, but to help them coordinate faster, preserve local knowledge, and scale good operating habits across regions.

## Why This Exists

Hubs are living systems. They have events, logistics, facilities, community needs, partnerships, incidents, local constraints, and a long tail of recurring decisions. As the number of hubs grows, the work becomes harder to coordinate with only chat threads, docs, spreadsheets, and memory.

This repo now includes a working V1 prototype that can:

- understand the current state of each pilot hub
- generate event plans, checklists, Slack drafts, Calendar drafts, and recaps
- recommend sponsors and collaborators from a curated directory
- route every sensitive action through an approval queue
- keep an audit-friendly record of agent-generated proposals
- adapt to local context instead of forcing every hub into the same shape

## Early Product Pillars

- **Hub context graph:** structured memory for locations, teams, vendors, spaces, calendars, policies, equipment, and recurring workflows.
- **Agent runtime:** task-focused agents that can plan, ask for missing context, execute tool calls, and hand off to humans.
- **Playbook engine:** reusable operating procedures that can be localized per hub.
- **Human approval layer:** explicit review gates for sensitive actions, spending, public communication, and policy decisions.
- **Operations dashboard:** a shared view of hub health, open tasks, upcoming events, incidents, and cross-hub trends.
- **Governance and auditability:** logs, permissions, escalation paths, and clear ownership for agent decisions.

## Implemented V1 Use Cases

- Plan an event from a hub leader prompt.
- Recommend sponsors and collaborators for an event.
- Draft Slack planning updates, announcements, reminders, and thank-you notes.
- Draft Calendar event holds and planning checkpoints.
- Queue approvals before any external action can execute.
- Produce post-event recaps, follow-up tasks, and playbook improvements.

## Run The Prototype

```bash
npm run dev
```

Then open `http://localhost:4173`.

Run tests with:

```bash
npm test
```

## Repository Structure

```text
.
├── docs/
│   ├── architecture.md
│   ├── playbooks/
│   ├── product-brief.md
│   └── roadmap.md
├── db/
│   └── schema.sql
├── src/
│   ├── agent.js
│   ├── connectors.js
│   ├── data.js
│   ├── main.js
│   ├── store.js
│   ├── styles.css
│   └── types.js
├── tests/
├── .github/
│   └── ISSUE_TEMPLATE/
│       ├── feature_request.md
│       └── research_task.md
├── CONTRIBUTING.md
├── LICENSE
└── README.md
```

## Getting Started

This repo is currently a local-first V1 prototype. Good first contributions are research notes, system design proposals, connector implementations, Postgres-backed repositories, and small improvements to the event copilot.

Start with:

1. Read [docs/product-brief.md](docs/product-brief.md).
2. Review [docs/architecture.md](docs/architecture.md).
3. Run the dashboard with `npm run dev`.
4. Pick an item from [docs/roadmap.md](docs/roadmap.md).

## Working Principles

- Keep humans in charge of consequential decisions.
- Make local context first-class.
- Design for many hubs, many cultures, and many operating styles.
- Prefer observable workflows over invisible automation.
- Make the system useful before making it autonomous.
