import assert from "node:assert/strict";
import test from "node:test";

import { createStore } from "../src/store.js";

test("store runs the full idea to approval scenario", () => {
  const store = createStore();
  const londonEvent = store.findEvent("event-london-product");

  assert.equal(londonEvent.lifecycleStatus, "idea");
  const run = store.runEventCopilot(londonEvent.id, "Plan a product ops salon.");

  assert.equal(londonEvent.lifecycleStatus, "planning");
  assert.ok(run.approvals.length >= 7);
  assert.ok(store.tasksForEvent(londonEvent.id).length >= 6);

  const slackApproval = store.state.approvals.find((approval) => approval.actionType === "post_slack_message");
  store.approve(slackApproval.id, londonEvent.owners[0]);
  assert.equal(slackApproval.status, "approved");

  const executed = store.execute(slackApproval.id);
  assert.equal(executed.status, "executed");
});

test("store completes post-event recap and adds follow-up tasks", () => {
  const store = createStore();
  const event = store.findEvent("event-sf-agents");
  const beforeCount = store.tasksForEvent(event.id).length;

  const recap = store.completeRecap(event.id, {
    attendance: 55,
    wins: ["Sponsor workshop landed well"],
    followUps: ["Send sponsor thank-you", "Schedule next builder night"]
  });

  assert.equal(event.lifecycleStatus, "complete");
  assert.equal(recap.followUpTasks.length, 2);
  assert.equal(store.tasksForEvent(event.id).length, beforeCount + 2);
});

