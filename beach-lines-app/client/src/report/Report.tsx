import type MapView from "@arcgis/core/views/MapView.js";
import { whenOnce } from "@arcgis/core/core/reactiveUtils.js";
import { useState } from "react";
import { ComparisonChart } from "../charts/ComparisonChart";
import { parcelLabel, number } from "../format";
import { BeachMap } from "../map/BeachMap";
import { Legend } from "../map/Legend";
import { Disclaimer } from "../panels/Disclaimer";
import { Access, BeachLines, NourishmentHistory, ParcelLines } from "../panels/Findings";
import type { Selection } from "../selection";
import type { Snapshot } from "../useSnapshot";

/** The view goes quiet for a moment between moving and asking for new tiles and lines, so wait for it to stay quiet. */
async function settled(view: MapView) {
  await Promise.all(view.map!.allLayers.filter((l) => l.visible).map((l) => view.whenLayerView(l).catch(() => null)));
  for (let quiet = 0; quiet < 5;) {
    await whenOnce(() => !view.updating);
    await new Promise((resolve) => setTimeout(resolve, 200));
    quiet = view.updating ? 0 : quiet + 1;
  }
}

/** Shows the live map until it has drawn, then keeps a still picture that prints reliably. */
function MapPicture({ selection, alt, showEarlier }: { selection: Selection; alt: string; showEarlier: boolean }) {
  const [picture, setPicture] = useState<string>();
  const capture = async (view: MapView) => {
    await settled(view);
    setPicture((await view.takeScreenshot({ width: 1400, height: 700 })).dataUrl);
  };
  return (
    <figure className="map-picture">
      {picture
        ? <img src={picture} alt={alt} />
        : <div className="live"><BeachMap selection={selection} showEarlier={showEarlier} onDrawn={capture} /></div>}
      <figcaption>
        <Legend showEarlier={showEarlier} />
        Aerial imagery: USGS The National Map. The photo can make lines look shifted.
      </figcaption>
    </figure>
  );
}

interface Props { snapshot: Snapshot; selection: Selection; onBack: () => void }

export function Report({ snapshot, selection, onBack }: Props) {
  const { beach } = snapshot;
  const parcel = snapshot.kind === "parcel" ? snapshot.parcel : undefined;
  const title = parcel ? parcelLabel(parcel.parcel) : beach.beach.name;
  return (
    <main className="report">
      <div className="actions no-print">
        <calcite-button appearance="outline" iconStart="chevron-left" onClick={onBack}>Back to the map</calcite-button>
        <calcite-button iconStart="print" onClick={() => print()}>Print or save as PDF</calcite-button>
      </div>
      <header>
        <p>South Carolina Beach Lines: snapshot report</p>
        <h1>{title}</h1>
        {parcel && <p>{beach.beach.name}, {parcel.parcel.county} County. About {number(parcel.areaSqFt)} square feet.</p>}
      </header>
      <MapPicture
        selection={selection} showEarlier={!!parcel?.previous}
        alt={`Aerial map of ${title} with the baseline and setback line drawn on it. The findings below describe where they fall.`}
      />
      {parcel && <ParcelLines parcel={parcel} />}
      <BeachLines beach={beach} />
      <section className="keep">
        <h2>How this beach compares</h2>
        <ComparisonChart beaches={beach.comparison} selectedId={beach.beach.id} />
      </section>
      <NourishmentHistory beach={beach} />
      <Access beach={beach} parcel={parcel} />
      <Disclaimer sources={beach.sources} />
    </main>
  );
}
