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

export function Search({ onSelect }: { onSelect: (selection: Selection) => void }) {
  const [mode, setMode] = useState<Mode>("address");
  const [beaches, setBeaches] = useState<Beach[]>([]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [results, setResults] = useState<Results | null>(null);
  const inputId = useId();

  useEffect(() => { api.beaches().then(setBeaches, () => setBeaches([])); }, []);

  const change = (next: Mode) => { setMode(next); setText(""); setResults(null); };

  const search = async () => {
    const query = text.trim();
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
