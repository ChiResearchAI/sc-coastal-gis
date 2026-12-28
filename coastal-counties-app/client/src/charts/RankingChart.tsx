import { useMemo } from "react";
import type { Indicator } from "../api";
import { axis, change, headline, margin, value } from "../format";
import { Chart, INK } from "./Chart";

interface Props { indicator: Indicator; selected: string | null; nameOf: (fips: string) => string }

const base = (names: string[], selectedName?: string) => ({
  type: "category", inverse: true, data: names, axisTick: { show: false }, axisLine: { show: false, onZero: false },
  axisLabel: {
    interval: 0, margin: 10, fontSize: 13, color: INK.secondary,
    formatter: (name: string) => (name === selectedName ? `{on|${name}}` : name),
    rich: { on: { fontWeight: 700, color: INK.primary, fontSize: 13 } },
  },
});

/** Every county's figure, highest first, with the state's figure as a line where that is a fair comparison. */
export function RankingChart({ indicator, selected, nameOf }: Props) {
  const { unit, state } = indicator;
  const ranked = useMemo(() => [...indicator.counties].sort((a, b) => b.value - a.value), [indicator]);
  const showState = state !== null && unit !== "Count" && unit !== "Density";
  const option = useMemo(() => ({
    grid: { left: 96, right: 92, top: showState ? 28 : 8, bottom: 28 },
    tooltip: { trigger: "item", formatter: (p: { dataIndex: number; componentType: string }) =>
      p.componentType === "series" ? `${nameOf(ranked[p.dataIndex].fips)}: ${value(ranked[p.dataIndex].value, unit)}` : "" },
    xAxis: {
      type: "value", splitNumber: 4, axisLabel: { color: INK.secondary, formatter: (n: number) => axis(n, unit) },
      splitLine: { lineStyle: { color: INK.grid } },
    },
    yAxis: base(ranked.map((f) => nameOf(f.fips)), selected ? nameOf(selected) : undefined),
    series: [{
      type: "bar", barWidth: 16,
      label: { show: true, position: "right", color: INK.primary, backgroundColor: "#fff", padding: [1, 2], formatter: (p: { dataIndex: number }) => value(ranked[p.dataIndex].value, unit) },
      data: ranked.map((f) => ({
        value: f.value,
        itemStyle: { color: selected && f.fips !== selected ? INK.muted : INK.accent, borderRadius: [0, 4, 4, 0] },
      })),
      markLine: showState ? {
        silent: true, symbol: "none", z: 1, data: [{ xAxis: state.value }], // behind the bars and their labels
        lineStyle: { color: INK.primary, type: "dashed", width: 1.5 },
        label: { position: "start", formatter: `State ${value(state.value, unit)}`, color: INK.primary },
      } : undefined,
    }],
  }), [ranked, unit, state, showState, selected, nameOf]);

  const hasMargins = ranked.some((f) => margin(f.margin, unit));
  const hasRatings = ranked.some((f) => f.rating);
  const rows = state ? [...ranked, state] : ranked;
  return (
    <figure>
      <Chart option={option} height={ranked.length * 30 + 48} label={`Bar chart of ${indicator.label} by county. ${headline(indicator, nameOf)}`} />
      <details>
        <summary>Show these figures as a table</summary>
        <div className="scroll" tabIndex={0} role="region" aria-label={`Table of ${indicator.label}`}>
          <table>
            <caption>{indicator.label}, {indicator.period}</caption>
            <thead>
              <tr>
                <th scope="col">Place</th><th scope="col">Figure</th>
                {hasMargins && <th scope="col">Margin of error</th>}
                {hasRatings && <th scope="col">FEMA rating</th>}
                {indicator.earlierPeriod && <><th scope="col">{indicator.earlierPeriod}</th><th scope="col">Change</th></>}
              </tr>
            </thead>
            <tbody>
              {rows.map((f) => (
                <tr key={f.fips}>
                  <th scope="row">{f === state ? "South Carolina" : nameOf(f.fips)}</th>
                  <td>{value(f.value, unit)}</td>
                  {hasMargins && <td>{margin(f.margin, unit) || "None given"}</td>}
                  {hasRatings && <td>{f.rating ?? "None given"}</td>}
                  {indicator.earlierPeriod && <><td>{f.earlier === null ? "None" : value(f.earlier, unit)}</td><td>{change(f, unit)}</td></>}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </figure>
  );
}

const CHANGE_UNIT = { Count: "percent", Density: "percent", Dollars: "percent", Percent: "percentage points", Years: "years" };

/** How far each county moved. Changes inside the margin of error are drawn gray and labeled as unclear. */
export function ChangeChart({ indicator, nameOf }: Omit<Props, "selected">) {
  const { unit } = indicator;
  const ranked = useMemo(
    () => indicator.counties.filter((f) => f.change !== null).sort((a, b) => b.change! - a.change!), [indicator]);
  const option = useMemo(() => ({
    grid: { left: 96, right: 116, top: 8, bottom: 44 },
    tooltip: { trigger: "item", formatter: (p: { dataIndex: number }) => `${nameOf(ranked[p.dataIndex].fips)}: ${change(ranked[p.dataIndex], unit)}` },
    xAxis: {
      type: "value", splitNumber: 4, name: `Change in ${CHANGE_UNIT[unit]}`, nameLocation: "middle", nameGap: 28,
      nameTextStyle: { color: INK.secondary }, axisLabel: { color: INK.secondary }, splitLine: { lineStyle: { color: INK.grid } },
    },
    yAxis: base(ranked.map((f) => nameOf(f.fips))),
    series: [{
      type: "bar", barWidth: 16,
      label: { show: true, position: "right", color: INK.primary, formatter: (p: { dataIndex: number }) => change(ranked[p.dataIndex], unit) },
      data: ranked.map((f) => ({
        value: Number(f.change!.toFixed(2)),
        itemStyle: { color: f.changeIsClear ? INK.accent : INK.muted, borderRadius: f.change! < 0 ? [4, 0, 0, 4] : [0, 4, 4, 0] },
      })),
    }],
  }), [ranked, unit, nameOf]);
  const summary = ranked.map((f) => `${nameOf(f.fips)}: ${change(f, unit)}`).join(". ");
  return <Chart option={option} height={ranked.length * 30 + 56} label={`Bar chart of change by county. ${summary}.`} />;
}
