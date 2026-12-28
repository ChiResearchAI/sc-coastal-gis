import { describe, expect, it } from "vitest";
import type { Figure, Indicator } from "./api";
import { classify } from "./classes";
import { axis, change, headline, margin, value } from "./format";
import { href, read } from "./route";

const fig = (fips: string, v: number, more: Partial<Figure> = {}): Figure =>
  ({ fips, value: v, margin: null, rating: null, earlier: null, earlierMargin: null, change: null, changeIsClear: null, ...more });

describe("map classes", () => {
  it("puts eight counties into four pairs", () => {
    const classes = classify([8, 1, 7, 2, 6, 3, 5, 4].map((v) => fig(String(v), v)));
    expect(classes.map((c) => c.fips)).toEqual([["1", "2"], ["3", "4"], ["5", "6"], ["7", "8"]]);
  });
  it("never splits equal figures", () => {
    const classes = classify([1, 2, 2, 3, 4, 5, 6, 7].map((v, i) => fig(String(i), v)));
    expect(classes.filter((c) => c.low <= 2 && c.high >= 2)).toHaveLength(1);
    expect(classes.flatMap((c) => c.fips)).toHaveLength(8);
  });
});

describe("wording", () => {
  it("formats each unit", () => {
    expect(value(414711, "Count")).toBe("414,711");
    expect(value(281333148, "Dollars")).toBe("$281.3 million");
    expect(value(999_960, "Dollars")).toBe("$1.0 million");
    expect(value(84320, "Dollars")).toBe("$84,320");
    expect(axis(300_000_000, "Dollars")).toBe("$300M");
    expect(margin(0, "Count")).toBe("");
    expect(margin(0.46, "Percent")).toBe("± 0.5");
  });
  it("does not report an unclear change as a change", () => {
    expect(change(fig("1", 1, { change: 2, changeIsClear: false }), "Percent")).toBe("No clear change");
    expect(change(fig("1", 1, { change: -2, changeIsClear: true }), "Percent")).toBe("Down 2.0 points");
    expect(change(fig("1", 1), "Percent")).toBe("Not compared");
  });
  it("leaves the state out of a headline about totals", () => {
    const base = { counties: [fig("a", 1), fig("b", 2)], state: fig("45", 3) } as Indicator;
    expect(headline({ ...base, unit: "Count" }, (f) => f)).not.toContain("state");
    expect(headline({ ...base, unit: "Percent" }, (f) => f)).toContain("whole state is 3.0%");
  });
});

it("addresses survive a round trip", () => {
  const route = { indicator: "seasonal", county: "45051", report: true };
  expect(read(href(route).slice(1))).toEqual(route);
  expect(href({ indicator: "population", county: null, report: false })).toBe("/");
});
