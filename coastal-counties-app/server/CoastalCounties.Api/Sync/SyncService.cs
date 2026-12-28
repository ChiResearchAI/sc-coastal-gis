using System.Text.RegularExpressions;
using CoastalCounties.Api.Dashboard;
using CoastalCounties.Api.Data;
using Dapper;
using NetTopologySuite.IO;

namespace CoastalCounties.Api.Sync;

/// <summary>
/// Copies the published figures into SQL Server. The copy is replaced in one transaction,
/// so readers see either the old data or the new data, never a mix.
/// </summary>
public sealed partial class SyncService(ArcGisClient arcgis, Database db, IConfiguration config, ILogger<SyncService> log)
{
    public const string StateFips = "45";

    /// <summary>The eight counties of South Carolina's coastal zone.</summary>
    private static readonly string[] Counties = ["45013", "45015", "45019", "45029", "45035", "45043", "45051", "45053"];

    private const int StateLayer = 0, CountyLayer = 1;
    private const double ShapeToleranceDegrees = 0.002;

    private sealed record ValueRow(string Fips, string Indicator, string Edition, double Value, double? Margin, string? Rating);
    private sealed record SyncRow(string Layer, string Edition, string Period, string SourceUrl);
    private sealed record CountyRow(string Fips, string Name, double LandSqMi, byte[] Wkb);

    public async Task RunAsync(CancellationToken ct)
    {
        var values = new List<ValueRow>();
        var syncs = new List<SyncRow>();

        foreach (var edition in new[] { Edition.Current, Edition.Earlier })
        {
            var basicsUrl = Url(Catalog.Basics, edition);
            var period = CensusPeriod(await arcgis.DescriptionAsync(basicsUrl, ct))
                ?? throw new InvalidDataException($"{basicsUrl} does not state its years.");
            var homes = (await ReadCensusAsync(basicsUrl, [Catalog.Basics.HomesField + "E"], ct))
                .ToDictionary(p => p.Key, p => p.Value.Number(Catalog.Basics.HomesField + "E"));

            var bySource = Catalog.Indicators
                .Where(i => edition == Edition.Current || i.HasEarlier).GroupBy(i => i.Source);
            foreach (var group in bySource)
            {
                var source = group.Key;
                var url = Url(source, edition);
                var fields = group.SelectMany(i => i.Fields.Append(i.RatingField!)).Where(f => f is not null);
                Dictionary<string, ISourceRow> rows;
                var layerPeriod = period;

                if (source == Catalog.RiskIndex)
                {
                    rows = await arcgis.RowsAsync($"{url}/0", "STCOFIPS", Counties, fields.Append("NRI_VER"), ct);
                    layerPeriod = $"{rows.Values.First().Text("NRI_VER")} release";
                }
                else
                {
                    if (source.HomesField is { } field) fields = fields.Append(field + "E");
                    rows = await ReadCensusAsync(url, fields, ct);
                    await CheckPeriodAsync(source, url, rows, homes, period, ct);
                }

                syncs.Add(new(source.Name, Name(edition), layerPeriod, url));
                foreach (var indicator in group)
                    foreach (var (fips, row) in rows)
                        if (indicator.Read(row) is { } e)
                            values.Add(new(fips, indicator.Key, Name(edition), e.Value, e.Margin,
                                indicator.RatingField is { } rating ? row.Text(rating) : null));
            }
        }

        var writer = new WKBWriter();
        var shapes = await arcgis.ShapesAsync(
            $"{Url(Catalog.Basics, Edition.Current)}/{CountyLayer}", "GEOID", Counties, ["NAME", "ALAND"], ShapeToleranceDegrees, ct);
        var counties = shapes.Select(f => new CountyRow(
            (string)f.Attributes["GEOID"], ((string)f.Attributes["NAME"]).Replace(" County", ""),
            Catalog.SquareMiles(Convert.ToDouble(f.Attributes["ALAND"])), writer.Write(f.Geometry))).ToList();
        if (counties.Count != Counties.Length)
            throw new InvalidDataException($"{counties.Count} county shapes came back; {Counties.Length} were expected.");

        await using var connection = await db.OpenAsync(ct);
        await using var tx = await connection.BeginTransactionAsync(ct);
        await connection.ExecuteAsync("DELETE dbo.County; DELETE dbo.IndicatorValue; DELETE dbo.DataSync;", transaction: tx);
        await connection.ExecuteAsync(
            "INSERT dbo.County (Fips, Name, LandSqMi, Shape) VALUES (@Fips, @Name, @LandSqMi, geometry::STGeomFromWKB(@Wkb, 4326).MakeValid())",
            counties, tx);
        await connection.ExecuteAsync(
            "INSERT dbo.IndicatorValue (Fips, Indicator, Edition, Value, Margin, Rating) VALUES (@Fips, @Indicator, @Edition, @Value, @Margin, @Rating)",
            values, tx);
        await connection.ExecuteAsync(
            "INSERT dbo.DataSync (Layer, Edition, Period, SourceUrl, RetrievedUtc) VALUES (CONCAT(@Layer, ' (', @Edition, ')'), @Edition, @Period, @SourceUrl, SYSUTCDATETIME())",
            syncs, tx);
        await tx.CommitAsync(ct);
        log.LogInformation("Sync finished: {Values} figures", values.Count);
    }

    private async Task<Dictionary<string, ISourceRow>> ReadCensusAsync(string url, IEnumerable<string> fields, CancellationToken ct)
    {
        var wanted = fields.ToArray();
        var rows = await arcgis.RowsAsync($"{url}/{CountyLayer}", "GEOID", Counties, wanted, ct);
        foreach (var (fips, row) in await arcgis.RowsAsync($"{url}/{StateLayer}", "GEOID", [StateFips], wanted, ct))
            rows.Add(fips, row);
        return rows;
    }

    /// <summary>
    /// Some of these layers carry an out-of-date description, so matching housing totals are what
    /// prove that two layers cover the same years. Without a total, the description has to match.
    /// </summary>
    private async Task CheckPeriodAsync(SourceLayer source, string url, Dictionary<string, ISourceRow> rows,
        Dictionary<string, double?> homes, string period, CancellationToken ct)
    {
        var matches = source.HomesField is { } field
            ? rows.All(r => r.Value.Number(field + "E") == homes[r.Key])
            : CensusPeriod(await arcgis.DescriptionAsync(url, ct)) == period;
        if (!matches) throw new InvalidDataException($"{url} does not cover {period}, so its figures can't be mixed with the rest.");
    }

    private string Url(SourceLayer source, Edition edition) =>
        $"{config[$"Sources:{source.Root}"]}/{(edition == Edition.Current ? source.CurrentService : source.EarlierService)}/FeatureServer";

    private static string Name(Edition edition) => edition.ToString().ToLowerInvariant();

    /// <summary>Finds a five-year span such as "2019-2023" and writes it out in full.</summary>
    public static string? CensusPeriod(string description)
    {
        foreach (Match m in YearSpan().Matches(description))
            if (int.Parse(m.Groups[2].Value) - int.Parse(m.Groups[1].Value) == 4)
                return $"{m.Groups[1].Value} to {m.Groups[2].Value}";
        return null;
    }

    [GeneratedRegex(@"\b(20\d\d)\s*[-–]\s*(20\d\d)\b")]
    private static partial Regex YearSpan();
}
