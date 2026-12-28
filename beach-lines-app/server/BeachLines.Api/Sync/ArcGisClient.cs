using System.Runtime.CompilerServices;
using System.Text.Json;
using NetTopologySuite.Features;
using NetTopologySuite.IO.Converters;

namespace BeachLines.Api.Sync;

/// <summary>Reads whole layers from an ArcGIS REST map service, page by page.</summary>
public sealed class ArcGisClient(HttpClient http)
{
    public const int StatePlaneFeet = 2273;
    private const int PageSize = 1000;

    private static readonly JsonSerializerOptions Json = new()
    {
        Converters = { new GeoJsonConverterFactory() },
    };

    public async Task<int> CountAsync(string layerUrl, CancellationToken ct)
    {
        using var doc = JsonDocument.Parse(
            await http.GetStringAsync($"{layerUrl}/query?where=1%3D1&returnCountOnly=true&f=json", ct));
        return Checked(doc.RootElement, layerUrl).GetProperty("count").GetInt32();
    }

    public async IAsyncEnumerable<IFeature> ReadAsync(
        string layerUrl, string idField, string fields, [EnumeratorCancellation] CancellationToken ct)
    {
        for (var offset = 0; ; offset += PageSize)
        {
            var url = $"{layerUrl}/query?where=1%3D1&outFields={Uri.EscapeDataString(fields)}" +
                      $"&outSR={StatePlaneFeet}&orderByFields={idField}" +
                      $"&resultOffset={offset}&resultRecordCount={PageSize}&f=geojson";
            var body = await http.GetStringAsync(url, ct);

            // ArcGIS reports failures as HTTP 200 with an "error" object in the body.
            using (var doc = JsonDocument.Parse(body)) Checked(doc.RootElement, layerUrl);

            var page = JsonSerializer.Deserialize<FeatureCollection>(body, Json)!;
            foreach (var feature in page) yield return feature;
            if (page.Count < PageSize) yield break;
        }
    }

    private static JsonElement Checked(JsonElement root, string layerUrl) =>
        root.TryGetProperty("error", out var error)
            ? throw new HttpRequestException($"{layerUrl} returned an error: {error}")
            : root;
}
