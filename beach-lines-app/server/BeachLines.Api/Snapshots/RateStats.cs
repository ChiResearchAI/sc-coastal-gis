namespace BeachLines.Api.Snapshots;

public sealed record RateSummary(
    double? MedianFtPerYr, double? MinFtPerYr, double? MaxFtPerYr,
    double ErodingMiles, double StableMiles, double AccretingMiles, double NoRateMiles);

/// <summary>Summarizes long-term rates by length of setback line, so short segments don't dominate.</summary>
public static class RateStats
{
    /// <summary>
    /// The State applies the 20-foot minimum setback to rates of -0.5 ft/yr and greater, so the
    /// same half foot marks the edge of "little change" here.
    /// </summary>
    public const double LittleChangeFtPerYr = 0.5;
    private const double FeetPerMile = 5280;

    public static RateSummary Summarize(IReadOnlyCollection<(double? Rate, double LengthFt)> segments)
    {
        var rated = segments.Where(s => s.Rate is not null)
            .Select(s => (Rate: s.Rate!.Value, s.LengthFt)).OrderBy(s => s.Rate).ToList();
        double Miles(Func<double, bool> match) => rated.Where(s => match(s.Rate)).Sum(s => s.LengthFt) / FeetPerMile;

        return new RateSummary(
            WeightedMedian(rated),
            rated.Count > 0 ? rated[0].Rate : null,
            rated.Count > 0 ? rated[^1].Rate : null,
            Miles(r => r < -LittleChangeFtPerYr),
            Miles(r => Math.Abs(r) <= LittleChangeFtPerYr),
            Miles(r => r > LittleChangeFtPerYr),
            segments.Where(s => s.Rate is null).Sum(s => s.LengthFt) / FeetPerMile);
    }

    private static double? WeightedMedian(List<(double Rate, double LengthFt)> sorted)
    {
        var half = sorted.Sum(s => s.LengthFt) / 2;
        var running = 0.0;
        foreach (var (rate, length) in sorted)
        {
            running += length;
            if (running >= half) return rate;
        }
        return null;
    }
}
