const express = require("express");
const router = express.Router();
const { container } = require("../config/db");
const crypto = require("crypto");

function cleanText(text) {
  if (text === null || text === undefined) return "";
  return String(text).trim().replace(/\s+/g, " ");
}

function normalizePhone(value) {
  if (!value) return "";

  let s = String(value).trim();

  if (s.endsWith(".0")) {
    s = s.slice(0, -2);
  }

  s = s.replace(/[^\d+]/g, "");

  if (s.startsWith("+972")) {
    s = "0" + s.slice(4);
  } else if (s.startsWith("972")) {
    s = "0" + s.slice(3);
  }

  if (s.length === 9 && !s.startsWith("0")) {
    s = "0" + s;
  }

  return s;
}

function getEventIdFromRequest(req) {
  return String(req.query.eventId || req.body.eventId || "").trim();
}

function mapParticipant(participant) {
  if (!participant) return null;

  const resolvedJob =
    participant.jobTitle ||
    participant.job ||
    participant.rawData?.["تعريف مهني"] ||
    participant.rawData?.["العمل"] ||
    participant.rawData?.["תפקיד"] ||
    participant.rawData?.["Job"] ||
    participant.rawData?.["job"] ||
    "";
  const resolvedLinkedIn =
  participant.linkedinUrl ||
  participant.linkedInUrl ||
  participant.LinkedIn ||
  participant.rawData?.LinkedIn ||
  participant.rawData?.linkedinUrl ||
  participant.rawData?.linkedInUrl ||
  participant.rawData?.["LinkedIn"] ||
  participant.rawData?.["لينكدإن"] ||
  "";
  

  return {
    id: participant.id,
    eventId: participant.eventId || null,
    rowNumber: participant.rowNumber || 0,
    name: participant.name || "",
    name_i18n: participant.translated?.name || {
  original: participant.name || "",
  ar: participant.name || "",
  en: participant.name || "",
  he: participant.name || "",
},

    phoneNumber: normalizePhone(participant.phoneNumber),
    phone: normalizePhone(participant.phoneNumber),

    jobTitle: resolvedJob,
    job: resolvedJob,
    jobTitle_i18n: participant.translated?.jobTitle || {
    original: resolvedJob || "",
    ar: resolvedJob || "",
    en: resolvedJob || "",
    he: resolvedJob || "",
},

    academicResume: participant.academicResume || "",
    academic: participant.academicResume || "",

    professionalResume: participant.professionalResume || "",
    professional: participant.professionalResume || "",

    personalResume: participant.personalResume || "",
    personal: participant.personalResume || "",

    iWantToMeet: participant.iWantToMeet || "",

    photoUrl: participant.photoUrl || "",
    image: participant.photoUrl || "",
    linkedinUrl: resolvedLinkedIn,
    linkedInUrl: resolvedLinkedIn,

    rawData: participant.rawData || {},
    hidden: Boolean(participant.hidden),
    interactions: participant.interactions || {
  saved: participant.saved || [],
  met: participant.met || [],
  skipped: participant.skipped || [],
  skippedReasons: participant.skippedReasons || {},
},

saved: participant.interactions?.saved || participant.saved || [],
met: participant.interactions?.met || participant.met || [],
skipped: participant.interactions?.skipped || participant.skipped || [],
 skippedReasons: participant.interactions?.skippedReasons || participant.skippedReasons || {},
  };
}

async function getParticipantById(id, eventId) {
  const querySpec = {
    query: `
      SELECT TOP 1 * FROM c
      WHERE c.id = @id
      AND c.eventId = @eventId
    `,
    parameters: [
      { name: "@id", value: String(id).trim() },
      { name: "@eventId", value: String(eventId).trim() },
    ],
  };

  const { resources } = await container.items
    .query(querySpec, { enableCrossPartitionQuery: true })
    .fetchAll();

  return resources[0] || null;
}

function sleepMs(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function replaceParticipant(participant) {
  let lastError;

  for (let attempt = 1; attempt <= 5; attempt++) {
    try {
      const { resource } = await container
        .item(participant.id, participant.eventId)
        .replace(participant);

      return resource;
    } catch (error) {
      lastError = error;

      const isRateLimit =
        error.code === 429 ||
        error.statusCode === 429 ||
        String(error.message || "").includes("request rate is too large");

      if (!isRateLimit || attempt === 5) {
        throw error;
      }

      const retryAfterMs =
        Number(error.retryAfterInMs) ||
        Number(error.retryAfterMs) ||
        300 * attempt;

      console.log(
        `Cosmos 429 retry ${attempt}/5 for participant ${participant.id}, waiting ${retryAfterMs}ms`
      );

      await sleepMs(retryAfterMs);
    }
  }

  throw lastError;
}

async function getParticipantByPhone(phone, eventId) {
  const normalizedPhone = normalizePhone(phone);

  const querySpec = {
    query: `
      SELECT * FROM c
      WHERE c.eventId = @eventId
      AND c.phoneNumber = @phone
    `,
    parameters: [
      { name: "@eventId", value: eventId },
      { name: "@phone", value: normalizedPhone },
    ],
  };

  const { resources } = await container.items
    .query(querySpec, { enableCrossPartitionQuery: true })
    .fetchAll();

  if (resources.length) {
    return resources[0];
  }

  const allQuery = {
    query: "SELECT * FROM c WHERE c.eventId = @eventId",
    parameters: [{ name: "@eventId", value: eventId }],
  };

  const { resources: allParticipants } = await container.items
    .query(allQuery, { enableCrossPartitionQuery: true })
    .fetchAll();

  return (
    allParticipants.find(
      (participant) =>
        participant.eventId === eventId &&
        normalizePhone(participant.phoneNumber) === normalizedPhone
    ) || null
  );
}

async function getParticipantsByIds(ids, eventId) {
  if (!ids || !ids.length) return [];

  const querySpec = {
    query: `
      SELECT * FROM c
      WHERE c.eventId = @eventId
      AND ARRAY_CONTAINS(@ids, c.id)
    `,
    parameters: [
      { name: "@eventId", value: eventId },
      { name: "@ids", value: ids },
    ],
  };

  const { resources } = await container.items
    .query(querySpec, { enableCrossPartitionQuery: true })
    .fetchAll();

  return resources;
}

// Get all participants
router.get("/", async (req, res) => {
  try {
    const eventId = getEventIdFromRequest(req);

    if (!eventId) {
      return res.status(400).json({ message: "eventId is required" });
    }

    const querySpec = {
      query: "SELECT * FROM c WHERE c.eventId = @eventId",
      parameters: [{ name: "@eventId", value: eventId }],
    };

    const { resources } = await container.items
      .query(querySpec, { enableCrossPartitionQuery: true })
      .fetchAll();

    return res.json(resources.map(mapParticipant));
  } catch (error) {
    return res.status(500).json({
      message: "Failed to get participants",
      error: error.message,
    });
  }
});

// Get participant by phone
router.get("/phone/:phone", async (req, res) => {
  try {
    const eventId = getEventIdFromRequest(req);

    if (!eventId) {
      return res.status(400).json({ message: "eventId is required" });
    }

    const participant = await getParticipantByPhone(req.params.phone, eventId);

    if (!participant) {
      return res.status(404).json({ message: "Participant not found" });
    }

    return res.json(mapParticipant(participant));
  } catch (error) {
    return res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
});

// Get participant by row number
router.get("/number/:num", async (req, res) => {
  try {
    const eventId = getEventIdFromRequest(req);
    const rowNumber = parseInt(req.params.num, 10);

    if (!eventId) {
      return res.status(400).json({ message: "eventId is required" });
    }

    if (isNaN(rowNumber)) {
      return res.status(400).json({ message: "Invalid row number" });
    }

    const querySpec = {
      query: `
        SELECT TOP 1 * FROM c
        WHERE c.eventId = @eventId
        AND c.rowNumber = @rowNumber
      `,
      parameters: [
        { name: "@eventId", value: eventId },
        { name: "@rowNumber", value: rowNumber },
      ],
    };

    const { resources } = await container.items
      .query(querySpec, { enableCrossPartitionQuery: true })
      .fetchAll();

    const participant = resources[0];

    if (!participant) {
      return res.status(404).json({ message: "Participant not found" });
    }

    return res.json(mapParticipant(participant));
  } catch (error) {
    return res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
});

// Create participant
router.post("/", async (req, res) => {
  try {
    const body = req.body;

    const newParticipant = {
      id: crypto.randomUUID(),
      eventId: body.eventId || "",
      rowNumber: body.rowNumber || 0,
      name: body.name || "",
      phoneNumber: normalizePhone(body.phoneNumber || body.phone || ""),
      jobTitle: body.jobTitle || "",
      academicResume: body.academicResume || "",
      professionalResume: body.professionalResume || "",
      personalResume: body.personalResume || "",
      iWantToMeet: body.iWantToMeet || "",
      photoUrl: body.photoUrl || "",
      linkedinUrl: req.body.linkedinUrl || '',
      rawData: body.rawData || {},
      hidden: false,
      interactions: {
  saved: [],
  met: [],
  skipped: [],
},
    };

    await container.items.create(newParticipant);

    return res.status(201).json({
      participant: mapParticipant(newParticipant),
    });
  } catch (error) {
    return res.status(500).json({
      message: "Create participant failed",
      error: error.message,
    });
  }
});

// Update participant profile
router.put("/:id", async (req, res) => {
  try {
    const eventId = getEventIdFromRequest(req);

    if (!eventId) {
      return res.status(400).json({ message: "eventId is required" });
    }

    const participant = await getParticipantById(req.params.id, eventId);

    if (!participant) {
      return res.status(404).json({ message: "Participant not found" });
    }

    const fieldMap = {
      name: "name",

      job: "jobTitle",
      jobTitle: "jobTitle",

      academic: "academicResume",
      academicResume: "academicResume",

      professional: "professionalResume",
      professionalResume: "professionalResume",

      personal: "personalResume",
      personalResume: "personalResume",

      image: "photoUrl",
      photoUrl: "photoUrl",
      linkedinUrl: "linkedinUrl",

      iWantToMeet: "iWantToMeet",
    };

    for (const [bodyField, docField] of Object.entries(fieldMap)) {
      if (Object.prototype.hasOwnProperty.call(req.body, bodyField)) {
        participant[docField] = cleanText(req.body[bodyField]);
      }
    }

    const updated = await replaceParticipant(participant);

    return res.json({
      message: "Profile updated successfully",
      participant: mapParticipant(updated),
      refreshMatches: true,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Update profile failed",
      error: error.message,
    });
  }
});

// Hide / unhide participant profile
router.patch("/:id/privacy", async (req, res) => {
  try {
    const eventId = getEventIdFromRequest(req);

    if (!eventId) {
      return res.status(400).json({ message: "eventId is required" });
    }

    const participant = await getParticipantById(req.params.id, eventId);

    if (!participant) {
      return res.status(404).json({ message: "Participant not found" });
    }

    participant.hidden = Boolean(req.body.hidden);

    const updated = await replaceParticipant(participant);

    return res.json({
      message: participant.hidden
        ? "Profile hidden successfully"
        : "Profile is visible again",
      participant: mapParticipant(updated),
    });
  } catch (error) {
    return res.status(500).json({
      message: "Privacy update failed",
      error: error.message,
    });
  }
});

// Delete participant personal data
router.delete("/:id", async (req, res) => {
  try {
    const eventId = getEventIdFromRequest(req);

    if (!eventId) {
      return res.status(400).json({ message: "eventId is required" });
    }

    const participant = await getParticipantById(req.params.id, eventId);

    if (!participant) {
      return res.status(404).json({ message: "Participant not found" });
    }

    participant.name = "";
    participant.jobTitle = "";
    participant.academicResume = "";
    participant.professionalResume = "";
    participant.personalResume = "";
    participant.iWantToMeet = "";
    participant.photoUrl = "";
    participant.linkedinUrl = "";
    participant.hidden = true;

    const updated = await replaceParticipant(participant);

    return res.json({
      message: "Participant data removed successfully",
      participant: mapParticipant(updated),
    });
  } catch (error) {
    return res.status(500).json({
      message: "Delete participant data failed",
      error: error.message,
    });
  }
});

// Get saved list ids
router.get("/:id/saved", async (req, res) => {
  try {
    const eventId = getEventIdFromRequest(req);

    if (!eventId) {
      return res.status(400).json({ message: "eventId is required" });
    }

    const participant = await getParticipantById(req.params.id, eventId);

    if (!participant) {
      return res.status(404).json({ message: "Participant not found" });
    }

    return res.json({
  saved: participant.interactions?.saved || participant.saved || [],
});
  } catch (error) {
    return res.status(500).json({
      message: "Get saved failed",
      error: error.message,
    });
  }
});

// Get saved full data
router.get("/:id/saved/full", async (req, res) => {
  try {
    const eventId = getEventIdFromRequest(req);

    if (!eventId) {
      return res.status(400).json({ message: "eventId is required" });
    }

    const participant = await getParticipantById(req.params.id, eventId);

    if (!participant) {
      return res.status(404).json({ message: "Participant not found" });
    }

    const savedIds = participant.interactions?.saved || participant.saved || [];
    const savedParticipants = await getParticipantsByIds(savedIds, eventId);

    return res.json(
  savedParticipants
    .filter(p => !p.hidden)
    .map(mapParticipant)
);
  } catch (error) {
    return res.status(500).json({
      message: "Get saved full failed",
      error: error.message,
    });
  }
});

// Get met list ids
router.get("/:id/met", async (req, res) => {
  try {
    const eventId = getEventIdFromRequest(req);

    if (!eventId) {
      return res.status(400).json({ message: "eventId is required" });
    }

    const participant = await getParticipantById(req.params.id, eventId);

    if (!participant) {
      return res.status(404).json({ message: "Participant not found" });
    }

    return res.json({
  met: participant.interactions?.met || participant.met || [],
});
  } catch (error) {
    return res.status(500).json({
      message: "Get met failed",
      error: error.message,
    });
  }
});

// Get met full data
router.get("/:id/met/full", async (req, res) => {
  try {
    const eventId = getEventIdFromRequest(req);

    if (!eventId) {
      return res.status(400).json({ message: "eventId is required" });
    }

    const participant = await getParticipantById(req.params.id, eventId);

    if (!participant) {
      return res.status(404).json({ message: "Participant not found" });
    }

    const metIds = participant.interactions?.met || participant.met || [];
    const metParticipants = await getParticipantsByIds(metIds, eventId);

    return res.json(
  metParticipants
    .filter(p => !p.hidden)
    .map(mapParticipant)
);
  } catch (error) {
    return res.status(500).json({
      message: "Get met full failed",
      error: error.message,
    });
  }
});

// Save participant
router.post("/:id/save/:targetId", async (req, res) => {
  try {
    const eventId = getEventIdFromRequest(req);
    const { id, targetId } = req.params;

    if (!eventId) {
      return res.status(400).json({ message: "eventId is required" });
    }

    if (id === targetId) {
      return res.status(400).json({ message: "Cannot save yourself" });
    }

    const participant = await getParticipantById(id, eventId);
    if (!participant) {
      return res.status(404).json({ message: "Participant not found" });
    }

    const targetParticipant = await getParticipantById(targetId, eventId);
    if (!targetParticipant) {
      return res.status(404).json({ message: "Target participant not found" });
    }

   participant.interactions = participant.interactions || {
  saved: [],
  met: [],
  skipped: [],
};

participant.interactions.saved = participant.interactions.saved || [];

if (!participant.interactions.saved.includes(targetId)) {
  participant.interactions.saved.push(targetId);
}

    const updated = await replaceParticipant(participant);

    return res.json({
      message: "Saved successfully",
      saved: updated.interactions?.saved || [],
    });
  } catch (error) {
    return res.status(500).json({
      message: "Save failed",
      error: error.message,
    });
  }
});

// Unsave participant
router.delete("/:id/save/:targetId", async (req, res) => {
  try {
    const eventId = getEventIdFromRequest(req);
    const { id, targetId } = req.params;

    if (!eventId) {
      return res.status(400).json({ message: "eventId is required" });
    }

    const participant = await getParticipantById(id, eventId);
    if (!participant) {
      return res.status(404).json({ message: "Participant not found" });
    }

    participant.interactions = participant.interactions || {
  saved: [],
  met: [],
  skipped: [],
};

participant.interactions.saved = (participant.interactions.saved || []).filter(
  (item) => item !== targetId
);

    const updated = await replaceParticipant(participant);

    return res.json({
      message: "Removed from saved successfully",
      saved: updated.interactions?.saved || [],
    });
  } catch (error) {
    return res.status(500).json({
      message: "Unsave failed",
      error: error.message,
    });
  }
});

// Mark met
router.post("/:id/met/:targetId", async (req, res) => {
  try {
    const eventId = getEventIdFromRequest(req);
    const { id, targetId } = req.params;

    if (!eventId) {
      return res.status(400).json({ message: "eventId is required" });
    }

    if (id === targetId) {
      return res.status(400).json({ message: "Cannot mark yourself as met" });
    }

    const participant = await getParticipantById(id, eventId);
    if (!participant) {
      return res.status(404).json({ message: "Participant not found" });
    }

    const targetParticipant = await getParticipantById(targetId, eventId);
    if (!targetParticipant) {
      return res.status(404).json({ message: "Target participant not found" });
    }

    participant.interactions = participant.interactions || {
  saved: [],
  met: [],
  skipped: [],
};

participant.interactions.met = participant.interactions.met || [];

if (!participant.interactions.met.includes(targetId)) {
  participant.interactions.met.push(targetId);
}

    const updated = await replaceParticipant(participant);

    return res.json({
      message: "Met saved successfully",
      met: updated.interactions?.met || [],
    });
  } catch (error) {
    return res.status(500).json({
      message: "Met failed",
      error: error.message,
    });
  }
});

// Unmark met
router.delete("/:id/met/:targetId", async (req, res) => {
  try {
    const eventId = getEventIdFromRequest(req);
    const { id, targetId } = req.params;

    if (!eventId) {
      return res.status(400).json({ message: "eventId is required" });
    }

    const participant = await getParticipantById(id, eventId);
    if (!participant) {
      return res.status(404).json({ message: "Participant not found" });
    }

    participant.interactions = participant.interactions || {
  saved: [],
  met: [],
  skipped: [],
};

participant.interactions.met = (participant.interactions.met || []).filter(
  (item) => item !== targetId
);

    const updated = await replaceParticipant(participant);

    return res.json({
      message: "Removed from met successfully",
      met: updated.interactions?.met || [],
    });
  } catch (error) {
    return res.status(500).json({
      message: "Unmet failed",
      error: error.message,
    });
  }
});
router.get("/:id/skipped", async (req, res) => {
  try {
    const eventId = getEventIdFromRequest(req);

    if (!eventId) {
      return res.status(400).json({ message: "eventId is required" });
    }

    const participant = await getParticipantById(req.params.id, eventId);

    if (!participant) {
      return res.status(404).json({ message: "Participant not found" });
    }

    return res.json({
  skipped: participant.interactions?.skipped || participant.skipped || [],
});
  } catch (error) {
    return res.status(500).json({
      message: "Get skipped failed",
      error: error.message,
    });
  }
});
router.post("/:id/skipped/:targetId", async (req, res) => {
  try {
    const eventId = getEventIdFromRequest(req);
    const { id, targetId } = req.params;

    if (!eventId) {
      return res.status(400).json({ message: "eventId is required" });
    }

    if (id === targetId) {
      return res.status(400).json({ message: "Cannot skip yourself" });
    }

    const participant = await getParticipantById(id, eventId);
    if (!participant) {
      return res.status(404).json({ message: "Participant not found" });
    }

    const targetParticipant = await getParticipantById(targetId, eventId);
    if (!targetParticipant) {
      return res.status(404).json({ message: "Target participant not found" });
    }

    participant.interactions = participant.interactions || {
  saved: [],
  met: [],
  skipped: [],
};

participant.interactions.skipped = participant.interactions.skipped || [];
    participant.interactions.skippedReasons =
  participant.interactions.skippedReasons || {};

if (!participant.interactions.skipped.includes(targetId)) {
  participant.interactions.skipped.push(targetId);
}
const reason = String(req.body?.reason || "").trim();

participant.interactions.skippedReasons[targetId] = {
  reason,
  skippedAt: new Date().toISOString(),
};
    

    const updated = await replaceParticipant(participant);

    return res.json({
      message: "Skipped successfully",
      skipped: updated.interactions?.skipped || [],
    });
  } catch (error) {
    return res.status(500).json({
      message: "Skip failed",
      error: error.message,
    });
  }
});
router.delete("/:id/skipped/:targetId", async (req, res) => {
  try {
    const eventId = getEventIdFromRequest(req);
    const { id, targetId } = req.params;

    if (!eventId) {
      return res.status(400).json({ message: "eventId is required" });
    }

    const participant = await getParticipantById(id, eventId);
    if (!participant) {
      return res.status(404).json({ message: "Participant not found" });
    }

    participant.interactions = participant.interactions || {
  saved: [],
  met: [],
  skipped: [],
};

participant.interactions.skipped = (participant.interactions.skipped || []).filter(
  (item) => item !== targetId
);
    if (participant.interactions.skippedReasons) {
  delete participant.interactions.skippedReasons[targetId];
}

    const updated = await replaceParticipant(participant);

    return res.json({
      message: "Removed from skipped successfully",
      skipped: updated.interactions?.skipped || [],
    });
  } catch (error) {
    return res.status(500).json({
      message: "Unskip failed",
      error: error.message,
    });
  }
});

// Get participant by id
router.get("/:id", async (req, res) => {
  try {
    const eventId = getEventIdFromRequest(req);

    if (!eventId) {
      return res.status(400).json({ message: "eventId is required" });
    }

    const participant = await getParticipantById(req.params.id, eventId);

    if (!participant) {
      return res.status(404).json({ message: "Participant not found" });
    }

    return res.json(mapParticipant(participant));
  } catch (error) {
    return res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
});
router.post("/admin/migrate-interactions", async (req, res) => {
  try {
    const eventId = getEventIdFromRequest(req);

    if (!eventId) {
      return res.status(400).json({ message: "eventId is required" });
    }

    const querySpec = {
      query: "SELECT * FROM c WHERE c.eventId = @eventId",
      parameters: [{ name: "@eventId", value: eventId }],
    };

    const { resources } = await container.items
      .query(querySpec, { enableCrossPartitionQuery: true })
      .fetchAll();

    let updatedCount = 0;

    for (const participant of resources) {
      participant.interactions = {
        saved: participant.interactions?.saved || participant.saved || [],
        met: participant.interactions?.met || participant.met || [],
        skipped: participant.interactions?.skipped || participant.skipped || [],
      };

      delete participant.saved;
      delete participant.met;
      delete participant.skipped;

      await replaceParticipant(participant);
      updatedCount++;
    }

    return res.json({
      message: "Interactions migrated successfully",
      updatedCount,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Migration failed",
      error: error.message,
    });
  }
});

module.exports = router;

