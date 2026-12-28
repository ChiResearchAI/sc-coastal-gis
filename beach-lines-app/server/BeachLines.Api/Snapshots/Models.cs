namespace BeachLines.Api.Snapshots;

public sealed record BeachListItem(int Id, string Name, string LinesInEffect);
public sealed record ParcelMatch(int Id, string? Pin, string? AltPin, string County, string BeachName);
public sealed record ZoneLength(string Zone, double Miles);
public sealed record BeachRate(int BeachId, string Name, double? MedianFtPerYr);
public sealed record Nourishment(
    int Id, string Area, int? ProjectYear, string? Permit, string? Sponsor, string? SandSource,
    double? LengthFt, double? SandCubicYards, double? TotalCost);
public sealed record AccessSummary(int Points, int WithAccessibleAccess, int WithRestrooms);
public sealed record Source(string Layer, string SourceUrl, DateTime RetrievedUtc, int RowCount);

public sealed record BeachSnapshot(
    BeachListItem Beach, double BaselineMiles, IReadOnlyList<ZoneLength> Zones, RateSummary Rates,
    IReadOnlyList<BeachRate> Comparison, IReadOnlyList<Nourishment> Nourishments,
    AccessSummary Access, IReadOnlyList<Source> Sources);

public sealed record LineFinding(
    string LinesInEffect, ParcelPosition Position, double? BaselineFt, double? SetbackFt,
    string? Zone, int? ShorelineYear, double? RateFtPerYr);

public sealed record ParcelSnapshot(
    ParcelMatch Parcel, double AreaSqFt, LineFinding Current, LineFinding? Previous,
    int AccessPointsWithinHalfMile, BeachSnapshot Beach);
