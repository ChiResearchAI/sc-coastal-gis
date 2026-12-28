using BeachLines.Api.Geocoding;
using NetTopologySuite.Features;
using NetTopologySuite.Geometries;

namespace BeachLines.Tests;

public class AddressTests
{
    private static Feature Parcel(int id, double x, double y) =>
        new(new Point(x, y).Buffer(0.00001), new AttributesTable { { "OBJECTID", id } });

    [Fact]
    public void Lists_the_closest_parcels_first()
    {
        // At this latitude 0.0011 degrees of longitude is shorter than 0.0010 of latitude.
        var parcels = new[] { Parcel(1, -79, 33.005), Parcel(2, -79, 33.0010), Parcel(3, -79.0011, 33) };
        Assert.Equal([3, 2, 1], AddressLookup.Nearest(parcels, -79, 33));
    }

    [Fact]
    public void Keeps_the_list_short() =>
        Assert.Equal(12, AddressLookup.Nearest(Enumerable.Range(1, 40).Select(i => Parcel(i, -79, 33)), -79, 33).Count);
}
