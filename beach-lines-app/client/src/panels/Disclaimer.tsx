import { SAVED, type Source } from "../api";

export function Disclaimer({ sources }: { sources: Source[] }) {
  return (
    <section className="disclaimer">
      <h2>What this can and can't tell you</h2>
      <p>
        <strong>Line positions here are approximate and for reference only.</strong> To find the exact position for a
        property, a surveyor must use the State's published coordinates. For permits or decisions, contact the{" "}
        <a href="https://des.sc.gov">South Carolina Department of Environmental Services</a>, Bureau of Coastal Management.
      </p>
      <p>
        This is an independent site by CHIRESEARCH TECHNOLOGIES, LLC. It is not a State website, and the State has not
        reviewed it.
      </p>
      {sources.length > 0 && (
        <p>
          Data: the State's <a href="https://gis.des.sc.gov/gisserver/rest/services">public map services</a>. Parcels come from the coastal counties and the S.C. GIS Coordination Council.
        </p>
      )}
      <p className="note">
        A working example, not deployed production software.
        {SAVED && " This hosted copy shows results saved from the full version, so no database or server runs behind it."}
      </p>
    </section>
  );
}
