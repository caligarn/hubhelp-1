import { createEventPlan, createPostEventRecap } from "./agent.js";
import { events, hubs, leaders, playbooks, sponsorsCollaborators, tasks } from "./data.js";
import { executeApprovedProposal } from "./connectors.js";

export function createStore() {
  const state = {
    hubs: structuredClone(hubs),
    leaders: structuredClone(leaders),
    events: structuredClone(events),
    sponsorsCollaborators: structuredClone(sponsorsCollaborators),
    tasks: structuredClone(tasks),
    playbooks: structuredClone(playbooks),
    agentRuns: [],
    approvals: []
  };

  return {
    state,
    findHub(id) {
      return state.hubs.find((hub) => hub.id === id);
    },
    findEvent(id) {
      return state.events.find((event) => event.id === id);
    },
    eventsForHub(hubId) {
      return state.events.filter((event) => event.hubId === hubId);
    },
    tasksForEvent(eventId) {
      return state.tasks.filter((task) => task.eventId === eventId);
    },
    runEventCopilot(eventId, input = "") {
      const event = this.findEvent(eventId);
      const hub = this.findHub(event.hubId);
      const agentRun = createEventPlan({
        event,
        hub,
        sponsorsCollaborators: state.sponsorsCollaborators,
        input
      });

      state.agentRuns.unshift(agentRun);
      state.approvals.unshift(...agentRun.approvals);
      state.tasks.push(...agentRun.plan.checklist.map((item) => ({
        id: item.id,
        eventId,
        title: item.title,
        owner: item.owner,
        dueDate: `T+${item.dueInDays}`,
        status: item.status,
        source: "event_planning",
        linkage: { slackThread: null, calendarEvent: null }
      })));

      event.checklist = agentRun.plan.checklist;
      if (event.lifecycleStatus === "idea") event.lifecycleStatus = "planning";
      return agentRun;
    },
    approve(approvalId, reviewer, decisionNotes = "Approved by hub leader.") {
      const approval = state.approvals.find((item) => item.id === approvalId);
      if (!approval) throw new Error(`Approval not found: ${approvalId}`);
      approval.status = "approved";
      approval.reviewer = reviewer;
      approval.decisionNotes = decisionNotes;
      return approval;
    },
    execute(approvalId) {
      const index = state.approvals.findIndex((item) => item.id === approvalId);
      if (index === -1) throw new Error(`Approval not found: ${approvalId}`);
      state.approvals[index] = executeApprovedProposal(state.approvals[index]);
      return state.approvals[index];
    },
    reject(approvalId, reviewer, decisionNotes = "Rejected by hub leader.") {
      const approval = state.approvals.find((item) => item.id === approvalId);
      if (!approval) throw new Error(`Approval not found: ${approvalId}`);
      approval.status = "rejected";
      approval.reviewer = reviewer;
      approval.decisionNotes = decisionNotes;
      return approval;
    },
    completeRecap(eventId, recapInput) {
      const event = this.findEvent(eventId);
      const recap = createPostEventRecap({ event, ...recapInput });
      event.recap = recap;
      event.lifecycleStatus = "complete";
      state.tasks.push(...recap.followUpTasks);
      return recap;
    }
  };
}

