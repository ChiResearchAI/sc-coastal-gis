using CoastalCounties.Api.Dashboard;
using CoastalCounties.Api.Sync;

namespace CoastalCounties.Tests;

public class DashboardTests
{
    private sealed class Row(Dictionary<string, object?> values) : ISourceRow
    {
        public double? Number(string field) => values.GetValueOrDefault(field) is { } v ? Convert.ToDouble(v) : null;
        public string? Text(string field) => values.GetValueOrDefault(field) as string;
    }

    private static Estimate? Read(string key, Dictionary<string, object?> row) =>
        Catalog.Indicators.Single(i => i.Key == key).Read(new Row(row));

    [Fact]
    public void Counts_change_by_a_percentage() =>
        Assert.Equal(25, DashboardService.Compare(Unit.Count, 125, 0, 100, 0).Change);

    [Fact]
    public void Shares_change_by_points() =>
        Assert.Equal(-3, DashboardService.Compare(Unit.Percent, 12, 1, 15, 1).Change);

    [Fact]
    public void A_change_inside_the_margin_is_not_clear() =>
        Assert.False(DashboardService.Compare(Unit.Percent, 12, 1, 12.5, 1).ChangeIsClear);

    [Fact]
    public void No_earlier_figure_means_no_change()
    {
        var figure = DashboardService.Compare(Unit.Dollars, 10, null, null, null);
        Assert.Null(figure.Change);
        Assert.Null(figure.ChangeIsClear);
    }

    [Fact]
    public void Missing_census_figures_are_not_shown() =>
        Assert.Null(Read("income", new() { ["B19049_001E"] = -666666666, ["B19049_001M"] = -222222222 }));

    [Fact]
    public void A_flagged_margin_is_dropped_but_the_figure_stays() =>
        Assert.Equal(new Estimate(10, null), Read("population", new() { ["B01001_001E"] = 10, ["B01001_001M"] = -555555555 }));

    [Fact]
    public void Density_uses_land_area() =>
        Assert.Equal(100, Read("density", new() { ["B01001_001E"] = 200, ["B01001_001M"] = 0, ["ALAND"] = 2 * 2_589_988.110336 })!.Value.Value, 6);

    [Fact]
    public void Older_homes_need_every_age_band()
    {
        var row = new Dictionary<string, object?> { ["B25034_001E"] = 100, ["B25034_001M"] = 0 };
        foreach (var band in new[] { "007", "008", "009", "010", "011" }) row[$"B25034_{band}E"] = 5;
        Assert.Equal(25, Read("before1980", row)!.Value.Value);
        row.Remove("B25034_009E");
        Assert.Null(Read("before1980", row));
    }

    [Theory]
    [InlineData("(ACS) 2019-2023 5-year estimates", "2019 to 2023")]
    [InlineData("Compare 2010-2020 with 2010–2014", "2010 to 2014")]
    [InlineData("No years here", null)]
    public void The_period_is_the_five_year_span(string text, string? expected) =>
        Assert.Equal(expected, SyncService.CensusPeriod(text));

    [Fact]
    public void Csv_quotes_text_that_holds_commas()
    {
        var view = new DashboardView(
            [new("45019", "Charleston", 918)],
            [new("population", "People", "Population", Unit.Count, "", Catalog.CensusName, "2019 to 2023", null,
                [new("45019", 414711, 0, null, null, null, null, null)], null)], []);
        var lines = DashboardService.Csv(view).Split("\r\n");
        Assert.Equal($"Charleston County,45019,Population,Count,2019 to 2023,414711,0,,,,,\"{Catalog.CensusName}\"", lines[1]);
    }
}
