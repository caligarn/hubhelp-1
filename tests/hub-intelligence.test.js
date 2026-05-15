import assert from "node:assert/strict";
import test from "node:test";

import { hubs } from "../src/data.js";

const requiredFormats = ["GenJam", "Gen&Juice", "Walk&Jam", "Work-In-Progress Salon"];

test("each pilot hub has the required intelligence data", () => {
  for (const hub of hubs) {
    assert.ok(hub.communityMembers > 0, `${hub.id} needs a member count`);
    assert.deepEqual(hub.eventFormats.map((format) => format.name), requiredFormats);
    assert.ok(hub.eventFormats.every((format) => format.lastHeld && format.recommendedCadenceDays > 0));
    assert.ok(hub.organizingLocations.length >= 3, `${hub.id} needs organizing locations`);
    assert.ok(hub.activeMembers.length >= 3, `${hub.id} needs active groupchat members`);
    assert.ok(hub.volunteerCandidates.length >= 3, `${hub.id} needs volunteer candidates`);
    assert.ok(hub.localSponsors.length >= 2, `${hub.id} needs local sponsors`);
    assert.ok(hub.potentialPartners.length >= 2, `${hub.id} needs potential partners`);
  }
});

