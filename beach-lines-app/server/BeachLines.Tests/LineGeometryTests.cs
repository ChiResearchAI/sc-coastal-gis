using BeachLines.Api.Snapshots;
using NetTopologySuite.IO;

namespace BeachLines.Tests;

/// <summary>A straight shore: ocean at low y, baseline at y=100, setback line at y=150.</summary>
public class LineGeometryTests
{
    private static readonly WKTReader Wkt = new();

    private static readonly Line[] Shore =
    [
        new(1, "baseline", "Standard", 2024, null, Wkt.Read("LINESTRING (0 100, 1000 100)")),
        new(2, "setback", null, null, -1.25m, Wkt.Read("LINESTRING (0 150, 1000 150)")),
    ];

    private static ParcelLines Locate(double bottom, double top) => LineGeometry.Locate(
        Wkt.Read(FormattableString.Invariant(
            $"POLYGON ((400 {bottom}, 500 {bottom}, 500 {top}, 400 {top}, 400 {bottom}))")), Shore);

    [Theory]
    [InlineData(10, 90, ParcelPosition.SeawardOfBaseline)]
    [InlineData(80, 120, ParcelPosition.CrossedByBaseline)]
    [InlineData(110, 140, ParcelPosition.BetweenLines)]
    [InlineData(140, 200, ParcelPosition.CrossedBySetback)]
    [InlineData(80, 200, ParcelPosition.CrossedByBoth)]
    [InlineData(170, 300, ParcelPosition.LandwardOfSetback)]
    [InlineData(9000, 9100, ParcelPosition.Undetermined)]
    public void Finds_the_side(double bottom, double top, ParcelPosition expected) =>
        Assert.Equal(expected, Locate(bottom, top).Position);

    [Fact]
    public void Reports_distances_and_the_nearest_records()
    {
        var result = Locate(170, 300);
        Assert.Equal(70, result.BaselineFt!.Value, 6);
        Assert.Equal(20, result.SetbackFt!.Value, 6);
        Assert.Equal("Standard", result.NearestBaseline!.Zone);
        Assert.Equal(-1.25m, result.NearestSetback!.RateFtPerYr);
    }

    [Fact]
    public void Is_undetermined_when_a_line_is_missing()
    {
        var parcel = Wkt.Read("POLYGON ((0 0, 1 0, 1 1, 0 1, 0 0))");
        Assert.Equal(ParcelPosition.Undetermined, LineGeometry.Locate(parcel, [Shore[0]]).Position);
        Assert.Equal(ParcelPosition.Undetermined, LineGeometry.Locate(parcel, []).Position);
    }
}
