using CoastalCounties.Api.Dashboard;

namespace CoastalCounties.Tests;

public class EstimateTests
{
    [Fact]
    public void Sum_combines_margins_as_a_root_of_squares()
    {
        var total = Estimate.Sum(new(100, 3), new(200, 4), new(50, null));
        Assert.Equal(350, total.Value);
        Assert.Equal(5, total.Margin);
    }

    [Fact]
    public void Percent_uses_the_proportion_formula()
    {
        // sqrt(100^2 - 0.25^2 * 200^2) / 10000 = 0.8660 percent
        var share = Estimate.Percent(new(2500, 100), new(10000, 200))!.Value;
        Assert.Equal(25, share.Value);
        Assert.Equal(0.8660, share.Margin!.Value, 4);
    }

    [Fact]
    public void Percent_uses_the_ratio_formula_when_the_difference_is_negative()
    {
        // 0.9 * 200 = 180, which is more than 100, so the terms are added.
        var share = Estimate.Percent(new(9000, 100), new(10000, 200))!.Value;
        Assert.Equal(Math.Sqrt(100 * 100 + 180 * 180) / 100, share.Margin!.Value, 6);
    }

    [Fact]
    public void Percent_of_nothing_is_unknown() => Assert.Null(Estimate.Percent(new(1, 1), new(0, 0)));

    [Theory]
    [InlineData(10.0, 3.0, 5.0, 4.0, false)]   // a difference of 5 equals the margin of 5
    [InlineData(10.1, 3.0, 5.0, 4.0, true)]
    [InlineData(5.0, null, 5.0, null, false)]
    public void Differs_needs_more_than_the_margin(double a, double? aMargin, double b, double? bMargin, bool expected) =>
        Assert.Equal(expected, Estimate.Differs(new(a, aMargin), new(b, bMargin)));
}
