using BeachLines.Api.Data;
using Dapper;
using Microsoft.Data.SqlClient;
using NetTopologySuite.Geometries;
using NetTopologySuite.IO;

namespace BeachLines.Api.Snapshots;

/// <summary>Reads the SQL Server copy and assembles the beach and parcel snapshots.</summary>
public sealed class SnapshotService(Database db)
{
    private const string EarlierLines = "Before July 24, 2026";

    public async Task<IReadOnlyList<BeachListItem>> BeachesAsync(CancellationToken ct)
    {
        await using var c = await db.OpenAsync(ct);
        return (await c.QueryAsync<BeachListItem>(
            "SELECT Id, Name, LinesInEffect FROM dbo.BeachArea ORDER BY Name")).AsList();
    }

    /// <summary>Finds parcels whose number starts with the text typed, ignoring dashes and spaces.</summary>
    public async Task<IReadOnlyList<ParcelMatch>> SearchParcelsAsync(string query, CancellationToken ct)
    {
        var digits = new string(query.Where(char.IsLetterOrDigit).ToArray());
        if (digits.Length < 4) return [];
        await using var c = await db.OpenAsync(ct);
        return (await c.QueryAsync<ParcelMatch>(
            """
            SELECT TOP 20 Id, Pin, AltPin, County, BeachName FROM dbo.Parcel
            WHERE Pin LIKE @prefix OR AltPin LIKE @prefix
            ORDER BY Pin, Id
            """, new { prefix = digits + "%" })).AsList();
    }

    public async Task<IReadOnlyList<ParcelMatch>> AllParcelsAsync(CancellationToken ct)
    {
        await using var c = await db.OpenAsync(ct);
        return (await c.QueryAsync<ParcelMatch>(
            "SELECT Id, Pin, AltPin, County, BeachName FROM dbo.Parcel ORDER BY Pin, Id")).AsList();
    }

    /// <summary>Returns the parcels in the order asked for.</summary>
    public async Task<IReadOnlyList<ParcelMatch>> ParcelsAsync(IReadOnlyCollection<int> ids, CancellationToken ct)
    {
        await using var c = await db.OpenAsync(ct);
        var found = (await c.QueryAsync<ParcelMatch>(
            "SELECT Id, Pin, AltPin, County, BeachName FROM dbo.Parcel WHERE Id IN @ids", new { ids }))
            .ToDictionary(p => p.Id);
        return ids.Where(found.ContainsKey).Select(id => found[id]).ToList();
    }

    public async Task<BeachSnapshot?> BeachAsync(int id, CancellationToken ct)
    {
        await using var c = await db.OpenAsync(ct);
        return await BeachAsync(c, id);
    }

    public async Task<ParcelSnapshot?> ParcelAsync(int id, CancellationToken ct)
    {
        await using var c = await db.OpenAsync(ct);
        var row = await c.QuerySingleOrDefaultAsync<ParcelRow>(
            """
            SELECT Id, Pin, AltPin, County, BeachName, BeachId, Geom.STArea() AreaSqFt, Geom.STAsBinary() Wkb
            FROM dbo.Parcel WHERE Id = @id
            """, new { id });
        if (row?.BeachId is not { } beachId || await BeachAsync(c, beachId) is not { } beach) return null;

        var shape = new WKBReader().Read(row.Wkb);
        var hasPrevious = await c.ExecuteScalarAsync<bool>(
            "SELECT HasPrevious FROM dbo.BeachArea WHERE Id = @beachId", new { beachId });
        var accessPoints = await c.ExecuteScalarAsync<int>(
            """
            DECLARE @p geometry = (SELECT Geom FROM dbo.Parcel WHERE Id = @id);
            SELECT COUNT(*) FROM dbo.AccessPoint WHERE Geom.STDistance(@p) <= 2640
            """, new { id });

        return new ParcelSnapshot(
            new ParcelMatch(row.Id, row.Pin, row.AltPin, row.County, row.BeachName),
            row.AreaSqFt,
            Finding(beach.Beach.LinesInEffect, LineGeometry.Locate(shape, await LinesNearAsync(c, id, beachId, "current"))),
            hasPrevious
                ? Finding(EarlierLines, LineGeometry.Locate(shape, await LinesNearAsync(c, id, beachId, "previous")))
                : null,
            accessPoints, beach);
    }

    public async Task<IReadOnlyList<Source>> SourcesAsync(CancellationToken ct)
    {
        await using var c = await db.OpenAsync(ct);
        return await SourcesAsync(c);
    }

    private sealed class ParcelRow
    {
        public int Id { get; init; }
        public string? Pin { get; init; }
        public string? AltPin { get; init; }
        public string County { get; init; } = "";
        public string BeachName { get; init; } = "";
        public int? BeachId { get; init; }
        public double AreaSqFt { get; init; }
        public byte[] Wkb { get; init; } = [];
    }

    private sealed class LineRow
    {
        public int SourceId { get; init; }
        public string Kind { get; init; } = "";
        public string? Zone { get; init; }
        public int? DataYear { get; init; }
        public decimal? RateFtPerYr { get; init; }
        public byte[] Wkb { get; init; } = [];
    }

    private static LineFinding Finding(string inEffect, ParcelLines lines) => new(
        inEffect, lines.Position, lines.BaselineFt, lines.SetbackFt,
        lines.NearestBaseline?.Zone, lines.NearestBaseline?.DataYear, (double?)lines.NearestSetback?.RateFtPerYr);

    /// <summary>The beach's own lines, plus a neighbor's where the parcel is close to the boundary.</summary>
    private static async Task<List<Line>> LinesNearAsync(SqlConnection c, int parcelId, int beachId, string edition)
    {
        var reader = new WKBReader();
        var rows = await c.QueryAsync<LineRow>(
            """
            DECLARE @p geometry = (SELECT Geom FROM dbo.Parcel WHERE Id = @parcelId);
            SELECT SourceId, Kind, Zone, DataYear, RateFtPerYr, Geom.STAsBinary() Wkb
            FROM dbo.JurisdictionLine
            WHERE Edition = @edition AND (BeachId = @beachId OR Geom.STDistance(@p) <= 500)
            """, new { parcelId, beachId, edition });
        return rows.Select(r =>
            new Line(r.SourceId, r.Kind, r.Zone, r.DataYear, r.RateFtPerYr, reader.Read(r.Wkb))).ToList();
    }

    private static async Task<IReadOnlyList<Source>> SourcesAsync(SqlConnection c) =>
        (await c.QueryAsync<Source>(
            "SELECT Layer, SourceUrl, RetrievedUtc, [RowCount] FROM dbo.DataSync ORDER BY Layer")).AsList();

    private static async Task<BeachSnapshot?> BeachAsync(SqlConnection c, int id)
    {
        var beach = await c.QuerySingleOrDefaultAsync<BeachListItem>(
            "SELECT Id, Name, LinesInEffect FROM dbo.BeachArea WHERE Id = @id", new { id });
        if (beach is null) return null;

        var zones = (await c.QueryAsync<ZoneLength>(
            """
            SELECT ISNULL(Zone, 'Not recorded') Zone, SUM(Geom.STLength()) / 5280 Miles
            FROM dbo.JurisdictionLine
            WHERE BeachId = @id AND Kind = 'baseline' AND Edition = 'current'
            GROUP BY ISNULL(Zone, 'Not recorded') ORDER BY Miles DESC
            """, new { id })).AsList();

        var segments = (await c.QueryAsync<(int BeachId, string Name, double? Rate, double LengthFt)>(
            """
            SELECT b.Id, b.Name, CAST(l.RateFtPerYr AS float), l.Geom.STLength()
            FROM dbo.BeachArea b
            LEFT JOIN dbo.JurisdictionLine l ON l.BeachId = b.Id AND l.Kind = 'setback' AND l.Edition = 'current'
            WHERE l.Id IS NOT NULL
            """)).ToLookup(s => (s.BeachId, s.Name), s => (s.Rate, s.LengthFt));

        var comparison = segments
            .Select(g => new BeachRate(g.Key.BeachId, g.Key.Name, RateStats.Summarize(g.ToList()).MedianFtPerYr))
            .Where(b => b.MedianFtPerYr is not null)
            .OrderBy(b => b.MedianFtPerYr).ToList();

        var nourishments = (await c.QueryAsync<Nourishment>(
            """
            SELECT Id, Area, ProjectYear, Permit, Sponsor, SandSource, LengthFt, SandCubicYards, TotalCost
            FROM dbo.NourishmentProject
            WHERE Id IN (SELECT ProjectId FROM dbo.NourishmentBeach WHERE BeachId = @id)
            ORDER BY ProjectYear DESC, Id
            """, new { id })).AsList();

        var access = await c.QuerySingleAsync<AccessSummary>(
            """
            SELECT COUNT(*) Points,
                   ISNULL(SUM(CASE WHEN AccessibleAccess = 'Yes' THEN 1 ELSE 0 END), 0) WithAccessibleAccess,
                   ISNULL(SUM(CASE WHEN Restrooms = 'Yes' THEN 1 ELSE 0 END), 0) WithRestrooms
            FROM dbo.AccessPoint WHERE BeachId = @id
            """, new { id });

        return new BeachSnapshot(
            beach, zones.Sum(z => z.Miles), zones,
            RateStats.Summarize(segments[(beach.Id, beach.Name)].ToList()),
            comparison, nourishments, access, await SourcesAsync(c));
    }
}
