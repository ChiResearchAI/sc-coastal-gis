import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { loadDashboard, type Dashboard } from "./api";
import { ChangeChart, RankingChart } from "./charts/RankingChart";
import { classify } from "./classes";
import { headline } from "./format";
import { CountyMap } from "./map/CountyMap";
import { Legend } from "./map/Legend";
import { About } from "./panels/About";
import { Headlines, ProfileTables } from "./panels/Profile";
import { useRoute } from "./route";

const TITLE = "South Carolina Coastal Counties";

export function App() {
  const [data, setData] = useState<Dashboard>();
  const [failed, setFailed] = useState(false);
  useEffect(() => { loadDashboard().then(setData, () => setFailed(true)); }, []);

  if (failed)
    return (
      <main className="alone">
        <h1>{TITLE}</h1>
        <calcite-notice open kind="danger" icon="exclamation-mark-triangle">
          <div slot="message">The figures couldn't be loaded. Refresh the page to try again.</div>
        </calcite-notice>
      </main>
    );
  if (!data) return <main className="alone"><h1>{TITLE}</h1><calcite-loader label="Loading the figures" /></main>;
  return <Loaded data={data} />;
}

function Loaded({ data }: { data: Dashboard }) {
  const [route, go] = useRoute();
  const details = useRef<HTMLDivElement>(null);
  const arrived = useRef(false);
  const indicator = data.indicators.find((i) => i.key === route.indicator) ?? data.indicators[0];
  const county = data.counties.find((c) => c.fips === route.county) ?? null;
  const fips = county?.fips ?? null;
  const classes = useMemo(() => classify(indicator.counties), [indicator]);
  const nameOf = useCallback((id: string) => data.counties.find((c) => c.fips === id)?.name ?? id, [data]);
  const groups = [...new Set(data.indicators.map((i) => i.group))];
  const mapLabel = `Map of the eight coastal counties shaded by ${indicator.label}. ${headline(indicator, nameOf)}`;

  useEffect(() => { document.title = county ? `${county.name} County | ${TITLE}` : `${indicator.label} | ${TITLE}`; }, [county, indicator]);
  // Take keyboard and screen-reader users to the county once they choose it, but not on first load.
  useEffect(() => {
    if (arrived.current && fips) details.current?.focus();
    arrived.current = true;
  }, [fips, route.report]);

  const comparison = (
    <section className="keep">
      <h2>{county ? `${indicator.label} by county` : "How the counties compare"}</h2>
      <p>{headline(indicator, nameOf)}</p>
      <p className="note">{indicator.description} Source: {indicator.sourceName}, {indicator.period}.</p>
      <RankingChart indicator={indicator} selected={fips} nameOf={nameOf} />
    </section>
  );

  if (route.report && county)
    return (
      <main className="report">
        <div className="actions no-print">
          <calcite-button appearance="outline" iconStart="chevron-left" onClick={() => go({ report: false })}>Back to the dashboard</calcite-button>
          <calcite-button iconStart="print" onClick={() => print()}>Print or save as PDF</calcite-button>
        </div>
        <header>
          <p>{TITLE}: county profile</p>
          <h1>{county.name} County</h1>
        </header>
        <Headlines data={data} fips={county.fips} />
        <figure className="map-picture">
          <CountyMap key={`${indicator.key}-${fips}`} classes={classes} selected={fips} label={mapLabel} />
          <figcaption><Legend indicator={indicator} classes={classes} />Base map: Esri and its data providers.</figcaption>
        </figure>
        <ProfileTables data={data} fips={county.fips} />
        {comparison}
        <About sources={data.sources} />
      </main>
    );

  return (
    <div className="app">
      <a className="skip" href="#panel">Skip the map</a>
      <header className="top">
        <a href="/">{TITLE}</a>
        <span>An independent site by CHIRESEARCH TECHNOLOGIES, LLC. Not a State website.</span>
      </header>
      <section className="map" aria-label="Map">
        <CountyMap classes={classes} selected={fips} label={mapLabel} onSelect={(id) => go({ county: id })} />
        <div className="map-key"><Legend indicator={indicator} classes={classes} /></div>
      </section>
      <main id="panel" className="panel">
        <div className="choices">
          <label>
            Show on the map
            <select value={indicator.key} onChange={(e) => go({ indicator: e.target.value })}>
              {groups.map((g) => (
                <optgroup key={g} label={g}>
                  {data.indicators.filter((i) => i.group === g).map((i) => <option key={i.key} value={i.key}>{i.label}</option>)}
                </optgroup>
              ))}
            </select>
          </label>
          <label>
            County
            <select value={fips ?? ""} onChange={(e) => go({ county: e.target.value || null })}>
              <option value="">All eight counties</option>
              {data.counties.map((c) => <option key={c.fips} value={c.fips}>{c.name}</option>)}
            </select>
          </label>
        </div>
        <div ref={details} tabIndex={-1} className="details">
          {county ? (
            <>
              <h1>{county.name} County</h1>
              <Headlines data={data} fips={county.fips} />
              <calcite-button iconStart="file-report" onClick={() => go({ report: true })}>Open the county report</calcite-button>
              {comparison}
              <ProfileTables data={data} fips={county.fips} />
            </>
          ) : (
            <>
              <h1>{indicator.label}</h1>
              {comparison}
              {indicator.earlierPeriod && (
                <section>
                  <h2>Change since {indicator.earlierPeriod}</h2>
                  <ChangeChart indicator={indicator} nameOf={nameOf} />
                </section>
              )}
            </>
          )}
        </div>
        <About sources={data.sources} />
      </main>
    </div>
  );
}
