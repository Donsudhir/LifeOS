import {
  boolean,
  index,
  integer,
  jsonb,
  numeric,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
} from "drizzle-orm/pg-core";

export const profiles = pgTable("profiles", {
  id: uuid("id").primaryKey(),
  email: text("email").notNull(),
  displayName: text("display_name"),
  isOwner: boolean("is_owner").notNull().default(false),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const consentRecords = pgTable(
  "consent_records",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    ownerId: uuid("owner_id").notNull(),
    consentType: text("consent_type").notNull(),
    scope: jsonb("scope").$type<Record<string, unknown>>().notNull(),
    status: text("status").notNull().default("granted"),
    grantedAt: timestamp("granted_at", { withTimezone: true }).notNull().defaultNow(),
    revokedAt: timestamp("revoked_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [index("consent_records_owner_id_idx").on(table.ownerId)],
);

export const sources = pgTable(
  "sources",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    ownerId: uuid("owner_id").notNull(),
    kind: text("kind").notNull(),
    rawText: text("raw_text"),
    sourceUrl: text("source_url"),
    storagePath: text("storage_path"),
    contentHash: text("content_hash"),
    sensitivity: text("sensitivity").notNull().default("normal"),
    metadata: jsonb("metadata").$type<Record<string, unknown>>().notNull(),
    capturedAt: timestamp("captured_at", { withTimezone: true }).notNull().defaultNow(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    index("sources_owner_captured_at_idx").on(table.ownerId, table.capturedAt),
    index("sources_owner_content_hash_idx").on(table.ownerId, table.contentHash),
  ],
);

export const inboxItems = pgTable(
  "inbox_items",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    ownerId: uuid("owner_id").notNull(),
    sourceId: uuid("source_id").notNull(),
    status: text("status").notNull().default("unprocessed"),
    captureKind: text("capture_kind"),
    summary: text("summary"),
    promotedEntityType: text("promoted_entity_type"),
    promotedEntityId: uuid("promoted_entity_id"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    index("inbox_items_owner_status_idx").on(table.ownerId, table.status),
    uniqueIndex("inbox_items_source_id_unique").on(table.sourceId),
  ],
);

export const tasks = pgTable(
  "tasks",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    ownerId: uuid("owner_id").notNull(),
    sourceId: uuid("source_id"),
    projectId: uuid("project_id"),
    area: text("area"),
    title: text("title").notNull(),
    description: text("description"),
    status: text("status").notNull().default("open"),
    urgency: text("urgency").notNull().default("later"),
    priority: integer("priority").notNull().default(0),
    dueAt: timestamp("due_at", { withTimezone: true }),
    estimatedMinutes: integer("estimated_minutes"),
    energy: text("energy"),
    isNextAction: boolean("is_next_action").notNull().default(false),
    isAmbiguous: boolean("is_ambiguous").notNull().default(false),
    blocker: text("blocker"),
    completedAt: timestamp("completed_at", { withTimezone: true }),
    completionReason: text("completion_reason"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    index("tasks_owner_status_due_idx").on(table.ownerId, table.status, table.dueAt),
    index("tasks_owner_urgency_idx").on(table.ownerId, table.urgency),
  ],
);

export const calendarBlocks = pgTable(
  "calendar_blocks",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    ownerId: uuid("owner_id").notNull(),
    taskId: uuid("task_id"),
    title: text("title").notNull(),
    startsAt: timestamp("starts_at", { withTimezone: true }).notNull(),
    endsAt: timestamp("ends_at", { withTimezone: true }).notNull(),
    timezone: text("timezone").notNull(),
    blockType: text("block_type").notNull(),
    status: text("status").notNull().default("planned"),
    flexibility: text("flexibility").notNull().default("flexible"),
    source: text("source").notNull().default("manual"),
    rescheduleReason: text("reschedule_reason"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    index("calendar_blocks_owner_starts_at_idx").on(table.ownerId, table.startsAt),
    index("calendar_blocks_task_id_idx").on(table.taskId),
  ],
);

export const aiProcessingResults = pgTable(
  "ai_processing_results",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    ownerId: uuid("owner_id").notNull(),
    sourceId: uuid("source_id").notNull(),
    inboxItemId: uuid("inbox_item_id").notNull(),
    processingVersion: text("processing_version").notNull(),
    provider: text("provider").notNull(),
    model: text("model").notNull(),
    result: jsonb("result").$type<Record<string, unknown>>().notNull(),
    confidence: numeric("confidence", { precision: 4, scale: 3 }).notNull(),
    consequenceLevel: text("consequence_level").notNull(),
    sensitivityAssessment: text("sensitivity_assessment").notNull(),
    status: text("status").notNull().default("completed"),
    errorDetails: jsonb("error_details").$type<Record<string, unknown>>(),
    processedAt: timestamp("processed_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    index("ai_processing_results_source_id_idx").on(table.sourceId),
    index("ai_processing_results_inbox_item_id_idx").on(table.inboxItemId),
  ],
);

export const reviewQueueItems = pgTable(
  "review_queue_items",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    ownerId: uuid("owner_id").notNull(),
    processingResultId: uuid("processing_result_id").notNull(),
    reasonForReview: text("reason_for_review").notNull(),
    suggestedAction: text("suggested_action").notNull(),
    priority: integer("priority").notNull().default(0),
    status: text("status").notNull().default("pending"),
    outcomeReason: text("outcome_reason"),
    reviewedAt: timestamp("reviewed_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    index("review_queue_owner_status_idx").on(table.ownerId, table.status),
    uniqueIndex("review_queue_processing_result_unique").on(table.processingResultId),
  ],
);

export const knowledgeLinks = pgTable(
  "knowledge_links",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    ownerId: uuid("owner_id").notNull(),
    sourceEntityType: text("source_entity_type").notNull(),
    sourceEntityId: uuid("source_entity_id").notNull(),
    targetEntityType: text("target_entity_type").notNull(),
    targetEntityId: uuid("target_entity_id").notNull(),
    relationshipType: text("relationship_type").notNull(),
    confidence: numeric("confidence", { precision: 4, scale: 3 }),
    createdBy: text("created_by").notNull(),
    note: text("note"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    index("knowledge_links_owner_source_idx").on(
      table.ownerId,
      table.sourceEntityType,
      table.sourceEntityId,
    ),
    index("knowledge_links_owner_target_idx").on(
      table.ownerId,
      table.targetEntityType,
      table.targetEntityId,
    ),
  ],
);

export const timelineEvents = pgTable(
  "timeline_events",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    ownerId: uuid("owner_id").notNull(),
    entityType: text("entity_type").notNull(),
    entityId: uuid("entity_id").notNull(),
    eventType: text("event_type").notNull(),
    actorType: text("actor_type").notNull(),
    actorReference: text("actor_reference"),
    reason: text("reason"),
    beforeState: jsonb("before_state").$type<Record<string, unknown>>(),
    afterState: jsonb("after_state").$type<Record<string, unknown>>(),
    sourceId: uuid("source_id"),
    correlationId: uuid("correlation_id").notNull(),
    occurredAt: timestamp("occurred_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    index("timeline_events_owner_occurred_at_idx").on(table.ownerId, table.occurredAt),
    index("timeline_events_entity_idx").on(table.entityType, table.entityId),
  ],
);

export const outboxJobs = pgTable(
  "outbox_jobs",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    ownerId: uuid("owner_id").notNull(),
    jobKind: text("job_kind").notNull(),
    idempotencyKey: text("idempotency_key").notNull(),
    payload: jsonb("payload").$type<Record<string, unknown>>().notNull(),
    status: text("status").notNull().default("pending"),
    attempts: integer("attempts").notNull().default(0),
    availableAt: timestamp("available_at", { withTimezone: true }).notNull().defaultNow(),
    completedAt: timestamp("completed_at", { withTimezone: true }),
    lastError: text("last_error"),
    correlationId: uuid("correlation_id").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    uniqueIndex("outbox_jobs_idempotency_key_unique").on(table.idempotencyKey),
    index("outbox_jobs_status_available_at_idx").on(table.status, table.availableAt),
  ],
);