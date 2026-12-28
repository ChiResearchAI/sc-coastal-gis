import { describe, expect, it } from "vitest";
import { matchParcels } from "./matchParcels";

const parcel = (id: number, pin: string | null, altPin: string | null) => ({ id, pin, altPin, county: "Beaufort", beachName: "Harbor Island" });
const all = [parcel(1, "R30002000A01370000", null), parcel(2, null, "5710100027"), parcel(3, "R40000000", "R3000")];

describe("matchParcels", () => {
  it("ignores spaces, dashes and case", () => expect(matchParcels(all, "r300 020-00a 0137").map((p) => p.id)).toEqual([1]));
  it("looks at both numbers", () => expect(matchParcels(all, "R300").map((p) => p.id)).toEqual([1, 3]));
  it("needs four characters", () => expect(matchParcels(all, "R3-0")).toEqual([]));
  it("stops at 20", () => expect(matchParcels(Array.from({ length: 30 }, (_, i) => parcel(i, "12345", null)), "1234")).toHaveLength(20));
});
