using CoastalCounties.Api.Dashboard;

namespace CoastalCounties.Api.Sync;

/// <summary>One place's row from a source layer.</summary>
public interface ISourceRow
{
    double? Number(string field);
    string? Text(string field);
}

public enum Edition { Current, Earlier }

/// <param name="HomesField">Total housing units, used to prove that two census layers cover the same years.</param>
public sealed record SourceLayer(string Name, string Root, string CurrentService, string? EarlierService, string? HomesField);

/// <param name="ReadEarlier">Null when the two periods can't fairly be compared.</param>
public sealed record Indicator(
    string Key, string Group, string Label, Unit Unit, string Description, SourceLayer Source, string[] Fields,
    Func<ISourceRow, Estimate?> Read, bool HasEarlier = false, string? RatingField = null);

/// <summary>What the dashboard shows and exactly which published fields each figure comes from.</summary>
public static class Catalog
{
    public const string CensusName = "U.S. Census Bureau, American Community Survey 5-year estimates";
    public const string FemaName = "FEMA National Risk Index";
    private const double SquareMetersPerSquareMile = 2_589_988.110336;

    public static readonly SourceLayer Basics = Census("Population and housing basics", "Highlights_Population_Housing_Basics", "B25002_001");
    private static readonly SourceLayer Vacancy = Census("Housing vacancy", "Housing_Units_Vacancy_Status", "B25002_001");
    private static readonly SourceLayer Values = Census("Home values", "Housing_Occupancy_and_Tenure_Unit_Value", "B25002_001", earlier: false);
    private static readonly SourceLayer YearBuilt = Census("Year built", "Housing_Units_by_Year_Built", "B25034_001", earlier: false);
    private static readonly SourceLayer Structure = Census("Types of home", "Housing_Units_in_Structure", "B25024_001");
    private static readonly SourceLayer Poverty = Census("Poverty", "Poverty_by_Age", null);
    public static readonly SourceLayer RiskIndex = new("National Risk Index", "Fema", "National_Risk_Index_Counties", null, null);

    private const string People = "People", Homes = "Homes", Hazards = "Coastal hazards";

    private const string LossNote =
        " FEMA's estimate of the average loss in a typical year. It counts buildings, farm losses, and deaths and injuries given a dollar value. It is a planning figure, not a forecast.";

    public static readonly IReadOnlyList<Indicator> Indicators =
    [
        new("population", People, "Population", Unit.Count, "People who live in the county.",
            Basics, Acs("B01001_001"), r => Get(r, "B01001_001"), HasEarlier: true),
        new("density", People, "People per square mile", Unit.Density, "Population divided by land area. Water is left out.",
            Basics, [.. Acs("B01001_001"), "ALAND"], r => PerSquareMile(Get(r, "B01001_001"), r.Number("ALAND")), HasEarlier: true),
        new("age65", People, "Aged 65 and over", Unit.Percent, "Share of residents aged 65 or older.",
            Basics, Acs("B01001_calc_pctGE65"), r => Get(r, "B01001_calc_pctGE65"), HasEarlier: true),
        new("medianAge", People, "Median age", Unit.Years, "Half of residents are older than this and half are younger.",
            Basics, Acs("B01002_001"), r => Get(r, "B01002_001"), HasEarlier: true),
        new("poverty", People, "Living in poverty", Unit.Percent, "Share of residents whose household income is below the federal poverty level.",
            Poverty, Acs("B17020_calc_pctPov"), r => Get(r, "B17020_calc_pctPov"), HasEarlier: true),
        new("income", People, "Median household income", Unit.Dollars,
            "Half of households have more than this and half have less. No earlier figure is shown because it would need adjusting for inflation.",
            Basics, Acs("B19049_001"), r => Get(r, "B19049_001")),

        new("homes", Homes, "Homes", Unit.Count, "All housing units, lived in or empty.",
            Basics, Acs("B25002_001"), r => Get(r, "B25002_001"), HasEarlier: true),
        new("seasonal", Homes, "Seasonal homes", Unit.Percent, "Share of all homes kept for seasonal, recreational or occasional use.",
            Vacancy, [.. Acs("B25004_006"), .. Acs("B25002_001")], r => Share(Get(r, "B25004_006"), Get(r, "B25002_001")), HasEarlier: true),
        new("mobileHomes", Homes, "Mobile homes", Unit.Percent, "Share of all homes that are mobile homes, which are more easily damaged by wind.",
            Structure, Acs("B25024_calc_pctMH"), r => Get(r, "B25024_calc_pctMH"), HasEarlier: true),
        new("before1980", Homes, "Homes built before 1980", Unit.Percent, "Share of all homes built in 1979 or earlier.",
            YearBuilt, [.. Older.SelectMany(Acs), .. Acs("B25034_001")],
            r => Older.Select(f => Get(r, f)).ToArray() is var parts && parts.All(p => p is not null)
                ? Share(Estimate.Sum([.. parts.Select(p => p!.Value)]), Get(r, "B25034_001")) : null),
        new("homeValue", Homes, "Median home value", Unit.Dollars,
            "What owners think their homes would sell for. No earlier figure is shown because it would need adjusting for inflation.",
            Values, Acs("B25077_001"), r => Get(r, "B25077_001")),

        Loss("hurricane", "Hurricane losses per year", "HRCN", "Wind damage from hurricanes."),
        Loss("coastalFlood", "Coastal flood losses per year", "CFLD", "Flooding from tides and storm surge."),
        Loss("inlandFlood", "Inland flood losses per year", "IFLD", "Flooding from rivers and heavy rain."),
    ];

    private static string[] Older => ["B25034_007", "B25034_008", "B25034_009", "B25034_010", "B25034_011"];

    private static SourceLayer Census(string name, string topic, string? homes, bool earlier = true) =>
        new(name, "Census", $"ACS_{topic}_Boundaries", earlier ? $"ACS_10_14_{topic}_Boundaries" : null, homes);

    private static Indicator Loss(string key, string label, string code, string what) =>
        new(key, Hazards, label, Unit.Dollars, what + LossNote, RiskIndex, [$"{code}_EALT", $"{code}_EALR"],
            r => r.Number($"{code}_EALT") is { } value ? new Estimate(value, null) : null, RatingField: $"{code}_EALR");

    private static string[] Acs(string field) => [field + "E", field + "M"];

    /// <summary>Census layers mark a missing figure with a large negative number.</summary>
    private static Estimate? Get(ISourceRow row, string field) =>
        row.Number(field + "E") is { } value and >= 0
            ? new(value, row.Number(field + "M") is { } margin and >= 0 ? margin : null) : null;

    private static Estimate? Share(Estimate? part, Estimate? whole) =>
        part is { } p && whole is { } w ? Estimate.Percent(p, w) : null;

    private static Estimate? PerSquareMile(Estimate? people, double? squareMeters) =>
        people is { } p && squareMeters is > 0 and var area
            ? new(p.Value / (area / SquareMetersPerSquareMile), p.Margin / (area / SquareMetersPerSquareMile)) : null;

    public static double SquareMiles(double squareMeters) => squareMeters / SquareMetersPerSquareMile;
}
