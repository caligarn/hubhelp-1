export type EventLifecycleStatus =
  | "idea"
  | "planning"
  | "ready"
  | "live"
  | "follow_up"
  | "complete"
  | "cancelled";

export type ApprovalActionType =
  | "post_slack_message"
  | "create_calendar_event"
  | "update_calendar_event"
  | "contact_sponsor"
  | "publish_event_plan";

export type ApprovalStatus = "pending" | "approved" | "rejected" | "executed";

export interface Hub {
  id: string;
  name: string;
  city: string;
  country: string;
  timezone: string;
  leaders: string[];
  slackChannels: string[];
  calendarIds: string[];
  localConstraints: string[];
  activeSponsors: string[];
  communityMembers: number;
  eventFormats: HubEventFormat[];
  organizingLocations: OrganizingLocation[];
  activeMembers: ActiveMember[];
  volunteerCandidates: VolunteerCandidate[];
  localSponsors: LocalSponsor[];
  potentialPartners: PotentialPartner[];
}

export interface HubEventFormat {
  name: "GenJam" | "Gen&Juice" | "Walk&Jam" | "Work-In-Progress Salon";
  description: string;
  lastHeld: string;
  recommendedCadenceDays: number;
}

export interface OrganizingLocation {
  name: string;
  type: string;
  capacity: number;
  neighborhood: string;
  notes: string;
}

export interface ActiveMember {
  name: string;
  handle: string;
  messages30d: number;
  interests: string[];
  volunteerSignal: "low" | "medium" | "high";
}

export interface VolunteerCandidate {
  name: string;
  fit: string;
  availability: string;
}

export interface LocalSponsor {
  name: string;
  category: string;
  offer: string;
}

export interface PotentialPartner {
  name: string;
  category: string;
  reason: string;
}

export interface Leader {
  id: string;
  name: string;
  hubRole: string;
  permissions: string[];
  notificationPreferences: {
    slack: boolean;
    email: boolean;
    digestHour: number;
  };
}

export interface Event {
  id: string;
  hubId: string;
  title: string;
  theme: string;
  goal: string;
  audience: string;
  dateTime: string;
  venueLocation: string;
  lifecycleStatus: EventLifecycleStatus;
  checklist: ChecklistItem[];
  owners: string[];
  risks: string[];
  recap: EventRecap | null;
}

export interface SponsorCollaborator {
  id: string;
  type: "sponsor" | "collaborator";
  name: string;
  regions: string[];
  cities: string[];
  themes: string[];
  contactOwner: string;
  availableOffers: string[];
  constraints: string[];
  pastActivations: string[];
  approvalRequirements: ApprovalActionType[];
}

export interface ChecklistItem {
  id: string;
  title: string;
  owner: string;
  dueInDays: number;
  status: "open" | "blocked" | "done";
}

export interface Task {
  id: string;
  eventId: string;
  owner: string;
  title: string;
  dueDate: string;
  status: string;
  source: "event_planning" | "post_event_follow_up";
  linkage: {
    slackThread: string | null;
    calendarEvent: string | null;
  };
}

export interface Approval {
  id: string;
  actionType: ApprovalActionType;
  proposedPayload: Record<string, unknown>;
  reviewer: string | null;
  status: ApprovalStatus;
  decisionNotes: string;
  timestamp: string;
}

export interface AgentRun {
  id: string;
  trigger: string;
  input: string;
  plan: Record<string, unknown>;
  generatedDrafts: Record<string, unknown>;
  toolProposals: Record<string, unknown>[];
  approvals: Approval[];
  confidenceNotes: string[];
  humanDecisions: Record<string, unknown>[];
  auditLog: Record<string, unknown>[];
}

export interface EventRecap {
  eventId: string;
  summary: string;
  attendanceNotes: string;
  sponsorOutcomes: string[];
  followUpTasks: Task[];
  playbookImprovements: string[];
}
