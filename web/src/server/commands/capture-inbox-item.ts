import { randomUUID } from "node:crypto";
import { CaptureInput, captureInputSchema } from "@/contracts/capture";

export type CaptureCommandFailure = {
  ok: false;
  code: "CONSENT_REQUIRED" | "VALIDATION_FAILED";
  message: string;
  correlationId: string;
};

export type CaptureCommandSuccess = {
  ok: true;
  data: {
    sourceId: string;
    inboxItemId: string;
    outboxJobId: string;
  };
  correlationId: string;
};

export type CaptureCommandResult = CaptureCommandSuccess | CaptureCommandFailure;

export type CaptureCommandContext = {
  ownerId: string;
  hasHighlySensitiveMemoryConsent: boolean;
  correlationId?: string;
  now?: Date;
  createId?: () => string;
};

export type SourceInsert = {
  id: string;
  ownerId: string;
  kind: "manual";
  rawText: string;
  sourceUrl?: string;
  sensitivity: CaptureInput["sensitivity"];
  capturedAt: Date;
};

export type InboxItemInsert = {
  id: string;
  ownerId: string;
  sourceId: string;
  captureKind?: CaptureInput["captureKind"];
  status: "unprocessed";
};

export type TimelineEventInsert = {
  id: string;
  ownerId: string;
  entityType: "source";
  entityId: string;
  eventType: "captured";
  actorType: "user";
  sourceId: string;
  correlationId: string;
  occurredAt: Date;
  afterState: {
    inboxItemId: string;
    sensitivity: CaptureInput["sensitivity"];
  };
};

export type OutboxJobInsert = {
  id: string;
  ownerId: string;
  jobKind: "process_capture";
  idempotencyKey: string;
  payload: {
    sourceId: string;
    inboxItemId: string;
  };
  correlationId: string;
};

export interface CaptureRepository {
  transaction<T>(operation: () => Promise<T>): Promise<T>;
  insertSource(input: SourceInsert): Promise<void>;
  insertInboxItem(input: InboxItemInsert): Promise<void>;
  insertTimelineEvent(input: TimelineEventInsert): Promise<void>;
  insertOutboxJob(input: OutboxJobInsert): Promise<void>;
}

export async function captureInboxItem(
  repository: CaptureRepository,
  context: CaptureCommandContext,
  input: unknown,
): Promise<CaptureCommandResult> {
  const parsedInput = captureInputSchema.safeParse(input);
  const correlationId = context.correlationId ?? randomUUID();

  if (!parsedInput.success) {
    return {
      ok: false,
      code: "VALIDATION_FAILED",
      message: "Capture content is invalid.",
      correlationId,
    };
  }

  if (
    parsedInput.data.sensitivity === "highly_sensitive" &&
    !context.hasHighlySensitiveMemoryConsent
  ) {
    return {
      ok: false,
      code: "CONSENT_REQUIRED",
      message: "Explicit consent is required before storing highly sensitive memory.",
      correlationId,
    };
  }

  const createId = context.createId ?? randomUUID;
  const now = context.now ?? new Date();
  const sourceId = createId();
  const inboxItemId = createId();
  const timelineEventId = createId();
  const outboxJobId = createId();
  const capture = parsedInput.data;

  await repository.transaction(async () => {
    await repository.insertSource({
      id: sourceId,
      ownerId: context.ownerId,
      kind: "manual",
      rawText: capture.rawContent,
      sourceUrl: capture.sourceUrl,
      sensitivity: capture.sensitivity,
      capturedAt: capture.capturedAt ?? now,
    });
    await repository.insertInboxItem({
      id: inboxItemId,
      ownerId: context.ownerId,
      sourceId,
      captureKind: capture.captureKind,
      status: "unprocessed",
    });
    await repository.insertTimelineEvent({
      id: timelineEventId,
      ownerId: context.ownerId,
      entityType: "source",
      entityId: sourceId,
      eventType: "captured",
      actorType: "user",
      sourceId,
      correlationId,
      occurredAt: now,
      afterState: {
        inboxItemId,
        sensitivity: capture.sensitivity,
      },
    });
    await repository.insertOutboxJob({
      id: outboxJobId,
      ownerId: context.ownerId,
      jobKind: "process_capture",
      idempotencyKey: `process_capture:${sourceId}`,
      payload: {
        sourceId,
        inboxItemId,
      },
      correlationId,
    });
  });

  return {
    ok: true,
    data: {
      sourceId,
      inboxItemId,
      outboxJobId,
    },
    correlationId,
  };
}