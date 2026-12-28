import { describe, expect, it } from "vitest";
import type { LineFinding } from "./api";
import { describePosition, feet, parcelLabel, rate } from "./format";

const finding: LineFinding = {
  linesInEffect: "May 2018", position: "LandwardOfSetback", baselineFt: 70, setbackFt: 20,
  zone: "Standard", shorelineYear: null, rateFtPerYr: -1.2,
};

describe("wording", () => {
  it("always names the direction of a rate", () => {
    expect(rate(-1.24)).toBe("1.2 ft per year of erosion");
    expect(rate(0.9)).toBe("0.9 ft per year of accretion");
    expect(rate(-0.02)).toBe("0.0 ft per year");
    expect(rate(null)).toBe("No rate published");
  });

  it("does not round a small gap down to zero", () => expect(feet(0.4)).toBe("less than 1 foot"));

  it("says when a beach has no setback line", () =>
    expect(describePosition({ ...finding, setbackFt: null }).heading).toBe("No setback line is published here"));

  it("falls back when a parcel has no number", () =>
    expect(parcelLabel({ id: 7, pin: null, altPin: null, county: "", beachName: "" })).toContain("map record 7"));
});
