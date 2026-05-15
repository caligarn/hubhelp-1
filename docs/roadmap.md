# Roadmap

## Phase 0: Foundation

- Define canonical hub data model. **Done for V1 prototype.**
- Write first event planning playbook. **Done.**
- Write first post-event follow-up playbook. **Done.**
- Create task, approval, and audit-log concepts. **Done in local runtime and schema.**
- Identify initial integrations and required permissions. **Done for Slack and Calendar draft flows.**

## Phase 1: Single-Hub Prototype

- Replace in-memory store with a Postgres-backed repository.
- Add authenticated leader sessions and role-aware approvals.
- Connect real Slack and Calendar APIs behind the approval executor.
- Add event creation form instead of seeded-only events.
- Capture measurable workload reduction after each event.

## Phase 2: Multi-Hub Operations

- Add multiple hub profiles.
- Compare health, blockers, and risks across hubs.
- Support localized playbook overrides.
- Add regional dashboards.
- Introduce permission models by role and geography.

## Phase 3: Production Hardening

- Strengthen auditability and incident review.
- Add policy enforcement and sensitive-action controls.
- Build integration monitoring and retry behavior.
- Add evaluation suites for playbook quality and agent reliability.
- Formalize data retention and privacy controls.

## Open Research Questions

- What is the smallest useful hub context model?
- Which workflows produce trust fastest?
- How should agents represent uncertainty to operators?
- What approval model is fast enough for operations but strong enough for safety?
- How much should playbooks be standardized versus locally adapted?
