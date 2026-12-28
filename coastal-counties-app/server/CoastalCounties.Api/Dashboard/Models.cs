namespace CoastalCounties.Api.Dashboard;

public enum Unit { Count, Percent, Years, Dollars, Density }

/// <param name="Change">Percent for counts, density and dollars; points for percentages; years for ages.</param>
/// <param name="ChangeIsClear">False when the change is within the survey's margin of error.</param>
public sealed record Figure(
    string Fips, double Value, double? Margin, string? Rating,
    double? Earlier, double? EarlierMargin, double? Change, bool? ChangeIsClear);

public sealed record IndicatorView(
    string Key, string Group, string Label, Unit Unit, string Description, string SourceName,
    string Period, string? EarlierPeriod, IReadOnlyList<Figure> Counties, Figure? State);

public sealed record CountyView(string Fips, string Name, double LandSqMi);

public sealed record SourceView(string Layer, string Period, string SourceUrl, DateTime RetrievedUtc);

public sealed record DashboardView(
    IReadOnlyList<CountyView> Counties, IReadOnlyList<IndicatorView> Indicators, IReadOnlyList<SourceView> Sources);
