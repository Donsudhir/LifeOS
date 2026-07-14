import { describe, expect, it } from "vitest";
import {
  CaptureRepository,
  captureInboxItem,
} from "./capture-inbox-item";

type RecordedWrite = {
  kind: string;
  payload: Record<string, unknown>;
};

function createRepository(writes: RecordedWrite[]): CaptureRepository {
  return {
    transaction: async (operation) => operation(),
    insertSource: async (input) => {
      writes.push({ kind: "source", payload: input });
    },
    insertInboxItem: async (input) => {
      writes.push({ kind: "inbox", payload: input });
    },
    insertTimelineEvent: async (input) => {
      writes.push({ kind: "timeline", payload: input });
    },
    insertOutboxJob: async (input) => {
      writes.push({ kind: "outbox", payload: input });
    },
  };
}

describe("captureInboxItem", () => {
  it("persists source, inbox state, audit history, and an opaque processing job", async () => {
    const writes: RecordedWrite[] = [];
    const ids = ["source-1", "inbox-1", "timeline-1", "outbox-1"];
    const result = await captureInboxItem(
      createRepository(writes),
      {
        ownerId: "owner-1",
        hasHighlySensitiveMemoryConsent: false,
        correlationId: "correlation-1",
        now: new Date("2026-07-14T09:30:00.000Z"),
        createId: () => ids.shift() ?? "unexpected-id",
      },
      {
        rawContent: "Define the RTO voice-agent pilot",
        captureKind: "task",
      },
    );

    expect(result).toEqual({
      ok: true,
      data: {
        sourceId: "source-1",
        inboxItemId: "inbox-1",
        outboxJobId: "outbox-1",
      },
      correlationId: "correlation-1",
    });
    expect(writes.map((write) => write.kind)).toEqual([
      "source",
      "inbox",
      "timeline",
      "outbox",
    ]);
    expect(writes[3]?.payload).toMatchObject({
      payload: {
        sourceId: "source-1",
        inboxItemId: "inbox-1",
      },
    });
    expect(JSON.stringify(writes[3]?.payload)).not.toContain("Define the RTO voice-agent pilot");
  });

  it("requires consent before storing highly sensitive capture", async () => {
    const writes: RecordedWrite[] = [];
    const result = await captureInboxItem(
      createRepository(writes),
      {
        ownerId: "owner-1",
        hasHighlySensitiveMemoryConsent: false,
        correlationId: "correlation-2",
      },
      {
        rawContent: "Highly sensitive record",
        sensitivity: "highly_sensitive",
      },
    );

    expect(result).toEqual({
      ok: false,
      code: "CONSENT_REQUIRED",
      message: "Explicit consent is required before storing highly sensitive memory.",
      correlationId: "correlation-2",
    });
    expect(writes).toHaveLength(0);
  });
});