import type { Dashboard, Indicator } from "../api";
import { change, margin, value } from "../format";

const HEADLINES = ["population", "homes", "homeValue", "hurricane"];

const figure = (indicator: Indicator, fips: string) => indicator.counties.find((f) => f.fips === fips);

export function Headlines({ data, fips }: { data: Dashboard; fips: string }) {
  return (
    <dl className="tiles">
      {HEADLINES.map((key) => {
        const indicator = data.indicators.find((i) => i.key === key)!;
        const f = figure(indicator, fips);
        return (
          <div key={key}>
            <dt>{indicator.label}</dt>
            <dd>{f ? value(f.value, indicator.unit) : "Not published"}</dd>
          </div>
        );
      })}
    </dl>
  );
}

/** Every indicator for one county, beside the state's figure. */
export function ProfileTables({ data, fips }: { data: Dashboard; fips: string }) {
  const groups = [...new Set(data.indicators.map((i) => i.group))];
  return groups.map((group) => {
    const indicators = data.indicators.filter((i) => i.group === group);
    const compared = indicators.some((i) => i.earlierPeriod);
    const rated = indicators.some((i) => figure(i, fips)?.rating);
    return (
      <section key={group} className="keep">
        <h2>{group}</h2>
        <div className="scroll" tabIndex={0} role="region" aria-label={`${group} table`}>
          <table>
            <caption>
              {indicators[0].sourceName}, {indicators[0].period}
              {compared && `. Change is since ${indicators.find((i) => i.earlierPeriod)!.earlierPeriod}`}
            </caption>
            <thead>
              <tr>
                <th scope="col">Indicator</th><th scope="col">County</th>
                {rated ? <th scope="col">FEMA rating</th> : <th scope="col">State</th>}
                {compared && <th scope="col">Change in the county</th>}
              </tr>
            </thead>
            <tbody>
              {indicators.map((i) => {
                const f = figure(i, fips);
                return (
                  <tr key={i.key}>
                    <th scope="row">{i.label}</th>
                    <td>{f ? <>{value(f.value, i.unit)} <span className="margin">{margin(f.margin, i.unit)}</span></> : "Not published"}</td>
                    {rated ? <td>{f?.rating ?? "None given"}</td> : <td>{i.state ? value(i.state.value, i.unit) : "Not published"}</td>}
                    {compared && <td>{f ? change(f, i.unit) : ""}</td>}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    );
  });
}
