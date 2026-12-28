import { CSV_URL, SAVED, type Source } from "../api";

export function About({ sources }: { sources: Source[] }) {
  return (
    <section className="disclaimer">
      <h2>About these figures</h2>
      <p>
        Census figures are survey estimates. The ± number is the 90 percent margin of error. A change is called unclear
        when it is no bigger than that margin.
      </p>
      <p>
        FEMA's hazard figures are planning estimates of average yearly loss. They don't predict a storm or describe any
        one property.
      </p>
      <p>
        This is an independent site by CHIRESEARCH TECHNOLOGIES, LLC. It is not a State website, and no agency has
        reviewed it.
      </p>
      <details className="no-print">
        <summary>Where the figures come from</summary>
        <ul>
          {sources.map((s) => <li key={s.layer}><a href={s.sourceUrl}>{s.layer}</a>, {s.period}</li>)}
        </ul>
      </details>
      <p className="no-print"><a href={CSV_URL}>Download all figures (CSV)</a></p>
      <p className="note">
        A working example, not deployed production software.
        {SAVED && " This hosted copy shows results saved from the full version, so no database or server runs behind it."}
      </p>
    </section>
  );
}
