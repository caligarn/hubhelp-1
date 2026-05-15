import { lifecycleStatuses } from "./types.js";

export const hubs = [
  {
    id: "hub-sf",
    name: "San Francisco Builder Hub",
    city: "San Francisco",
    country: "United States",
    timezone: "America/Los_Angeles",
    leaders: ["leader-maya", "leader-jon"],
    slackChannels: ["#sf-builders", "#sf-events"],
    calendarIds: ["sf-events@globalhub.test"],
    localConstraints: ["Prefer weeknight events after commute hours", "Reserve accessible venues two weeks ahead"],
    activeSponsors: ["sponsor-vercel", "sponsor-notion", "collab-devrel"],
    communityMembers: 842,
    eventFormats: [
      { name: "GenJam", description: "Hands-on build night for generative AI demos", lastHeld: "2026-04-18", recommendedCadenceDays: 45 },
      { name: "Gen&Juice", description: "Casual morning meetup with lightning talks", lastHeld: "2026-03-29", recommendedCadenceDays: 60 },
      { name: "Walk&Jam", description: "Walking discussion route plus cafe wrap-up", lastHeld: "2026-05-05", recommendedCadenceDays: 30 },
      { name: "Work-In-Progress Salon", description: "Small-room feedback circle for unfinished work", lastHeld: "2026-02-20", recommendedCadenceDays: 50 }
    ],
    organizingLocations: [
      { name: "Mission Workshop Loft", type: "studio", capacity: 90, neighborhood: "Mission", notes: "Best for demo nights and sponsor tables" },
      { name: "Ferry Building Walk Route", type: "outdoor route", capacity: 35, neighborhood: "Embarcadero", notes: "Reliable Walk&Jam path with cafe finish" },
      { name: "Hayes Valley Salon Room", type: "private room", capacity: 28, neighborhood: "Hayes Valley", notes: "Strong fit for Work-In-Progress Salon" }
    ],
    activeMembers: [
      { name: "Priya Shah", handle: "@priya-builds", messages30d: 184, interests: ["agents", "demo feedback"], volunteerSignal: "high" },
      { name: "Mateo Cruz", handle: "@mateo", messages30d: 151, interests: ["community hosting", "frontend"], volunteerSignal: "medium" },
      { name: "Lena Ortiz", handle: "@lena-ai", messages30d: 139, interests: ["walks", "member intros"], volunteerSignal: "high" }
    ],
    volunteerCandidates: [
      { name: "Priya Shah", fit: "GenJam demo reviewer", availability: "Weeknights" },
      { name: "Lena Ortiz", fit: "Walk&Jam route host", availability: "Tuesday mornings" },
      { name: "Jon Rivera", fit: "Sponsor liaison", availability: "Planning calls" }
    ],
    localSponsors: [
      { name: "Ferry Coffee", category: "food and beverage", offer: "Coffee bar discount for morning meetups" },
      { name: "Mission Makerspace", category: "venue", offer: "After-hours workshop room" }
    ],
    potentialPartners: [
      { name: "SF Climate Builders", category: "community", reason: "Overlap with hardware and AI builders" },
      { name: "Bay Area Design Systems", category: "professional group", reason: "Good collaborator for Work-In-Progress Salon" }
    ]
  },
  {
    id: "hub-london",
    name: "London Product Hub",
    city: "London",
    country: "United Kingdom",
    timezone: "Europe/London",
    leaders: ["leader-ava"],
    slackChannels: ["#london-product", "#london-events"],
    calendarIds: ["london-events@globalhub.test"],
    localConstraints: ["Avoid bank holiday weeks", "Tea and non-alcoholic options required"],
    activeSponsors: ["sponsor-notion", "collab-university"],
    communityMembers: 516,
    eventFormats: [
      { name: "GenJam", description: "Prototype and critique generative product ideas", lastHeld: "2026-01-24", recommendedCadenceDays: 60 },
      { name: "Gen&Juice", description: "Breakfast-format idea exchange", lastHeld: "2026-04-30", recommendedCadenceDays: 45 },
      { name: "Walk&Jam", description: "Discussion walk between founder-friendly cafes", lastHeld: "2026-03-14", recommendedCadenceDays: 45 },
      { name: "Work-In-Progress Salon", description: "Peer review for product operators", lastHeld: "2026-05-09", recommendedCadenceDays: 40 }
    ],
    organizingLocations: [
      { name: "Shoreditch Community Room", type: "community room", capacity: 55, neighborhood: "Shoreditch", notes: "Easy transit and strong evening availability" },
      { name: "Regent's Canal Route", type: "outdoor route", capacity: 30, neighborhood: "Angel", notes: "Good Walk&Jam route when weather holds" },
      { name: "Soho Studio Table", type: "salon room", capacity: 22, neighborhood: "Soho", notes: "Good for focused WIP sessions" }
    ],
    activeMembers: [
      { name: "Noor Ahmed", handle: "@noorpm", messages30d: 121, interests: ["product ops", "salons"], volunteerSignal: "high" },
      { name: "Theo Wright", handle: "@theow", messages30d: 98, interests: ["breakfast meetups", "sponsor intros"], volunteerSignal: "medium" },
      { name: "Mina Lee", handle: "@minalee", messages30d: 87, interests: ["student builders", "workshops"], volunteerSignal: "high" }
    ],
    volunteerCandidates: [
      { name: "Noor Ahmed", fit: "Salon facilitator", availability: "Thursday evenings" },
      { name: "Mina Lee", fit: "Campus ambassador lead", availability: "Weekends" },
      { name: "Theo Wright", fit: "Gen&Juice host", availability: "Mornings" }
    ],
    localSponsors: [
      { name: "Shoreditch Roasters", category: "food and beverage", offer: "Juice and coffee package" },
      { name: "Founders Table London", category: "venue", offer: "Small-group meeting room" }
    ],
    potentialPartners: [
      { name: "London Product Collective", category: "professional group", reason: "Strong audience fit for WIP Salons" },
      { name: "Campus Founders UK", category: "student network", reason: "Helps bring younger builders into GenJam" }
    ]
  },
  {
    id: "hub-nairobi",
    name: "Nairobi Founders Hub",
    city: "Nairobi",
    country: "Kenya",
    timezone: "Africa/Nairobi",
    leaders: ["leader-amani"],
    slackChannels: ["#nairobi-founders", "#nairobi-events"],
    calendarIds: ["nairobi-events@globalhub.test"],
    localConstraints: ["Hybrid access matters for cross-city members", "Confirm venue power backup"],
    activeSponsors: ["sponsor-aws", "collab-accelerator"],
    communityMembers: 438,
    eventFormats: [
      { name: "GenJam", description: "Founder build sprint with AI and cloud mentors", lastHeld: "2026-04-06", recommendedCadenceDays: 45 },
      { name: "Gen&Juice", description: "Morning founder circle", lastHeld: "2026-02-17", recommendedCadenceDays: 50 },
      { name: "Walk&Jam", description: "Founder walk with market insights prompts", lastHeld: "2026-05-01", recommendedCadenceDays: 35 },
      { name: "Work-In-Progress Salon", description: "Feedback circle for pitches and prototypes", lastHeld: "2026-03-21", recommendedCadenceDays: 45 }
    ],
    organizingLocations: [
      { name: "Westlands Innovation Hall", type: "event hall", capacity: 120, neighborhood: "Westlands", notes: "Power backup and hybrid setup available" },
      { name: "Karura Forest Loop", type: "outdoor route", capacity: 40, neighborhood: "Karura", notes: "Strong Walk&Jam energy, needs weather backup" },
      { name: "Kilimani Founder Room", type: "salon room", capacity: 24, neighborhood: "Kilimani", notes: "Best for focused pitch reviews" }
    ],
    activeMembers: [
      { name: "Zuri Mwangi", handle: "@zuri", messages30d: 164, interests: ["founder intros", "fundraising"], volunteerSignal: "high" },
      { name: "Brian Otieno", handle: "@brianbuilds", messages30d: 129, interests: ["cloud", "workshops"], volunteerSignal: "medium" },
      { name: "Nia Kamau", handle: "@nia", messages30d: 112, interests: ["community hosting", "walks"], volunteerSignal: "high" }
    ],
    volunteerCandidates: [
      { name: "Zuri Mwangi", fit: "Founder intro host", availability: "Wednesday evenings" },
      { name: "Nia Kamau", fit: "Walk&Jam host", availability: "Saturday mornings" },
      { name: "Brian Otieno", fit: "Cloud mentor", availability: "Workshop nights" }
    ],
    localSponsors: [
      { name: "Java House Westlands", category: "food and beverage", offer: "Morning meetup package" },
      { name: "Nairobi Garage", category: "venue", offer: "Founder event room" }
    ],
    potentialPartners: [
      { name: "iHub Nairobi", category: "innovation space", reason: "Strong builder network and event reach" },
      { name: "Women in Tech Kenya", category: "community", reason: "Partnership fit for inclusive founder programming" }
    ]
  },
  {
    id: "hub-singapore",
    name: "Singapore AI Hub",
    city: "Singapore",
    country: "Singapore",
    timezone: "Asia/Singapore",
    leaders: ["leader-wei"],
    slackChannels: ["#sg-ai", "#sg-events"],
    calendarIds: ["sg-events@globalhub.test"],
    localConstraints: ["Plan around regional travel weeks", "Keep sessions punctual and transit-friendly"],
    activeSponsors: ["sponsor-openai", "sponsor-vercel"],
    communityMembers: 693,
    eventFormats: [
      { name: "GenJam", description: "AI prototype night for regional builders", lastHeld: "2026-05-02", recommendedCadenceDays: 40 },
      { name: "Gen&Juice", description: "Breakfast conversations with founders and researchers", lastHeld: "2026-03-18", recommendedCadenceDays: 45 },
      { name: "Walk&Jam", description: "Bayfront walk for prompts, demos, and intros", lastHeld: "2026-01-27", recommendedCadenceDays: 50 },
      { name: "Work-In-Progress Salon", description: "Private feedback room for agents and prototypes", lastHeld: "2026-04-12", recommendedCadenceDays: 45 }
    ],
    organizingLocations: [
      { name: "Tanjong Pagar Studio", type: "studio", capacity: 70, neighborhood: "Tanjong Pagar", notes: "Strong for demo-heavy GenJam events" },
      { name: "Marina Bay Walk Route", type: "outdoor route", capacity: 38, neighborhood: "Marina Bay", notes: "Easy transit and polished guest experience" },
      { name: "Holland Village Salon", type: "salon room", capacity: 26, neighborhood: "Holland Village", notes: "Best for Work-In-Progress Salon" }
    ],
    activeMembers: [
      { name: "Anika Rao", handle: "@anika", messages30d: 143, interests: ["agents", "research"], volunteerSignal: "high" },
      { name: "Darren Lim", handle: "@darren", messages30d: 118, interests: ["venue ops", "founders"], volunteerSignal: "medium" },
      { name: "Mei Chen", handle: "@mei", messages30d: 101, interests: ["community rituals", "walks"], volunteerSignal: "high" }
    ],
    volunteerCandidates: [
      { name: "Anika Rao", fit: "AI demo curator", availability: "Weeknights" },
      { name: "Mei Chen", fit: "Walk&Jam host", availability: "Friday mornings" },
      { name: "Darren Lim", fit: "Venue coordinator", availability: "Planning calls" }
    ],
    localSponsors: [
      { name: "Plain Vanilla", category: "food and beverage", offer: "Breakfast box sponsorship" },
      { name: "Found8", category: "venue", offer: "Community event space" }
    ],
    potentialPartners: [
      { name: "AI Singapore Community", category: "technical community", reason: "Strong audience fit for GenJam" },
      { name: "SG Founder Network", category: "founder network", reason: "Good pipeline for Gen&Juice speakers" }
    ]
  }
];

export const leaders = [
  {
    id: "leader-maya",
    name: "Maya Patel",
    hubRole: "Hub Lead",
    permissions: ["approve_slack", "approve_calendar", "approve_sponsor_contact"],
    notificationPreferences: { slack: true, email: false, digestHour: 9 }
  },
  {
    id: "leader-jon",
    name: "Jon Rivera",
    hubRole: "Events Lead",
    permissions: ["approve_slack", "approve_calendar"],
    notificationPreferences: { slack: true, email: true, digestHour: 10 }
  },
  {
    id: "leader-ava",
    name: "Ava Bennett",
    hubRole: "Community Lead",
    permissions: ["approve_slack", "approve_calendar", "approve_sponsor_contact"],
    notificationPreferences: { slack: true, email: true, digestHour: 8 }
  },
  {
    id: "leader-amani",
    name: "Amani Okafor",
    hubRole: "Hub Lead",
    permissions: ["approve_slack", "approve_calendar", "approve_sponsor_contact"],
    notificationPreferences: { slack: true, email: false, digestHour: 9 }
  },
  {
    id: "leader-wei",
    name: "Wei Tan",
    hubRole: "Programs Lead",
    permissions: ["approve_slack", "approve_calendar", "approve_sponsor_contact"],
    notificationPreferences: { slack: true, email: true, digestHour: 9 }
  }
];

export const sponsorsCollaborators = [
  {
    id: "sponsor-openai",
    type: "sponsor",
    name: "OpenAI Startup Programs",
    regions: ["global", "apac", "north-america"],
    cities: ["Singapore", "San Francisco"],
    themes: ["ai", "agents", "startups", "developer-tools"],
    contactOwner: "central-partnerships",
    availableOffers: ["speaker intros", "AI credits", "technical workshop content"],
    constraints: ["Requires two-week lead time", "Technical audience preferred"],
    pastActivations: ["Singapore agent demo night", "SF founder office hours"],
    approvalRequirements: ["contact_sponsor"]
  },
  {
    id: "sponsor-vercel",
    type: "sponsor",
    name: "Vercel Community",
    regions: ["global", "north-america", "apac"],
    cities: ["San Francisco", "Singapore"],
    themes: ["web", "developer-tools", "startups", "ai"],
    contactOwner: "devrel-partnerships",
    availableOffers: ["speaker", "swag", "deployment credits"],
    constraints: ["Best fit for hands-on builder events"],
    pastActivations: ["SF shipping night"],
    approvalRequirements: ["contact_sponsor"]
  },
  {
    id: "sponsor-notion",
    type: "sponsor",
    name: "Notion Community",
    regions: ["global", "europe", "north-america"],
    cities: ["London", "San Francisco"],
    themes: ["product", "community", "operations", "startups"],
    contactOwner: "community-partnerships",
    availableOffers: ["workspace templates", "speaker", "community playbook"],
    constraints: ["Needs clear attendee learning outcome"],
    pastActivations: ["London product ops salon"],
    approvalRequirements: ["contact_sponsor"]
  },
  {
    id: "sponsor-aws",
    type: "sponsor",
    name: "AWS Activate",
    regions: ["global", "africa"],
    cities: ["Nairobi"],
    themes: ["cloud", "startups", "founders", "infrastructure"],
    contactOwner: "startup-partnerships",
    availableOffers: ["credits", "solutions architect", "startup talk"],
    constraints: ["Founder audience required"],
    pastActivations: ["Nairobi founder cloud clinic"],
    approvalRequirements: ["contact_sponsor"]
  },
  {
    id: "collab-devrel",
    type: "collaborator",
    name: "Independent DevRel Collective",
    regions: ["global", "north-america"],
    cities: ["San Francisco"],
    themes: ["developer-tools", "community", "ai"],
    contactOwner: "maya",
    availableOffers: ["facilitators", "demo reviewers", "speaker suggestions"],
    constraints: ["Prefers collaborative event formats"],
    pastActivations: ["Demo day mentor circle"],
    approvalRequirements: ["contact_sponsor"]
  },
  {
    id: "collab-university",
    type: "collaborator",
    name: "University Builders Network",
    regions: ["europe"],
    cities: ["London"],
    themes: ["students", "product", "startups", "research"],
    contactOwner: "ava",
    availableOffers: ["student ambassadors", "campus venue options"],
    constraints: ["Academic calendar matters"],
    pastActivations: ["Student founder night"],
    approvalRequirements: ["contact_sponsor"]
  },
  {
    id: "collab-accelerator",
    type: "collaborator",
    name: "Nairobi Startup Accelerator Guild",
    regions: ["africa"],
    cities: ["Nairobi"],
    themes: ["founders", "fundraising", "startups", "community"],
    contactOwner: "amani",
    availableOffers: ["mentor panel", "investor intros", "venue partner"],
    constraints: ["Needs founder application context"],
    pastActivations: ["Pitch practice evening"],
    approvalRequirements: ["contact_sponsor"]
  }
];

export const events = [
  {
    id: "event-sf-agents",
    hubId: "hub-sf",
    title: "Agent Builder Night",
    theme: "ai developer-tools startups",
    goal: "Help local builders demo agent workflows and find collaborators.",
    audience: "AI builders, founders, and developer advocates",
    dateTime: "2026-06-11T18:30:00-07:00",
    venueLocation: "Mission workshop space",
    lifecycleStatus: "planning",
    checklist: [],
    owners: ["leader-maya", "leader-jon"],
    risks: ["Speaker lineup not confirmed", "Sponsor activation undecided"],
    recap: null
  },
  {
    id: "event-london-product",
    hubId: "hub-london",
    title: "Product Ops Salon",
    theme: "product operations community",
    goal: "Create a practical peer-learning room for product operators.",
    audience: "Product managers and operators",
    dateTime: "2026-06-18T18:00:00+01:00",
    venueLocation: "Shoreditch community room",
    lifecycleStatus: "idea",
    checklist: [],
    owners: ["leader-ava"],
    risks: ["Venue capacity unknown"],
    recap: null
  }
].map((event) => ({
  ...event,
  lifecycleStatus: lifecycleStatuses.includes(event.lifecycleStatus) ? event.lifecycleStatus : "idea"
}));

export const tasks = [
  {
    id: "task-sf-speakers",
    eventId: "event-sf-agents",
    owner: "leader-maya",
    dueDate: "2026-05-27",
    status: "open",
    source: "event_planning",
    linkage: { slackThread: null, calendarEvent: null },
    title: "Confirm two demo presenters"
  },
  {
    id: "task-sf-sponsor",
    eventId: "event-sf-agents",
    owner: "leader-jon",
    dueDate: "2026-05-29",
    status: "open",
    source: "event_planning",
    linkage: { slackThread: null, calendarEvent: null },
    title: "Choose sponsor activation package"
  }
];

export const playbooks = [
  {
    id: "event_planning",
    name: "Event planning",
    trigger: "Leader submits event idea or opens planning workspace",
    approvalGates: ["publish_event_plan", "post_slack_message", "create_calendar_event", "contact_sponsor"],
    steps: [
      "Clarify event goal, audience, theme, and local constraints",
      "Draft event brief and readiness checklist",
      "Recommend sponsors and collaborators",
      "Draft Slack planning and community messages",
      "Draft calendar hold, planning milestones, and reminders",
      "Route sensitive actions for approval"
    ]
  },
  {
    id: "post_event_follow_up",
    name: "Post-event follow-up",
    trigger: "Event moves to follow_up",
    approvalGates: ["post_slack_message", "contact_sponsor"],
    steps: [
      "Summarize attendance and outcomes",
      "Draft thank-you messages",
      "Capture sponsor outcomes",
      "Create follow-up tasks",
      "Suggest playbook improvements"
    ]
  }
];
