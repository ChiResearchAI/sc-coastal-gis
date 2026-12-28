using System.Globalization;
using System.Text;
using CoastalCounties.Api.Data;
using CoastalCounties.Api.Sync;
using Dapper;
using NetTopologySuite.Features;
using NetTopologySuite.IO;

namespace CoastalCounties.Api.Dashboard;

public sealed class DashboardService(Database db)
{
    private sealed record Row(string Fips, string Indicator, string Edition, double Value, double? Margin, string? Rating);
    private sealed record SyncRow(string Layer, string Edition, string Period, string SourceUrl, DateTime RetrievedUtc);

    public async Task<DashboardView> ReadAsync(CancellationToken ct)
    {
        await using var c = await db.OpenAsync(ct);
        var counties = (await c.QueryAsync<CountyView>("SELECT Fips, Name, LandSqMi FROM dbo.County ORDER BY Name")).ToList();
        var rows = (await c.QueryAsync<Row>("SELECT Fips, Indicator, Edition, Value, Margin, Rating FROM dbo.IndicatorValue"))
            .ToDictionary(r => (r.Indicator, r.Edition, r.Fips));
        var syncs = (await c.QueryAsync<SyncRow>("SELECT Layer, Edition, Period, SourceUrl, RetrievedUtc FROM dbo.DataSync ORDER BY Layer")).ToList();

        string? Period(Indicator i, string edition) =>
            syncs.FirstOrDefault(s => s.Layer == $"{i.Source.Name} ({edition})")?.Period;

        Figure? Read(Indicator i, string fips)
        {
            if (!rows.TryGetValue((i.Key, "current", fips), out var now)) return null;
            rows.TryGetValue((i.Key, "earlier", fips), out var then);
            return Compare(i.Unit, now.Value, now.Margin, then?.Value, then?.Margin) with { Fips = fips, Rating = now.Rating };
        }

        var indicators = Catalog.Indicators.Select(i => new IndicatorView(
            i.Key, i.Group, i.Label, i.Unit, i.Description,
            i.Source == Catalog.RiskIndex ? Catalog.FemaName : Catalog.CensusName,
            Period(i, "current") ?? "", i.HasEarlier ? Period(i, "earlier") : null,
            [.. counties.Select(county => Read(i, county.Fips)).OfType<Figure>()],
            Read(i, SyncService.StateFips))).ToList();

        return new(counties, indicators, [.. syncs.Select(s => new SourceView(s.Layer, s.Period, s.SourceUrl, s.RetrievedUtc))]);
    }

    /// <summary>Shares and ages change by a number of points or years; everything else changes by a percentage.</summary>
    public static Figure Compare(Unit unit, double now, double? nowMargin, double? then, double? thenMargin)
    {
        double? change = then is not { } earlier ? null
            : unit is Unit.Percent or Unit.Years ? now - earlier
            : earlier > 0 ? (now - earlier) / earlier * 100 : null;
        bool? clear = change is null ? null : Estimate.Differs(new(now, nowMargin), new(then!.Value, thenMargin));
        return new("", now, nowMargin, null, then, thenMargin, change, clear);
    }

    public async Task<FeatureCollection> ShapesAsync(CancellationToken ct)
    {
        await using var c = await db.OpenAsync(ct);
        var reader = new WKBReader();
        var shapes = new FeatureCollection();
        foreach (var (fips, name, wkb) in await c.QueryAsync<(string, string, byte[])>("SELECT Fips, Name, Shape.STAsBinary() FROM dbo.County"))
            shapes.Add(new Feature(reader.Read(wkb), new AttributesTable { { "fips", fips }, { "name", name } }));
        return shapes;
    }

    public static string Csv(DashboardView view)
    {
        var names = view.Counties.ToDictionary(c => c.Fips, c => c.Name + " County");
        names[SyncService.StateFips] = "South Carolina";
        var csv = new StringBuilder("place,fips,indicator,unit,period,value,margin_of_error,rating,earlier_period,earlier_value,earlier_margin_of_error,source\r\n");
        foreach (var i in view.Indicators)
            foreach (var f in i.State is { } state ? i.Counties.Append(state) : i.Counties)
                csv.AppendJoin(',', new object?[]
                {
                    names[f.Fips], f.Fips, i.Label, i.Unit, i.Period, f.Value, f.Margin, f.Rating,
                    f.Earlier is null ? null : i.EarlierPeriod, f.Earlier, f.EarlierMargin, i.SourceName,
                }.Select(Cell)).Append("\r\n");
        return csv.ToString();
    }

    private static string Cell(object? value)
    {
        var text = value is double number
            ? Math.Round(number, 4).ToString(CultureInfo.InvariantCulture)
            : Convert.ToString(value, CultureInfo.InvariantCulture) ?? "";
        return text.AsSpan().IndexOfAny(",\"\r\n") >= 0 ? $"\"{text.Replace("\"", "\"\"")}\"" : text;
    }
}
