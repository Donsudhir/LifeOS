import { describe, expect, it } from "vitest";
import { captureInputSchema } from "./capture";

describe("captureInputSchema", () => {
  it("trims valid fast capture and defaults sensitivity", () => {
    const result = captureInputSchema.parse({
      rawContent: "  Define the RTO voice-agent pilot  ",
      captureKind: "task",
    });

    expect(result).toMatchObject({
      rawContent: "Define the RTO voice-agent pilot",
      captureKind: "task",
      sensitivity: "normal",
    });
  });

  it("rejects empty capture", () => {
    expect(() => captureInputSchema.parse({ rawContent: "   " })).toThrow();
  });
});