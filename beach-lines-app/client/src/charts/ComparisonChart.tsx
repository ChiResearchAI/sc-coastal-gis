import { useMemo } from "react";
import type { BeachRate } from "../api";
import { rate } from "../format";
import { Chart, INK } from "./Chart";

export function ComparisonChart({ beaches, selectedId }: { beaches: BeachRate[]; selectedId: number }) {
  const selected = beaches.find((b) => b.beachId === selectedId);
  const option = useMemo(() => ({
    grid: { left: 172, right: 44, top: 8, bottom: 40 },
    tooltip: { trigger: "item", formatter: (p: { dataIndex: number }) =>
      `${beaches[p.dataIndex].name}: ${rate(beaches[p.dataIndex].medianFtPerYr)}` },
    xAxis: {
      type: "value", name: "Feet per year (erosion is negative)", nameLocation: "middle", nameGap: 26,
      nameTextStyle: { color: INK.secondary }, axisLabel: { color: INK.secondary },
      splitLine: { lineStyle: { color: INK.grid } },
    },
    yAxis: {
      type: "category", inverse: true, data: beaches.map((b) => b.name),
      axisTick: { show: false }, axisLine: { show: false, onZero: false },
      axisLabel: {
        interval: 0, margin: 10, fontSize: 12,
        formatter: (name: string) => (name === selected?.name ? `{on|${name}}` : name),
        color: INK.secondary, rich: { on: { fontWeight: 700, color: INK.primary, fontSize: 12 } },
      },
    },
    series: [{
      type: "bar", barWidth: 9,
      data: beaches.map((b) => ({
        value: Number(b.medianFtPerYr.toFixed(2)),
        itemStyle: {
          color: b.beachId === selectedId ? INK.accent : INK.muted,
          borderRadius: b.medianFtPerYr < 0 ? [4, 0, 0, 4] : [0, 4, 4, 0],
        },
        label: b.beachId === selectedId
          ? { show: true, position: b.medianFtPerYr < 0 ? "left" : "right", formatter: "{c}", color: INK.primary, fontWeight: 700 }
          : undefined,
      })),
      markLine: {
        silent: true, symbol: "none", label: { show: false },
        lineStyle: { color: INK.secondary, type: "solid", width: 1 }, data: [{ xAxis: 0 }],
      },
    }],
  }), [beaches, selectedId, selected?.name]);

  return (
    <figure>
      <Chart
        option={option} height={beaches.length * 19 + 48}
        label={`Bar chart of the typical long-term shoreline change rate for ${beaches.length} beaches.` +
          (selected ? ` ${selected.name}: ${rate(selected.medianFtPerYr)}.` : "")}
      />
      <details>
        <summary>Show these rates as a table</summary>
        <table>
          <caption>Typical long-term rate by beach, most erosion first</caption>
          <thead><tr><th scope="col">Beach</th><th scope="col">Rate</th></tr></thead>
          <tbody>
            {beaches.map((b) => <tr key={b.beachId}><th scope="row">{b.name}</th><td>{rate(b.medianFtPerYr)}</td></tr>)}
          </tbody>
        </table>
      </details>
    </figure>
  );
}
