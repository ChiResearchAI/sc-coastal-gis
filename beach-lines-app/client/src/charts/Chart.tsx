import { BarChart } from "echarts/charts";
import { GridComponent, MarkLineComponent, TooltipComponent } from "echarts/components";
import * as echarts from "echarts/core";
import { SVGRenderer } from "echarts/renderers";
import { useEffect, useRef } from "react";

echarts.use([BarChart, GridComponent, MarkLineComponent, TooltipComponent, SVGRenderer]);

export const INK = { primary: "#191919", secondary: "#595959", grid: "#e4e4e4", accent: "#257de0", muted: "#b9c3c9" };

interface Props { option: echarts.EChartsCoreOption; height: number; label: string }

/** The picture is one labelled image to assistive technology; the table beside it holds the values. */
export function Chart({ option, height, label }: Props) {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const chart = echarts.init(host.current!, null, { renderer: "svg" });
    chart.setOption({ animation: false, textStyle: { fontFamily: "Avenir Next, Avenir, Segoe UI, system-ui, sans-serif" }, ...option });
    const observer = new ResizeObserver(() => chart.resize());
    observer.observe(host.current!);
    return () => { observer.disconnect(); chart.dispose(); };
  }, [option]);
  return <div ref={host} role="img" aria-label={label} style={{ height }} />;
}
