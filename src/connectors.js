export function createSlackDraft({ hub, event, kind }) {
  const channel = hub.slackChannels[1] || hub.slackChannels[0];
  const templates = {
    planning_update: `Planning update for ${event.title}: goal is "${event.goal}" for ${event.audience}. Next up: confirm owners, sponsor fit, and the promotion timeline.`,
    community_announcement: `New hub event: ${event.title}. Join us for ${event.theme.split(" ").slice(0, 3).join(", ")} with the ${hub.name} community.`,
    sponsor_ask: `We are planning ${event.title} in ${hub.city} and would love to explore a useful activation for ${event.audience}.`,
    reminder: `Reminder: ${event.title} is coming up. Please check the readiness list and close your open tasks.`,
    thank_you: `Thank you for making ${event.title} useful for the community. Reply with wins, intros, and follow-ups we should not lose.`
  };

  return {
    connector: "slack",
    channel,
    kind,
    text: templates[kind] || templates.planning_update
  };
}

export function createCalendarDraft({ hub, event, kind }) {
  const calendarId = hub.calendarIds[0];
  const eventStart = new Date(event.dateTime);
  const oneHour = 60 * 60 * 1000;
  const draftStart = kind === "planning_milestone"
    ? new Date(eventStart.getTime() - 14 * 24 * oneHour).toISOString()
    : eventStart.toISOString();

  return {
    connector: "calendar",
    calendarId,
    kind,
    title: kind === "planning_milestone" ? `Planning checkpoint: ${event.title}` : event.title,
    start: draftStart,
    durationMinutes: kind === "planning_milestone" ? 30 : 120,
    timezone: hub.timezone,
    location: event.venueLocation
  };
}

export function executeApprovedProposal(approval) {
  if (approval.status !== "approved") {
    throw new Error("Only approved proposals can be executed.");
  }

  return {
    ...approval,
    status: "executed",
    decisionNotes: `${approval.decisionNotes || "Approved"} Executed through ${approval.proposedPayload.connector || "internal"} connector.`
  };
}

