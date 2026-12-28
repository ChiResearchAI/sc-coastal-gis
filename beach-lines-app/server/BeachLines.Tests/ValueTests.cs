using BeachLines.Api.Snapshots;
using BeachLines.Api.Sync;

namespace BeachLines.Tests;

public class ValueTests
{
    [Theory]
    [InlineData("-1.4", -1.4)]
    [InlineData(" 7.65 ", 7.65)]
    public void Reads_rates(string text, double expected) => Assert.Equal((decimal)expected, SourceValues.Rate(text));

    [Theory]
    [InlineData("N/A")]
    [InlineData("<null>\r\n")]
    [InlineData("")]
    [InlineData(null)]
    public void Keeps_missing_rates_missing(string? text) => Assert.Null(SourceValues.Rate(text));

    [Theory]
    [InlineData("2016_1", 2016)]
    [InlineData("1977", 1977)]
    [InlineData("0", null)]
    [InlineData(" ", null)]
    public void Reads_years(string text, int? expected) => Assert.Equal(expected, SourceValues.Year(text));

    [Theory]
    [InlineData("<Null>", null)]
    [InlineData("  ", null)]
    [InlineData(" 1450326011 ", "1450326011")]
    public void Drops_placeholder_text(string text, string? expected) => Assert.Equal(expected, SourceValues.Text(text));

    [Fact]
    public void Repairs_the_known_zone_misspelling() =>
        Assert.Equal("Unstabilized inlet", SourceValues.Zone("Unstabiliized Inlet"));

    [Theory]
    [InlineData("Hunting Island", "July 24, 2026")]
    [InlineData("Folly Beach", "May 2018")]
    public void Dates_the_lines(string beach, string expected) =>
        Assert.Equal(expected, SourceValues.LinesInEffect(beach));

    [Fact]
    public void Weights_rates_by_length()
    {
        var summary = RateStats.Summarize([(-2.0, 5280), (0.1, 528), (3.0, 528), (null, 5280)]);
        Assert.Equal(-2.0, summary.MedianFtPerYr);
        Assert.Equal(1.0, summary.ErodingMiles, 6);
        Assert.Equal(0.1, summary.StableMiles, 6);
        Assert.Equal(0.1, summary.AccretingMiles, 6);
        Assert.Equal(1.0, summary.NoRateMiles, 6);
    }

    [Fact]
    public void Has_no_median_without_rates() =>
        Assert.Null(RateStats.Summarize([(null, 100)]).MedianFtPerYr);
}
