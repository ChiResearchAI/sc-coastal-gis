import type { LineFinding, Parcel } from "./api";

const whole = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });
const oneDecimal = new Intl.NumberFormat("en-US", { maximumFractionDigits: 1, minimumFractionDigits: 1 });

export const number = (value: number) => whole.format(value);
export const feet = (value: number) => (value > 0 && value < 1 ? "less than 1 foot" : `${whole.format(value)} feet`);
export const miles = (value: number) => `${oneDecimal.format(value)} mi`;

/** Negative rates are erosion in the State's data; the word is always given with the number. */
export function rate(value: number | null): string {
  if (value === null) return "No rate published";
  const size = Math.abs(value).toFixed(1);
  if (size === "0.0") return "0.0 ft per year";
  return `${size} ft per year of ${value < 0 ? "erosion" : "accretion"}`;
}

export const parcelLabel = (parcel: Parcel) => {
  const pin = parcel.pin ?? parcel.altPin;
  return pin ? `Parcel ${pin}` : `Parcel with no number published (map record ${parcel.id})`;
};

export interface PositionText { heading: string; detail: string }

/** Plain statements of what the map shows. None of them says what a person may build. */
export function describePosition(finding: LineFinding): PositionText {
  if (finding.setbackFt === null) {
    return {
      heading: finding.baselineFt === 0 ? "The baseline crosses this parcel" : "No setback line is published here",
      detail: "The State's map service has no setback line for this beach.",
    };
  }
  switch (finding.position) {
    case "CrossedByBoth":
      return { heading: "Both lines cross this parcel", detail: "The baseline and the setback line both pass through it." };
    case "CrossedByBaseline":
      return { heading: "The baseline crosses this parcel", detail: "The setback line does not pass through it." };
    case "CrossedBySetback":
      return { heading: "The setback line crosses this parcel", detail: "The baseline does not pass through it." };
    case "SeawardOfBaseline":
      return { heading: "Seaward of the baseline", detail: "Neither line passes through this parcel. It appears to lie on the ocean side of both." };
    case "BetweenLines":
      return { heading: "Between the two lines", detail: "Neither line passes through this parcel. It appears to lie between them." };
    case "LandwardOfSetback":
      return { heading: "Landward of the setback line", detail: "Neither line passes through this parcel. It appears to lie on the land side of both." };
    default:
      return { heading: "Neither line crosses this parcel", detail: "Its side could not be worked out from the nearest lines. Check the map." };
  }
}
