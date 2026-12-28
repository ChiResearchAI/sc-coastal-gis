import { useEffect, useId, useState } from "react";
import { api, ApiError, type Beach, type Parcel } from "../api";
import { parcelLabel } from "../format";
import type { Selection } from "../selection";

type Mode = "address" | "parcel" | "beach";
interface Results { message: string; parcels: Parcel[] }

const PROMPTS = {
  address: { label: "Street address, with city or ZIP code", button: "Find address" },
  parcel: { label: "Parcel number (PIN or tax map number)", button: "Find parcel" },
};

/** Shown as one-click examples. The landing page links to the same addresses. */
const EXAMPLES = [
  "23 S Forest Beach Dr, Hilton Head Island, SC",
  "1300 N Ocean Blvd, North Myrtle Beach, SC",
  "101 Palmetto Blvd, Edisto Beach, SC",
  "1 Center St, Folly Beach, SC",
];

export function Search({ onSelect }: { onSelect: (selection: Selection) => void }) {
  const [mode, setMode] = useState<Mode>("address");
  const [beaches, setBeaches] = useState<Beach[]>([]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [results, setResults] = useState<Results | null>(null);
  const inputId = useId();

  useEffect(() => { api.beaches().then(setBeaches, () => setBeaches([])); }, []);

  const change = (next: Mode) => { setMode(next); setText(""); setResults(null); };

  const search = async (value = text) => {
    const query = value.trim();
    if (query.length < 4) return setResults({ message: "Enter at least 4 characters.", parcels: [] });
    setBusy(true);
    setResults(null);
    try {
      setResults(mode === "address" ? await byAddress(query) : await byNumber(query));
    } catch (error) {
      setResults({ message: failure(error, mode), parcels: [] });
    } finally {
      setBusy(false);
    }
  };

  const tryAddress = (address: string) => { setText(address); void search(address); };

  // A link can open the page with an address already searched.
  useEffect(() => {
    const address = new URLSearchParams(location.search).get("address")?.slice(0, 200);
    if (address) tryAddress(address);
  }, []);

  return (
    <section aria-label="Find a place">
      <fieldset className="modes">
        <legend>Search by</legend>
        {(["address", "parcel", "beach"] as const).map((m) => (
          <label key={m}>
            <input type="radio" name="mode" value={m} checked={mode === m} onChange={() => change(m)} />
            {{ address: "Address", parcel: "Parcel number", beach: "Beach" }[m]}
          </label>
        ))}
      </fieldset>

      {mode === "beach" ? (
        <label className="field">
          Beach
          <select value="" onChange={(e) => onSelect({ kind: "beach", id: Number(e.target.value) })}>
            <option value="" disabled>Choose a beach</option>
            {beaches.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
          </select>
        </label>
      ) : (
        <form onSubmit={(e) => { e.preventDefault(); void search(); }}>
          <label className="field" htmlFor={inputId}>{PROMPTS[mode].label}</label>
          <div className="row">
            <input id={inputId} value={text} maxLength={200} autoComplete="off" onChange={(e) => setText(e.target.value)} />
            <calcite-button type="submit" loading={busy} onClick={(e) => { e.preventDefault(); void search(); }}>
              {PROMPTS[mode].button}
            </calcite-button>
          </div>
        </form>
      )}

      {mode === "address" && (
        <div className="examples">
          <p id={`${inputId}-examples`}>Try an example address:</p>
          <ul aria-labelledby={`${inputId}-examples`}>
            {EXAMPLES.map((address) => (
              <li key={address}><button type="button" disabled={busy} onClick={() => tryAddress(address)}>{address}</button></li>
            ))}
          </ul>
        </div>
      )}

      <div role="status">{results && <p>{results.message}</p>}</div>
      {results && results.parcels.length > 0 && (
        <ul className="results">
          {results.parcels.map((p) => (
            <li key={p.id}>
              <button type="button" onClick={() => onSelect({ kind: "parcel", id: p.id })}>
                <strong>{parcelLabel(p)}</strong> {p.beachName}, {p.county} County
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

async function byNumber(query: string): Promise<Results> {
  const parcels = await api.parcels(query);
  if (parcels.length === 0) return { message: "No beach parcel has a number starting with that.", parcels };
  return { message: parcels.length === 20 ? "First 20 matches. Add more digits to narrow them." : `Matches: ${parcels.length}`, parcels };
}

async function byAddress(query: string): Promise<Results> {
  const { matchedAddress, nearbyParcels } = await api.address(query);
  return nearbyParcels.length === 0
    ? { message: `Found ${matchedAddress}, but it isn't next to a parcel in the State's beach data.`, parcels: [] }
    : { message: `Found ${matchedAddress}. Addresses are placed along the street, so choose the right parcel. The closest are first:`, parcels: nearbyParcels };
}

function failure(error: unknown, mode: Mode): string {
  if (error instanceof ApiError && error.status === 404) return "That address wasn't found. Check the spelling and add the city or ZIP code.";
  if (error instanceof ApiError && error.status === 429) return "Too many searches in a short time. Wait a minute and try again.";
  return mode === "address"
    ? "Address search isn't available right now. Search by parcel number or beach instead."
    : "The search didn't work. Try again in a moment.";
}
