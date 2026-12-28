using System.Globalization;
using System.Text.Json;
using NetTopologySuite.Features;
using NetTopologySuite.IO.Converters;

namespace CoastalCounties.Api.Sync;

/// <summary>Reads rows from ArcGIS feature services through the REST API.</summary>
public sealed class ArcGisClient(HttpClient http)
{
    private static readonly JsonSerializerOptions Json = new() { Converters = { new GeoJsonConverterFactory() } };

    private sealed class Row(JsonElement attributes) : ISourceRow
    {
        public double? Number(string field) =>
            attributes.GetProperty(field) is { ValueKind: JsonValueKind.Number } value ? value.GetDouble() : null;

        public string? Text(string field) =>
            attributes.GetProperty(field) is { ValueKind: JsonValueKind.String } value ? value.GetString() : null;
    }

    /// <summary>The service's own description, which is where the census layers state their years.</summary>
    public async Task<string> DescriptionAsync(string serviceUrl, CancellationToken ct)
    {
        using var doc = await GetAsync($"{serviceUrl}?f=json", ct);
        return doc.RootElement.TryGetProperty("description", out var text) ? text.GetString() ?? "" : "";
    }

    public async Task<Dictionary<string, ISourceRow>> RowsAsync(
        string layerUrl, string idField, IReadOnlyCollection<string> ids, IEnumerable<string> fields, CancellationToken ct)
    {
        using var doc = await GetAsync(Query(layerUrl, idField, ids, fields.Prepend(idField)) + "&returnGeometry=false&f=json", ct);
        var rows = doc.RootElement.GetProperty("features").EnumerateArray()
            .Select(f => (ISourceRow)new Row(f.GetProperty("attributes").Clone()))
            .ToDictionary(r => r.Text(idField)!);

        // A short read must fail the sync rather than quietly publish partial data.
        if (rows.Count != ids.Count)
            throw new InvalidDataException($"{layerUrl} returned {rows.Count} places; {ids.Count} were expected.");
        return rows;
    }

    public async Task<FeatureCollection> ShapesAsync(
        string layerUrl, string idField, IReadOnlyCollection<string> ids, IEnumerable<string> fields, double tolerance, CancellationToken ct)
    {
        var url = Query(layerUrl, idField, ids, fields.Prepend(idField)) +
                  $"&outSR=4326&maxAllowableOffset={tolerance.ToString(CultureInfo.InvariantCulture)}&f=geojson";
        using var doc = await GetAsync(url, ct);
        return doc.Deserialize<FeatureCollection>(Json)!;
    }

    private static string Query(string layerUrl, string idField, IEnumerable<string> ids, IEnumerable<string> fields)
    {
        var where = $"{idField} IN ({string.Join(",", ids.Select(id => $"'{id}'"))})";
        return $"{layerUrl}/query?where={Uri.EscapeDataString(where)}&outFields={string.Join(",", fields.Distinct())}";
    }

    private async Task<JsonDocument> GetAsync(string url, CancellationToken ct)
    {
        var doc = JsonDocument.Parse(await http.GetStringAsync(url, ct));
        // ArcGIS reports failures as HTTP 200 with an "error" object in the body.
        if (doc.RootElement.TryGetProperty("error", out var error))
            throw new HttpRequestException($"{url.Split('?')[0]} returned an error: {error}");
        return doc;
    }
}
