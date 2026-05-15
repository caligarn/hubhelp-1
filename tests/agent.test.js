import assert from "node:assert/strict";
import test from "node:test";

import { canTransitionEvent, createEventPlan, createPostEventRecap, matchSponsors } from "../src/agent.js";
import { executeApprovedProposal } from "../src/connectors.js";
import { events, hubs, sponsorsCollaborators } from "../src/data.js";

const sfHub = hubs.find((hub) => hub.id === "hub-sf");
const sfEvent = events.find((event) => event.id === "event-sf-agents");

test("event lifecycle only moves forward unless cancelled", () => {
  assert.equal(canTransitionEvent("idea", "planning"), true);
  assert.equal(canTransitionEvent("planning", "complete"), true);
  assert.equal(canTransitionEvent("complete", "planning"), false);
  assert.equal(canTransitionEvent("planning", "cancelled"), true);
  assert.equal(canTransitionEvent("complete", "cancelled"), false);
});

test("sponsor matching prefers city, active relationship, and theme fit", () => {
  const matches = matchSponsors({ event: sfEvent, hub: sfHub, sponsorsCollaborators });
  assert.ok(matches.length >= 2);
  assert.equal(matches[0].id, "sponsor-vercel");
  assert.ok(matches.some((candidate) => candidate.id === "sponsor-openai"));
  assert.ok(matches.every((candidate) => candidate.score > 0));
});

test("event plan creates draft-only approvals for external actions", () => {
  const run = createEventPlan({
    event: sfEvent,
    hub: sfHub,
    sponsorsCollaborators,
    input: "Plan an agent builder night."
  });

  const actionTypes = new Set(run.approvals.map((approval) => approval.actionType));
  assert.equal(run.plan.checklist.length, 6);
  assert.equal(run.generatedDrafts.slack.length, 3);
  assert.equal(run.generatedDrafts.calendar.length, 2);
  assert.ok(actionTypes.has("post_slack_message"));
  assert.ok(actionTypes.has("create_calendar_event"));
  assert.ok(actionTypes.has("update_calendar_event"));
  assert.ok(actionTypes.has("contact_sponsor"));
  assert.ok(actionTypes.has("publish_event_plan"));
  assert.ok(run.approvals.every((approval) => approval.status === "pending"));
});

test("approved proposals can execute but pending proposals cannot", () => {
  const run = createEventPlan({ event: sfEvent, hub: sfHub, sponsorsCollaborators });
  assert.throws(() => executeApprovedProposal(run.approvals[0]), /Only approved/);

  const approved = { ...run.approvals[0], status: "approved" };
  const executed = executeApprovedProposal(approved);
  assert.equal(executed.status, "executed");
  assert.match(executed.decisionNotes, /Executed/);
});

test("post-event recap produces follow-up tasks and playbook improvements", () => {
  const recap = createPostEventRecap({
    event: sfEvent,
    attendance: 42,
    wins: ["Sponsor intro completed"],
    followUps: ["Send recap to attendees", "Invite demo presenter back"]
  });

  assert.match(recap.summary, /42 attendees/);
  assert.equal(recap.followUpTasks.length, 2);
  assert.equal(recap.followUpTasks[0].source, "post_event_follow_up");
  assert.ok(recap.playbookImprovements.length >= 1);
});

