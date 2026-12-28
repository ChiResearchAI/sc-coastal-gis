import type { BeachSnapshot, LineFinding, ParcelSnapshot } from "../api";
import { describePosition, feet, miles, number, rate } from "../format";

function Fact({ term, children }: { term: string; children: React.ReactNode }) {
  return <div><dt>{term}</dt><dd>{children}</dd></div>;
}

function LineFacts({ finding }: { finding: LineFinding }) {
  return (
    <dl className="facts">
      {finding.baselineFt !== null && (
        <Fact term="Baseline">{finding.baselineFt === 0 ? "Crosses the parcel" : `${feet(finding.baselineFt)} away`}</Fact>
      )}
      {finding.setbackFt !== null && (
        <Fact term="Setback line">{finding.setbackFt === 0 ? "Crosses the parcel" : `${feet(finding.setbackFt)} away`}</Fact>
      )}
      <Fact term="Long-term rate at the nearest setback line">{rate(finding.rateFtPerYr)}</Fact>
      {finding.zone && <Fact term="Beach zone">{finding.zone}</Fact>}
      {finding.shorelineYear && <Fact term="Shoreline year used for the baseline">{finding.shorelineYear}</Fact>}
    </dl>
  );
}

export function ParcelLines({ parcel }: { parcel: ParcelSnapshot }) {
  const now = describePosition(parcel.current);
  const before = parcel.previous && describePosition(parcel.previous);
  return (
    <section>
      <h2>Beachfront lines on this parcel</h2>
      <p className="finding"><strong>{now.heading}.</strong> {now.detail}</p>
      <p className="in-effect">Lines in effect since {parcel.current.linesInEffect}</p>
      <LineFacts finding={parcel.current} />
      {parcel.previous && before && (
        <>
          <h3>Under the earlier lines</h3>
          <p><strong>{before.heading}.</strong> {before.detail} These lines applied before July 24, 2026.</p>
          <LineFacts finding={parcel.previous} />
        </>
      )}
    </section>
  );
}

export function BeachLines({ beach }: { beach: BeachSnapshot }) {
  const { rates } = beach;
  return (
    <section>
      <h2>Shoreline change at {beach.beach.name}</h2>
      {rates.medianFtPerYr === null ? (
        <p>The State's map service has no setback line or long-term rate for this beach.</p>
      ) : (
        <p>
          The typical long-term rate here is <strong>{rate(rates.medianFtPerYr)}</strong>. Rates along the beach run
          from {rate(rates.minFtPerYr)} to {rate(rates.maxFtPerYr)}.
        </p>
      )}
      <dl className="facts">
        <Fact term="Lines in effect since">{beach.beach.linesInEffect}</Fact>
        <Fact term="Length of baseline">{miles(beach.baselineMiles)}</Fact>
        {beach.zones.map((z) => <Fact key={z.zone} term={`${z.zone} zone`}>{miles(z.miles)}</Fact>)}
      </dl>
      {rates.medianFtPerYr !== null && (
        <table>
          <caption>Length of setback line by long-term rate</caption>
          <thead><tr><th scope="col">Long-term rate</th><th scope="col">Length</th></tr></thead>
          <tbody>
            <tr><th scope="row">Erosion faster than 0.5 ft per year</th><td>{miles(rates.erodingMiles)}</td></tr>
            <tr><th scope="row">Within 0.5 ft per year either way</th><td>{miles(rates.stableMiles)}</td></tr>
            <tr><th scope="row">Accretion faster than 0.5 ft per year</th><td>{miles(rates.accretingMiles)}</td></tr>
            <tr><th scope="row">No rate published</th><td>{miles(rates.noRateMiles)}</td></tr>
          </tbody>
        </table>
      )}
      <p className="note">
        "Typical" is the middle rate by length of setback line. Rates describe long-term trends, so a beach that is
        eroding over decades can still gain sand in some years.
      </p>
    </section>
  );
}

export function NourishmentHistory({ beach }: { beach: BeachSnapshot }) {
  const projects = beach.nourishments;
  const sand = projects.reduce((sum, p) => sum + (p.sandCubicYards ?? 0), 0);
  return (
    <section>
      <h2>Beach nourishment</h2>
      {projects.length === 0 ? <p>The State's map service lists no nourishment projects on this beach.</p> : (
        <>
          <p>
            {projects.length === 1 ? "One project is" : `${projects.length} projects are`} on record, placing
            about <strong>{number(sand)} cubic yards</strong> of sand in total. A project that spans two beaches is
            counted in full on each.
          </p>
          <div className="scroll" tabIndex={0} role="region" aria-label="Nourishment projects table">
            <table>
              <caption>Projects, newest first. Costs are as recorded and not adjusted for inflation.</caption>
              <thead>
                <tr><th scope="col">Year</th><th scope="col">Area</th><th scope="col">Sand (cu yd)</th><th scope="col">Length (ft)</th><th scope="col">Cost</th></tr>
              </thead>
              <tbody>
                {projects.map((p) => (
                  <tr key={p.id}>
                    <th scope="row">{p.projectYear ?? "Not recorded"}</th>
                    <td>{p.area}</td>
                    <td>{p.sandCubicYards ? number(p.sandCubicYards) : "Not recorded"}</td>
                    <td>{p.lengthFt ? number(p.lengthFt) : "Not recorded"}</td>
                    <td>{p.totalCost ? `$${number(p.totalCost)}` : "Not recorded"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </section>
  );
}

export function Access({ beach, parcel }: { beach: BeachSnapshot; parcel?: ParcelSnapshot }) {
  const { points, withAccessibleAccess, withRestrooms } = beach.access;
  return (
    <section>
      <h2>Public beach access</h2>
      <p>
        {points === 0
          ? `The State's map service lists no public access points at ${beach.beach.name}.`
          : `${beach.beach.name} has ${number(points)} listed access ${points === 1 ? "point" : "points"}: ` +
            `${withAccessibleAccess} with accessible access and ${withRestrooms} with restrooms.`}
        {parcel && points > 0 && ` ${parcel.accessPointsWithinHalfMile} are within half a mile of this parcel.`}
      </p>
    </section>
  );
}
