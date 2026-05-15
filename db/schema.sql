CREATE TYPE event_lifecycle_status AS ENUM (
  'idea',
  'planning',
  'ready',
  'live',
  'follow_up',
  'complete',
  'cancelled'
);

CREATE TYPE approval_action_type AS ENUM (
  'post_slack_message',
  'create_calendar_event',
  'update_calendar_event',
  'contact_sponsor',
  'publish_event_plan'
);

CREATE TYPE approval_status AS ENUM (
  'pending',
  'approved',
  'rejected',
  'executed'
);

CREATE TABLE hubs (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  city TEXT NOT NULL,
  country TEXT NOT NULL,
  timezone TEXT NOT NULL,
  slack_channels TEXT[] NOT NULL DEFAULT '{}',
  calendar_ids TEXT[] NOT NULL DEFAULT '{}',
  local_constraints TEXT[] NOT NULL DEFAULT '{}',
  active_sponsor_ids TEXT[] NOT NULL DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE leaders (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  hub_role TEXT NOT NULL,
  permissions TEXT[] NOT NULL DEFAULT '{}',
  notification_preferences JSONB NOT NULL DEFAULT '{}'
);

CREATE TABLE hub_leaders (
  hub_id TEXT NOT NULL REFERENCES hubs(id) ON DELETE CASCADE,
  leader_id TEXT NOT NULL REFERENCES leaders(id) ON DELETE CASCADE,
  PRIMARY KEY (hub_id, leader_id)
);

CREATE TABLE sponsor_collaborators (
  id TEXT PRIMARY KEY,
  type TEXT NOT NULL CHECK (type IN ('sponsor', 'collaborator')),
  name TEXT NOT NULL,
  regions TEXT[] NOT NULL DEFAULT '{}',
  cities TEXT[] NOT NULL DEFAULT '{}',
  themes TEXT[] NOT NULL DEFAULT '{}',
  contact_owner TEXT NOT NULL,
  available_offers TEXT[] NOT NULL DEFAULT '{}',
  constraints TEXT[] NOT NULL DEFAULT '{}',
  past_activations TEXT[] NOT NULL DEFAULT '{}',
  approval_requirements approval_action_type[] NOT NULL DEFAULT ARRAY['contact_sponsor']::approval_action_type[]
);

CREATE TABLE events (
  id TEXT PRIMARY KEY,
  hub_id TEXT NOT NULL REFERENCES hubs(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  theme TEXT NOT NULL,
  goal TEXT NOT NULL,
  audience TEXT NOT NULL,
  date_time TIMESTAMPTZ NOT NULL,
  venue_location TEXT NOT NULL,
  lifecycle_status event_lifecycle_status NOT NULL DEFAULT 'idea',
  checklist JSONB NOT NULL DEFAULT '[]',
  owner_ids TEXT[] NOT NULL DEFAULT '{}',
  risks TEXT[] NOT NULL DEFAULT '{}',
  recap JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE tasks (
  id TEXT PRIMARY KEY,
  event_id TEXT NOT NULL REFERENCES events(id) ON DELETE CASCADE,
  owner_id TEXT REFERENCES leaders(id),
  title TEXT NOT NULL,
  due_date TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'open',
  source TEXT NOT NULL,
  linkage JSONB NOT NULL DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE agent_runs (
  id TEXT PRIMARY KEY,
  trigger TEXT NOT NULL,
  input TEXT NOT NULL,
  plan JSONB NOT NULL,
  generated_drafts JSONB NOT NULL DEFAULT '{}',
  tool_proposals JSONB NOT NULL DEFAULT '[]',
  confidence_notes TEXT[] NOT NULL DEFAULT '{}',
  human_decisions JSONB NOT NULL DEFAULT '[]',
  audit_log JSONB NOT NULL DEFAULT '[]',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE approvals (
  id TEXT PRIMARY KEY,
  agent_run_id TEXT REFERENCES agent_runs(id) ON DELETE SET NULL,
  action_type approval_action_type NOT NULL,
  proposed_payload JSONB NOT NULL,
  reviewer_id TEXT REFERENCES leaders(id),
  status approval_status NOT NULL DEFAULT 'pending',
  decision_notes TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  decided_at TIMESTAMPTZ
);

CREATE INDEX idx_events_hub_status ON events (hub_id, lifecycle_status);
CREATE INDEX idx_tasks_event_status ON tasks (event_id, status);
CREATE INDEX idx_approvals_status ON approvals (status);
CREATE INDEX idx_sponsor_themes ON sponsor_collaborators USING GIN (themes);
CREATE INDEX idx_sponsor_cities ON sponsor_collaborators USING GIN (cities);

