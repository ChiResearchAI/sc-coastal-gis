using System.Globalization;
using System.Text.Json;
using BeachLines.Api.Snapshots;
using NetTopologySuite.Features;
using NetTopologySuite.Geometries;
using NetTopologySuite.Geometries.Utilities;
using NetTopologySuite.IO.Converters;

namespace BeachLines.Api.Geocoding;

public sealed record AddressResult(string MatchedAddress, IReadOnlyList<ParcelMatch> NearbyParcels);

/// <summary>
/// Finds parcels near a street address. The U.S. Census geocoder places an address along the
/// street rather than on a lot, so this returns the nearby parcels for the person to choose from.
/// </summary>
public sealed class AddressLookup(HttpClient http, IConfiguration config, SnapshotService snapshots)
{
    private const int SearchFeet = 200;
    private const int MaxParcels = 12;

    private static readonly JsonSerializerOptions GeoJson = new()
    {
        Converters = { new GeoJsonConverterFactory() },
    };

    public async Task<AddressResult?> FindAsync(string address, CancellationToken ct)
    {
        var geocoder = config["Geocoder:Url"] ?? throw new InvalidOperationException("Geocoder:Url is not set.");
        using var found = JsonDocument.Parse(await http.GetStringAsync(
            $"{geocoder}?address={Uri.EscapeDataString(address)}&benchmark=Public_AR_Current&format=json", ct));
        var matches = found.RootElement.GetProperty("result").GetProperty("addressMatches");
        if (matches.GetArrayLength() == 0) return null;

        var match = matches[0];
        var x = match.GetProperty("coordinates").GetProperty("x").GetDouble();
        var y = match.GetProperty("coordinates").GetProperty("y").GetDouble();
        var ids = await ParcelIdsNearAsync(x, y, ct);
        return new AddressResult(
            match.GetProperty("matchedAddress").GetString() ?? address,
            ids.Count == 0 ? [] : await snapshots.ParcelsAsync(ids, ct));
    }

    private async Task<List<int>> ParcelIdsNearAsync(double longitude, double latitude, CancellationToken ct)
    {
        var point = string.Create(CultureInfo.InvariantCulture, $"{longitude},{latitude}");
        var body = await http.GetStringAsync(
            $"{config["ArcGis:ServicesRoot"]}/Shorelines/MapServer/10/query?geometry={Uri.EscapeDataString(point)}" +
            "&geometryType=esriGeometryPoint&inSR=4326&spatialRel=esriSpatialRelIntersects" +
            $"&distance={SearchFeet}&units=esriSRUnit_Foot&outFields=OBJECTID&outSR=4326&f=geojson", ct);
        using (var response = JsonDocument.Parse(body))
        {
            if (response.RootElement.TryGetProperty("error", out var error))
                throw new HttpRequestException($"Parcel lookup failed: {error}");
        }
        return Nearest(JsonSerializer.Deserialize<FeatureCollection>(body, GeoJson)!, longitude, latitude);
    }

    /// <summary>Orders parcels by distance from the point and keeps the closest few.</summary>
    public static List<int> Nearest(IEnumerable<IFeature> parcels, double longitude, double latitude)
    {
        // A degree of longitude is shorter than a degree of latitude, so scale it before measuring.
        var scale = AffineTransformation.ScaleInstance(Math.Cos(latitude * Math.PI / 180), 1);
        var point = scale.Transform(new Point(longitude, latitude));
        return parcels
            .Where(p => p.Geometry is { IsEmpty: false })
            .OrderBy(p => scale.Transform(p.Geometry).Distance(point))
            .Take(MaxParcels)
            .Select(p => Convert.ToInt32(p.Attributes["OBJECTID"], CultureInfo.InvariantCulture))
            .ToList();
    }
}
