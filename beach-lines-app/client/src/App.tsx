import { useEffect, useRef, useState } from "react";
import { api, type About } from "./api";
import { ComparisonChart } from "./charts/ComparisonChart";
import { number, parcelLabel } from "./format";
import { BeachMap } from "./map/BeachMap";
import { Legend } from "./map/Legend";
import { Disclaimer } from "./panels/Disclaimer";
import { Access, BeachLines, NourishmentHistory, ParcelLines } from "./panels/Findings";
import { Search } from "./panels/Search";
import { Report } from "./report/Report";
import { useRoute, type Selection } from "./selection";
import { useSnapshot, type Snapshot } from "./useSnapshot";

function Details({ snapshot, onReport }: { snapshot: Snapshot; onReport: () => void }) {
  const { beach } = snapshot;
  const parcel = snapshot.kind === "parcel" ? snapshot.parcel : undefined;
  return (
    <>
      <h1>{parcel ? parcelLabel(parcel.parcel) : beach.beach.name}</h1>
      {parcel && <p>{beach.beach.name}, {parcel.parcel.county} County. About {number(parcel.areaSqFt)} square feet.</p>}
      <calcite-button iconStart="file-report" onClick={onReport}>Open the snapshot report</calcite-button>
      {parcel && <ParcelLines parcel={parcel} />}
      <BeachLines beach={beach} />
      <section>
        <h2>How this beach compares</h2>
        <ComparisonChart beaches={beach.comparison} selectedId={beach.beach.id} />
      </section>
      <NourishmentHistory beach={beach} />
      <Access beach={beach} parcel={parcel} />
    </>
  );
}

function Welcome() {
  return (
    <>
      <h1>See where the State's beachfront lines fall</h1>
      <p>
        South Carolina draws two lines along its ocean beaches: a <strong>baseline</strong>, and a{" "}
        <strong>setback line</strong> on its landward side. Search for a place, or select a parcel on the map, to see
        where the lines fall, how fast that shoreline is changing, and how it compares with other beaches.
      </p>
    </>
  );
}

export function App() {
  const [route, go] = useRoute();
  const [showEarlier, setShowEarlier] = useState(false);
  const [about, setAbout] = useState<About>();
  const details = useRef<HTMLDivElement>(null);
  const result = useSnapshot(route.selection);
  const snapshot = result.state === "ready" ? result.snapshot : null;

  useEffect(() => { api.about().then(setAbout, () => undefined); }, []);

  // Take keyboard and screen-reader users to the answer once it arrives.
  useEffect(() => { if (snapshot) details.current?.focus({ preventScroll: false }); }, [snapshot]);

  useEffect(() => {
    const name = snapshot && (snapshot.kind === "parcel" ? parcelLabel(snapshot.parcel.parcel) : snapshot.beach.beach.name);
    document.title = name ? `${name} | South Carolina Beach Lines` : "South Carolina Beach Lines";
  }, [snapshot]);

  const select = (selection: Selection) => go({ selection, report: false });

  if (route.report && snapshot)
    return <Report snapshot={snapshot} selection={route.selection} onBack={() => select(route.selection)} />;

  return (
    <div className="app">
      <a className="skip" href="#panel">Skip the map</a>
      <header className="top">
        <a href={import.meta.env.BASE_URL}>South Carolina Beach Lines</a>
        <span>An independent site by CHIRESEARCH TECHNOLOGIES, LLC. Not a State website.</span>
      </header>
      <section className="map" aria-label="Map">
        <BeachMap selection={route.selection} showEarlier={showEarlier} onSelect={select} />
        <div className="map-key">
          <Legend showEarlier={showEarlier} />
          <label>
            <input type="checkbox" checked={showEarlier} onChange={(e) => setShowEarlier(e.target.checked)} />
            Show the lines replaced on July 24, 2026
          </label>
        </div>
      </section>
      <main id="panel" className="panel">
        <Search onSelect={select} />
        <div ref={details} tabIndex={-1} className="details" aria-busy={result.state === "loading"}>
          {result.state === "idle" && <Welcome />}
          {result.state === "loading" && <calcite-loader label="Loading the snapshot" />}
          {result.state === "failed" && (
            <calcite-notice open kind="danger" icon="exclamation-mark-triangle">
              <div slot="message">That place couldn't be loaded. Try again, or search for another.</div>
            </calcite-notice>
          )}
          {snapshot && <Details snapshot={snapshot} onReport={() => go({ ...route, report: true })} />}
        </div>
        <Disclaimer sources={about?.sources ?? []} />
      </main>
    </div>
  );
}
