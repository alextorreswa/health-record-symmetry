import { describe, it, expect } from "vitest";
import { createHealthRecord } from "./HealthRecordNode.js";
import { isHealthRecordSymmetric } from "./isHealthRecordSymmetric.js";

describe("isHealthRecordSymmetric", () => {
  // Normal cases
  it("returns true for an odd-length symmetric health record", () => {
    const head = createHealthRecord([80, 90, 100, 90, 80]);
    expect(isHealthRecordSymmetric(head)).toBe(true);
  });

  it("returns true for an even-length symmetric health record", () => {
    const head = createHealthRecord([70, 85, 85, 70]);
    expect(isHealthRecordSymmetric(head)).toBe(true);
  });

  it("returns false for a non-symmetric health record", () => {
    const head = createHealthRecord([72, 80, 95, 100]);
    expect(isHealthRecordSymmetric(head)).toBe(false);
  });

  // Edge cases
  it("returns true for an empty health record", () => {
    const head = createHealthRecord([]);
    expect(isHealthRecordSymmetric(head)).toBe(true);
  });

  it("returns true for one health metric", () => {
    const head = createHealthRecord([88]);
    expect(isHealthRecordSymmetric(head)).toBe(true);
  });

  it("returns false for two different health metrics", () => {
    const head = createHealthRecord([88, 90]);
    expect(isHealthRecordSymmetric(head)).toBe(false);
  });
});