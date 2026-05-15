import { createCalendarDraft, createSlackDraft } from "./connectors.js";
import { approvalActions, lifecycleStatuses } from "./types.js";

export function canTransitionEvent(from, to) {
  const order = ["idea", "planning", "ready", "live", "follow_up", "complete"];
  if (to === "cancelled") return from !== "complete";
  if (!lifecycleStatuses.includes(from) || !lifecycleStatuses.includes(to)) return false;
  return order.indexOf(to) >= order.indexOf(from) && order.includes(from) && order.includes(to);
}

export function matchSponsors({ event, hub, sponsorsCollaborators }) {
  const terms = new Set(`${event.theme} ${event.goal} ${event.audience}`.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean));

  return sponsorsCollaborators
    .map((candidate) => {
      const cityScore = candidate.cities.includes(hub.city) ? 4 : 0;
      const globalScore = candidate.regions.includes("global") ? 1 : 0;
      const activeScore = hub.activeSponsors.includes(candidate.id) ? 2 : 0;
      const themeScore = candidate.themes.filter((theme) => terms.has(theme)).length * 3;
      const score = cityScore + globalScore + activeScore + themeScore;

      return {
        ...candidate,
        score,
        rationale: buildSponsorRationale(candidate, hub, event, score)
      };
    })
    .filter((candidate) => candidate.score > 0)
    .sort((a, b) => b.score - a.score || a.name.localeCompare(b.name))
    .slice(0, 4);
}

function buildSponsorRationale(candidate, hub, event, score) {
  const reasons = [];
  if (candidate.cities.includes(hub.city)) reasons.push(`already relevant in ${hub.city}`);
  if (hub.activeSponsors.includes(candidate.id)) reasons.push("active with this hub");
  const matchedThemes = candidate.themes.filter((theme) => `${event.theme} ${event.goal} ${event.audience}`.toLowerCase().includes(theme));
  if (matchedThemes.length) reasons.push(`matches ${matchedThemes.join(", ")}`);
  if (candidate.regions.includes("global")) reasons.push("can support global programs");
  return `${reasons.join("; ") || "adjacent fit"} · fit score ${score}`;
}

export function buildEventChecklist(event) {
  return [
    { id: `${event.id}-brief`, title: "Approve event brief", owner: event.owners[0], dueInDays: 1, status: "open" },
    { id: `${event.id}-sponsor`, title: "Select sponsor or collaborator activation", owner: event.owners[0], dueInDays: 3, status: "open" },
    { id: `${event.id}-calendar`, title: "Approve calendar hold and planning checkpoint", owner: event.owners[0], dueInDays: 3, status: "open" },
    { id: `${event.id}-announcement`, title: "Approve community announcement", owner: event.owners[0], dueInDays: 5, status: "open" },
    { id: `${event.id}-runofshow`, title: "Confirm run of show and host", owner: event.owners.at(-1), dueInDays: 10, status: "open" },
    { id: `${event.id}-recap`, title: "Complete post-event recap", owner: event.owners[0], dueInDays: 1, status: "blocked" }
  ];
}

export function createApproval({ actionType, proposedPayload, reviewer = null, notes = "" }) {
  if (!approvalActions.includes(actionType)) {
    throw new Error(`Unsupported approval action: ${actionType}`);
  }

  return {
    id: `approval-${actionType}-${Date.now()}-${Math.random().toString(16).slice(2, 8)}`,
    actionType,
    proposedPayload,
    reviewer,
    status: "pending",
    decisionNotes: notes,
    timestamp: new Date().toISOString()
  };
}

export function createEventPlan({ event, hub, sponsorsCollaborators, trigger = "leader_prompt", input = "" }) {
  const sponsorMatches = matchSponsors({ event, hub, sponsorsCollaborators });
  const checklist = buildEventChecklist(event);
  const slackDrafts = [
    createSlackDraft({ hub, event, kind: "planning_update" }),
    createSlackDraft({ hub, event, kind: "community_announcement" }),
    createSlackDraft({ hub, event, kind: "thank_you" })
  ];
  const calendarDrafts = [
    createCalendarDraft({ hub, event, kind: "event_hold" }),
    createCalendarDraft({ hub, event, kind: "planning_milestone" })
  ];

  const approvals = [
    createApproval({
      actionType: "publish_event_plan",
      proposedPayload: {
        connector: "internal",
        eventId: event.id,
        title: event.title,
        checklist,
        sponsorRecommendations: sponsorMatches.map((sponsor) => sponsor.id)
      },
      reviewer: event.owners[0],
      notes: "Leader must approve event plan before publishing to the hub workspace."
    }),
    ...slackDrafts.map((draft) => createApproval({
      actionType: "post_slack_message",
      proposedPayload: draft,
      reviewer: event.owners[0],
      notes: "Slack draft requires leader approval."
    })),
    ...calendarDrafts.map((draft) => createApproval({
      actionType: draft.kind === "event_hold" ? "create_calendar_event" : "update_calendar_event",
      proposedPayload: draft,
      reviewer: event.owners[0],
      notes: "Calendar proposal requires leader approval."
    })),
    ...sponsorMatches.slice(0, 2).map((sponsor) => createApproval({
      actionType: "contact_sponsor",
      proposedPayload: {
        connector: "partnerships",
        sponsorId: sponsor.id,
        sponsorName: sponsor.name,
        message: createSlackDraft({ hub, event, kind: "sponsor_ask" }).text,
        rationale: sponsor.rationale
      },
      reviewer: event.owners[0],
      notes: "Sponsor outreach requires explicit approval."
    }))
  ];

  return {
    id: `run-${event.id}-${Date.now()}`,
    trigger,
    input,
    plan: {
      eventBrief: {
        title: event.title,
        goal: event.goal,
        audience: event.audience,
        location: event.venueLocation,
        timeline: ["Brief approval", "Sponsor fit", "Community announcement", "Readiness check", "Event", "Follow-up recap"],
        risks: event.risks,
        owners: event.owners
      },
      checklist,
      sponsorMatches,
      nextStatus: event.lifecycleStatus === "idea" ? "planning" : event.lifecycleStatus
    },
    generatedDrafts: { slack: slackDrafts, calendar: calendarDrafts },
    toolProposals: approvals.map((approval) => approval.proposedPayload),
    approvals,
    confidenceNotes: [
      sponsorMatches.length ? "Sponsor recommendations are based on city, active hub relationships, and theme overlap." : "No strong sponsor matches found; ask central partnerships for support.",
      "All external actions are draft-only until a leader approves them."
    ],
    humanDecisions: [],
    auditLog: [
      {
        timestamp: new Date().toISOString(),
        actor: "agent",
        action: "created_event_plan",
        detail: `Generated ${approvals.length} approval-gated proposals.`
      }
    ]
  };
}

export function createPostEventRecap({ event, attendance = 0, wins = [], followUps = [] }) {
  return {
    eventId: event.id,
    summary: `${event.title} reached ${attendance} attendees and produced ${followUps.length} follow-up items.`,
    attendanceNotes: attendance ? `${attendance} recorded attendees` : "Attendance not recorded yet",
    sponsorOutcomes: wins.filter((win) => win.toLowerCase().includes("sponsor")),
    followUpTasks: followUps.map((title, index) => ({
      id: `${event.id}-followup-${index + 1}`,
      eventId: event.id,
      title,
      owner: event.owners[0],
      dueDate: "next-week",
      status: "open",
      source: "post_event_follow_up",
      linkage: { slackThread: null, calendarEvent: null }
    })),
    playbookImprovements: [
      "Capture promotion lead time earlier.",
      "Ask sponsor owner for activation constraints during planning."
    ]
  };
}

