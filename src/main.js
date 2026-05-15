import { createEventPlan, createPostEventRecap, matchSponsors } from "./agent.js";
import { createStore } from "./store.js";
import { statusLabels } from "./types.js";

const store = createStore();
const app = document.querySelector("#app");

let selectedHubId = store.state.hubs[0].id;
let selectedEventId = store.eventsForHub(selectedHubId)[0]?.id || store.state.events[0].id;
let selectedView = "overview";

function leaderName(id) {
  return store.state.leaders.find((leader) => leader.id === id)?.name || id;
}

function hubById(id) {
  return store.state.hubs.find((hub) => hub.id === id);
}

function eventById(id) {
  return store.state.events.find((event) => event.id === id);
}

function render() {
  const hub = hubById(selectedHubId);
  const event = eventById(selectedEventId) || store.eventsForHub(hub.id)[0];
  const events = store.eventsForHub(hub.id);
  const pendingApprovals = store.state.approvals.filter((approval) => approval.status === "pending");
  const latestRun = store.state.agentRuns.find((run) => run.plan.eventBrief.title === event?.title);

  app.innerHTML = `
    <div class="shell">
      <aside class="rail">
        <div class="mark">
          <span></span>
          <div>
            <strong>Global Hub Agent</strong>
            <small>Event ops pilot</small>
          </div>
        </div>
        <nav class="nav">
          ${navButton("overview", "Hub overview")}
          ${navButton("workspace", "Event workspace")}
          ${navButton("directory", "Sponsor directory")}
          ${navButton("approvals", `Approvals ${pendingApprovals.length ? `<b>${pendingApprovals.length}</b>` : ""}`)}
          ${navButton("recaps", "Post-event recaps")}
        </nav>
        <div class="pilot-card">
          <small>Pilot hubs</small>
          ${store.state.hubs.map((item) => `
            <button class="hub-switch ${item.id === selectedHubId ? "active" : ""}" data-hub="${item.id}">
              <span>${item.city}</span>
              <em>${store.eventsForHub(item.id).length} events</em>
            </button>
          `).join("")}
        </div>
      </aside>
      <main class="main">
        <header class="topbar">
          <div>
            <p class="eyebrow">${hub.city}, ${hub.country} · ${hub.timezone}</p>
            <h1>${hub.name}</h1>
          </div>
          <div class="topbar-actions">
            <label class="location-picker">
              <span>Location</span>
              <select id="hub-select">
                ${store.state.hubs.map((item) => `<option value="${item.id}" ${item.id === selectedHubId ? "selected" : ""}>${item.city}</option>`).join("")}
              </select>
            </label>
            <button class="primary-action" id="run-copilot">Run event copilot</button>
          </div>
        </header>
        ${renderView({ hub, event, events, latestRun })}
      </main>
    </div>
  `;

  bindEvents();
}

function navButton(view, label) {
  return `<button class="nav-item ${selectedView === view ? "active" : ""}" data-view="${view}">${label}</button>`;
}

function renderView(context) {
  if (selectedView === "workspace") return renderWorkspace(context);
  if (selectedView === "directory") return renderDirectory(context);
  if (selectedView === "approvals") return renderApprovals(context);
  if (selectedView === "recaps") return renderRecaps(context);
  return renderOverview(context);
}

function renderOverview({ hub, events }) {
  const openTasks = store.state.tasks.filter((task) => events.some((event) => event.id === task.eventId) && task.status !== "done");
  const volunteerReady = hub.volunteerCandidates.filter((member) => member.availability).length;
  const partnerCount = hub.localSponsors.length + hub.potentialPartners.length;
  return `
    <section class="overview-grid">
      <article class="metric-panel">
        <span>Community members</span>
        <strong>${hub.communityMembers.toLocaleString()}</strong>
        <small>${hub.slackChannels[0]} activity source</small>
      </article>
      <article class="metric-panel">
        <span>Event formats</span>
        <strong>${hub.eventFormats.length}</strong>
        <small>GenJam, Gen&Juice, Walk&Jam, Work-In-Progress Salon</small>
      </article>
      <article class="metric-panel">
        <span>Volunteer-ready</span>
        <strong>${volunteerReady}</strong>
        <small>Likely helpers from groupchat signals</small>
      </article>
      <article class="metric-panel">
        <span>Local partners</span>
        <strong>${partnerCount}</strong>
        <small>Sponsors, brands, and partner leads</small>
      </article>
    </section>
    <section class="panel wide">
      <div class="panel-title">
        <h2>What should ${hub.city} organize next?</h2>
        <p>Cadence guidance based on when each format last happened</p>
      </div>
      <div class="format-grid">
        ${hub.eventFormats.map(renderEventFormat).join("")}
      </div>
    </section>
    <section class="split">
      <div class="panel wide">
        <div class="panel-title">
          <h2>Places to organize things</h2>
          <p>Useful locations the hub can choose from</p>
        </div>
        <div class="location-grid">
          ${hub.organizingLocations.map(renderLocationCard).join("")}
        </div>
      </div>
      <div class="panel">
        <div class="panel-title">
          <h2>Hub context</h2>
          <p>The agent reads these constraints before drafting work</p>
        </div>
        <ul class="constraint-list">
          ${hub.localConstraints.map((constraint) => `<li>${constraint}</li>`).join("")}
        </ul>
      </div>
    </section>
    <section class="split community-split">
      <div class="panel wide">
        <div class="panel-title">
          <h2>Most active members</h2>
          <p>Groupchat signals that can help identify hosts, connectors, and recurring contributors</p>
        </div>
        <div class="member-grid">
          ${hub.activeMembers.map(renderMemberCard).join("")}
        </div>
      </div>
      <div class="panel">
        <div class="panel-title">
          <h2>Likely volunteers</h2>
          <p>People to ask for specific event support</p>
        </div>
        <div class="volunteer-list">
          ${hub.volunteerCandidates.map(renderVolunteer).join("")}
        </div>
      </div>
    </section>
    <section class="split">
      <div class="panel wide">
        <div class="panel-title">
          <h2>Local sponsors and brands</h2>
          <p>Nearby organizations that can support event formats</p>
        </div>
        <div class="partner-grid">
          ${hub.localSponsors.map(renderLocalSponsor).join("")}
        </div>
      </div>
      <div class="panel">
        <div class="panel-title">
          <h2>Potential partners</h2>
          <p>Collaboration leads worth exploring</p>
        </div>
        <div class="volunteer-list">
          ${hub.potentialPartners.map((partner) => `
            <div class="volunteer">
              <strong>${partner.name}</strong>
              <span>${partner.category}</span>
              <small>${partner.reason}</small>
            </div>
          `).join("")}
        </div>
      </div>
    </section>
    <section class="split">
      <div class="panel wide">
        <div class="panel-title">
          <h2>Event pipeline</h2>
          <p>Events-first operating loop for hub leaders</p>
        </div>
        <div class="event-list">
          ${events.map(renderEventRow).join("") || `<p class="empty">No events yet for this hub.</p>`}
        </div>
      </div>
      <div class="panel">
        <div class="panel-title">
          <h2>Open tasks</h2>
          <p>${openTasks.length} active planning items</p>
        </div>
        <div class="task-list">
          ${openTasks.slice(0, 4).map((task) => `<div class="task"><span>${task.title}</span><small>${leaderName(task.owner)} · ${task.status}</small></div>`).join("") || `<p class="empty">No open tasks yet.</p>`}
        </div>
      </div>
    </section>
  `;
}

function daysSince(dateString) {
  const now = new Date("2026-05-15T12:00:00-07:00");
  const date = new Date(`${dateString}T12:00:00`);
  return Math.max(0, Math.round((now - date) / (1000 * 60 * 60 * 24)));
}

function renderEventFormat(format) {
  const days = daysSince(format.lastHeld);
  const readiness = days >= format.recommendedCadenceDays ? "Due now" : `${format.recommendedCadenceDays - days} days until ideal`;
  const urgency = days >= format.recommendedCadenceDays ? "due" : "steady";
  return `
    <article class="format-card ${urgency}">
      <span>${readiness}</span>
      <h3>${format.name}</h3>
      <p>${format.description}</p>
      <small>Last held ${days} days ago · ${format.lastHeld}</small>
    </article>
  `;
}

function renderLocationCard(location) {
  return `
    <article class="location-card">
      <span>${location.type} · ${location.neighborhood}</span>
      <h3>${location.name}</h3>
      <p>${location.notes}</p>
      <small>${location.capacity} person capacity</small>
    </article>
  `;
}

function renderMemberCard(member) {
  return `
    <article class="member-card">
      <div>
        <strong>${member.name}</strong>
        <small>${member.handle} · ${member.messages30d} msgs in 30d</small>
      </div>
      <em>${member.volunteerSignal} volunteer signal</em>
      <p>${member.interests.join(" · ")}</p>
    </article>
  `;
}

function renderVolunteer(volunteer) {
  return `
    <div class="volunteer">
      <strong>${volunteer.name}</strong>
      <span>${volunteer.fit}</span>
      <small>${volunteer.availability}</small>
    </div>
  `;
}

function renderLocalSponsor(sponsor) {
  return `
    <article class="location-card sponsor-card">
      <span>${sponsor.category}</span>
      <h3>${sponsor.name}</h3>
      <p>${sponsor.offer}</p>
    </article>
  `;
}

function renderEventRow(event) {
  return `
    <button class="event-row ${event.id === selectedEventId ? "active" : ""}" data-event="${event.id}">
      <span>
        <strong>${event.title}</strong>
        <small>${event.audience}</small>
      </span>
      <em>${statusLabels[event.lifecycleStatus]}</em>
    </button>
  `;
}

function renderWorkspace({ hub, event, latestRun }) {
  if (!event) return `<section class="panel"><p class="empty">Select a hub with an event to open the workspace.</p></section>`;
  const matches = matchSponsors({ event, hub, sponsorsCollaborators: store.state.sponsorsCollaborators });
  const tasks = store.tasksForEvent(event.id);
  const run = latestRun || createEventPlan({ event, hub, sponsorsCollaborators: store.state.sponsorsCollaborators, input: "preview only" });

  return `
    <section class="workspace">
      <div class="panel event-brief">
        <div class="panel-title">
          <h2>${event.title}</h2>
          <p>${event.goal}</p>
        </div>
        <div class="brief-grid">
          <div><span>Audience</span><strong>${event.audience}</strong></div>
          <div><span>When</span><strong>${new Date(event.dateTime).toLocaleString([], { dateStyle: "medium", timeStyle: "short" })}</strong></div>
          <div><span>Where</span><strong>${event.venueLocation}</strong></div>
          <div><span>Status</span><strong>${statusLabels[event.lifecycleStatus]}</strong></div>
        </div>
        <h3>Agent plan</h3>
        <ol class="timeline">
          ${run.plan.eventBrief.timeline.map((item) => `<li>${item}</li>`).join("")}
        </ol>
      </div>
      <div class="panel">
        <div class="panel-title">
          <h2>Readiness checklist</h2>
          <p>Generated from event planning playbook</p>
        </div>
        <div class="task-list">
          ${(tasks.length ? tasks : run.plan.checklist).map((task) => `
            <div class="task">
              <span>${task.title}</span>
              <small>${leaderName(task.owner)} · ${task.status}</small>
            </div>
          `).join("")}
        </div>
      </div>
      <div class="panel wide">
        <div class="panel-title">
          <h2>Recommended sponsors and collaborators</h2>
          <p>Matched from the curated directory</p>
        </div>
        <div class="match-grid">
          ${matches.map(renderSponsorCard).join("")}
        </div>
      </div>
    </section>
  `;
}

function renderSponsorCard(sponsor) {
  return `
    <article class="match-card">
      <span>${sponsor.type}</span>
      <h3>${sponsor.name}</h3>
      <p>${sponsor.rationale}</p>
      <small>${sponsor.availableOffers.join(" · ")}</small>
    </article>
  `;
}

function renderDirectory({ hub, event }) {
  const matches = event ? matchSponsors({ event, hub, sponsorsCollaborators: store.state.sponsorsCollaborators }) : [];
  return `
    <section class="directory-layout">
      <div class="panel wide">
        <div class="panel-title">
          <h2>Sponsor and collaborator directory</h2>
          <p>Structured source of truth for sponsor fit and constraints</p>
        </div>
        <div class="directory">
          ${store.state.sponsorsCollaborators.map((item) => `
            <article class="directory-row">
              <div>
                <strong>${item.name}</strong>
                <small>${item.type} · ${item.regions.join(", ")}</small>
              </div>
              <p>${item.availableOffers.join(" · ")}</p>
              <em>${item.constraints[0]}</em>
            </article>
          `).join("")}
        </div>
      </div>
      <div class="panel">
        <div class="panel-title">
          <h2>Current event fit</h2>
          <p>${event?.title || "No event selected"}</p>
        </div>
        ${matches.map((item) => `<div class="fit-line"><strong>${item.score}</strong><span>${item.name}</span></div>`).join("")}
      </div>
    </section>
  `;
}

function renderApprovals() {
  return `
    <section class="panel wide">
      <div class="panel-title">
        <h2>Approval queue</h2>
        <p>Draft-and-approve control plane for all sensitive actions</p>
      </div>
      <div class="approval-list">
        ${store.state.approvals.map((approval) => `
          <article class="approval ${approval.status}">
            <div>
              <span>${approval.actionType.replaceAll("_", " ")}</span>
              <h3>${approval.proposedPayload.title || approval.proposedPayload.sponsorName || approval.proposedPayload.kind || approval.proposedPayload.connector}</h3>
              <p>${approval.proposedPayload.text || approval.proposedPayload.message || approval.decisionNotes}</p>
              <small>${approval.status} · reviewer ${leaderName(approval.reviewer)}</small>
            </div>
            <div class="approval-actions">
              ${approval.status === "pending" ? `<button data-approve="${approval.id}">Approve</button><button data-reject="${approval.id}">Reject</button>` : ""}
              ${approval.status === "approved" ? `<button data-execute="${approval.id}">Execute</button>` : ""}
            </div>
          </article>
        `).join("") || `<p class="empty">Run the event copilot to generate approvals.</p>`}
      </div>
    </section>
  `;
}

function renderRecaps({ event }) {
  const preview = event ? createPostEventRecap({
    event,
    attendance: 64,
    wins: ["Sponsor intro completed", "Three new collaborators identified"],
    followUps: ["Send sponsor outcome note", "Invite demo presenters to next event"]
  }) : null;

  return `
    <section class="split">
      <div class="panel wide">
        <div class="panel-title">
          <h2>Post-event recap</h2>
          <p>Turns live events into follow-ups and playbook improvements</p>
        </div>
        ${event?.recap ? renderRecap(event.recap) : renderRecap(preview)}
      </div>
      <div class="panel">
        <div class="panel-title">
          <h2>Close the loop</h2>
          <p>Capture outcomes after the event</p>
        </div>
        <button class="primary-action full" id="complete-recap">Complete sample recap</button>
      </div>
    </section>
  `;
}

function renderRecap(recap) {
  if (!recap) return `<p class="empty">Select an event to preview a recap.</p>`;
  return `
    <div class="recap">
      <h3>${recap.summary}</h3>
      <p>${recap.attendanceNotes}</p>
      <h4>Follow-up tasks</h4>
      ${recap.followUpTasks.map((task) => `<div class="task"><span>${task.title}</span><small>${task.source}</small></div>`).join("")}
      <h4>Playbook improvements</h4>
      <ul>${recap.playbookImprovements.map((item) => `<li>${item}</li>`).join("")}</ul>
    </div>
  `;
}

function bindEvents() {
  document.querySelectorAll("[data-view]").forEach((button) => {
    button.addEventListener("click", () => {
      selectedView = button.dataset.view;
      render();
    });
  });

  document.querySelectorAll("[data-hub]").forEach((button) => {
    button.addEventListener("click", () => {
      selectedHubId = button.dataset.hub;
      selectedEventId = store.eventsForHub(selectedHubId)[0]?.id || selectedEventId;
      render();
    });
  });

  document.querySelector("#hub-select")?.addEventListener("change", (event) => {
    selectedHubId = event.target.value;
    selectedEventId = store.eventsForHub(selectedHubId)[0]?.id || selectedEventId;
    selectedView = "overview";
    render();
  });

  document.querySelectorAll("[data-event]").forEach((button) => {
    button.addEventListener("click", () => {
      selectedEventId = button.dataset.event;
      selectedView = "workspace";
      render();
    });
  });

  document.querySelector("#run-copilot")?.addEventListener("click", () => {
    store.runEventCopilot(selectedEventId, "Create plan, sponsor recommendations, Slack drafts, and Calendar drafts.");
    selectedView = "approvals";
    render();
  });

  document.querySelectorAll("[data-approve]").forEach((button) => {
    button.addEventListener("click", () => {
      store.approve(button.dataset.approve, eventById(selectedEventId).owners[0]);
      render();
    });
  });

  document.querySelectorAll("[data-reject]").forEach((button) => {
    button.addEventListener("click", () => {
      store.reject(button.dataset.reject, eventById(selectedEventId).owners[0]);
      render();
    });
  });

  document.querySelectorAll("[data-execute]").forEach((button) => {
    button.addEventListener("click", () => {
      store.execute(button.dataset.execute);
      render();
    });
  });

  document.querySelector("#complete-recap")?.addEventListener("click", () => {
    store.completeRecap(selectedEventId, {
      attendance: 64,
      wins: ["Sponsor intro completed", "Three new collaborators identified"],
      followUps: ["Send sponsor outcome note", "Invite demo presenters to next event"]
    });
    render();
  });
}

render();
