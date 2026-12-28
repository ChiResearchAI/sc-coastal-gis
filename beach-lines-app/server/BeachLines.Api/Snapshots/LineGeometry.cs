using NetTopologySuite.Geometries;
using NetTopologySuite.Operation.Distance;

namespace BeachLines.Api.Snapshots;

public enum ParcelPosition
{
    CrossedByBaseline,
    CrossedBySetback,
    CrossedByBoth,
    SeawardOfBaseline,
    BetweenLines,
    LandwardOfSetback,
    Undetermined,
}

public sealed record Line(int SourceId, string Kind, string? Zone, int? DataYear, decimal? RateFtPerYr, Geometry Shape);

public sealed record ParcelLines(
    ParcelPosition Position, double? BaselineFt, double? SetbackFt, Line? NearestBaseline, Line? NearestSetback);

/// <summary>Works out where a parcel sits relative to the two lines. All shapes are in feet.</summary>
public static class LineGeometry
{
    /// <summary>Beyond this distance a side cannot be read from the nearest line with confidence.</summary>
    public const double MaxSideDistanceFt = 5280;

    public static ParcelLines Locate(Geometry parcel, IReadOnlyCollection<Line> lines)
    {
        var baseline = Nearest(parcel, lines, "baseline");
        var setback = Nearest(parcel, lines, "setback");
        return new ParcelLines(
            Position(parcel, lines, baseline, setback),
            baseline?.Distance, setback?.Distance, baseline?.Line, setback?.Line);
    }

    private static (Line Line, double Distance)? Nearest(Geometry parcel, IEnumerable<Line> lines, string kind) =>
        lines.Where(l => l.Kind == kind)
            .Select(l => ((Line Line, double Distance)?)(l, l.Shape.Distance(parcel)))
            .MinBy(l => l!.Value.Distance);

    private static ParcelPosition Position(
        Geometry parcel, IReadOnlyCollection<Line> lines,
        (Line Line, double Distance)? baseline, (Line Line, double Distance)? setback)
    {
        if (baseline is null || setback is null) return ParcelPosition.Undetermined;

        var onBaseline = baseline.Value.Distance == 0;
        var onSetback = setback.Value.Distance == 0;
        if (onBaseline && onSetback) return ParcelPosition.CrossedByBoth;
        if (onBaseline) return ParcelPosition.CrossedByBaseline;
        if (onSetback) return ParcelPosition.CrossedBySetback;
        if (Math.Min(baseline.Value.Distance, setback.Value.Distance) > MaxSideDistanceFt)
            return ParcelPosition.Undetermined;

        // The setback line is always landward of the baseline. So the shortest path from a landward
        // parcel to the baseline crosses the setback line, and the shortest path from a seaward
        // parcel to the setback line crosses the baseline. If neither happens, it is in between.
        var meetsSetback = PathMeets(parcel, baseline.Value.Line, lines, "setback");
        var meetsBaseline = PathMeets(parcel, setback.Value.Line, lines, "baseline");
        return (meetsSetback, meetsBaseline) switch
        {
            (true, false) => ParcelPosition.LandwardOfSetback,
            (false, true) => ParcelPosition.SeawardOfBaseline,
            (false, false) => ParcelPosition.BetweenLines,
            _ => ParcelPosition.Undetermined,
        };
    }

    private static bool PathMeets(Geometry parcel, Line target, IEnumerable<Line> lines, string kind)
    {
        var path = parcel.Factory.CreateLineString(DistanceOp.NearestPoints(parcel, target.Shape));
        return lines.Any(l => l.Kind == kind && l.Shape.Intersects(path));
    }
}
