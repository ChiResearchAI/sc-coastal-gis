using System.Data;
using System.Globalization;
using BeachLines.Api.Data;
using Dapper;
using Microsoft.Data.SqlClient;
using NetTopologySuite.Features;
using NetTopologySuite.IO;

namespace BeachLines.Api.Sync;

/// <summary>
/// Copies the State's public layers into SQL Server. The copy is replaced in one
/// transaction, so readers see either the old data or the new data, never a mix.
/// </summary>
public sealed class SyncService(ArcGisClient arcgis, Database db, IConfiguration config, ILogger<SyncService> log)
{
    private readonly string _root = config["ArcGis:ServicesRoot"]
        ?? throw new InvalidOperationException("ArcGis:ServicesRoot is not set.");

    private sealed record Column(string Name, Type Type, Func<IFeature, object?> Value);

    public async Task RunAsync(CancellationToken ct)
    {
        // Baseline2026 and Setback2026 hold every beach's lines in effect. The older pair is kept
        // only where a beach was re-established, so the two dates can be compared.
        var layers = new[]
        {
            await LoadAsync("Beach areas", "Shorelines/MapServer/11", "OBJECTID_1", "OBJECTID_1,NAME",
            [
                new("Id", typeof(int), f => Int(f, "OBJECTID_1")),
                new("Name", typeof(string), f => Str(f, "NAME")),
            ], ct),
            await LoadAsync("Parcels", "Shorelines/MapServer/10", "OBJECTID", "OBJECTID,PINSEARCH,PSEARCH,COUNTY,BEACHAREA",
            [
                new("Id", typeof(int), f => Int(f, "OBJECTID")),
                new("Pin", typeof(string), f => Str(f, "PINSEARCH")),
                new("AltPin", typeof(string), f => Str(f, "PSEARCH")),
                new("County", typeof(string), f => TitleCase(Str(f, "COUNTY"))),
                new("BeachName", typeof(string), f => Str(f, "BEACHAREA") ?? ""),
            ], ct),
            await LoadAsync("Baselines in effect", "Shorelines/MapServer/12", "OBJECTID", "OBJECTID,Beach,Zone,Data_Year",
                LineColumns("OBJECTID", "baseline", "current", zone: "Zone", year: "Data_Year"), ct),
            await LoadAsync("Setback lines in effect", "Shorelines/MapServer/13", "OBJECTID", "OBJECTID,Beach,AvgRate_Ft",
                LineColumns("OBJECTID", "setback", "current", rate: "AvgRate_Ft"), ct),
            await LoadAsync("Earlier baselines", "Shorelines/MapServer/2", "OBJECTID_1", "OBJECTID_1,Beach,Zone,Year",
                LineColumns("OBJECTID_1", "baseline", "previous", zone: "Zone", year: "Year"), ct),
            await LoadAsync("Earlier setback lines", "Shorelines/MapServer/3", "OBJECTID", "OBJECTID,Beach,Rate",
                LineColumns("OBJECTID", "setback", "previous", rate: "Rate"), ct),
            await LoadAsync("Nourishment projects", "Renourishment/MapServer/0", "OBJECTID_1",
                "OBJECTID_1,AREA,YEAR,PERMIT,SPONSOR,SAND_SOURC,SHORE_FT,SAND_VOL_C,TOTAL_FUND",
            [
                new("Id", typeof(int), f => Int(f, "OBJECTID_1")),
                new("Area", typeof(string), f => Str(f, "AREA") ?? ""),
                new("ProjectYear", typeof(int), f => SourceValues.Year(Str(f, "YEAR"))),
                new("Permit", typeof(string), f => Str(f, "PERMIT")),
                new("Sponsor", typeof(string), f => Str(f, "SPONSOR")),
                new("SandSource", typeof(string), f => Str(f, "SAND_SOURC")),
                new("LengthFt", typeof(double), f => Positive(f, "SHORE_FT")),
                new("SandCubicYards", typeof(double), f => Positive(f, "SAND_VOL_C")),
                new("TotalCost", typeof(double), f => Positive(f, "TOTAL_FUND")),
            ], ct),
            await LoadAsync("Public access points", "BeachAccess/MapServer/0", "OBJECTID",
                "OBJECTID,NAME,Parking_Sp,Handicap_A,Restrooms",
            [
                new("Id", typeof(int), f => Int(f, "OBJECTID")),
                new("Name", typeof(string), f => Str(f, "NAME") ?? "Unnamed access point"),
                new("ParkingSpaces", typeof(string), f => Str(f, "Parking_Sp")),
                new("AccessibleAccess", typeof(string), f => Str(f, "Handicap_A")),
                new("Restrooms", typeof(string), f => Str(f, "Restrooms")),
            ], ct),
        };

        await using var connection = await db.OpenAsync(ct);
        await using var tx = (SqlTransaction)await connection.BeginTransactionAsync(ct);
        await connection.ExecuteAsync(
            "DELETE dbo.BeachArea; DELETE dbo.Parcel; DELETE dbo.JurisdictionLine; " +
            "DELETE dbo.NourishmentProject; DELETE dbo.NourishmentBeach; DELETE dbo.AccessPoint; DELETE dbo.DataSync;", transaction: tx);

        foreach (var (layer, table) in layers)
        {
            await StageAsync(connection, tx, table, ct);
            await connection.ExecuteAsync(InsertSql(layer.Name), transaction: tx, commandTimeout: 600);
            await connection.ExecuteAsync("DROP TABLE #stage", transaction: tx);
            await connection.ExecuteAsync(
                "INSERT dbo.DataSync (Layer, SourceUrl, RetrievedUtc, [RowCount]) VALUES (@Name, @Url, SYSUTCDATETIME(), @Rows)",
                new { layer.Name, layer.Url, Rows = table.Rows.Count }, tx);
        }

        await AssignBeachesAsync(connection, tx);
        await tx.CommitAsync(ct);
        log.LogInformation("Sync finished: {Rows} rows", layers.Sum(l => l.Table.Rows.Count));
    }

    private sealed record Layer(string Name, string Url);

    private async Task<(Layer Layer, DataTable Table)> LoadAsync(
        string name, string path, string idField, string fields, Column[] columns, CancellationToken ct)
    {
        var url = $"{_root}/{path}";
        var expected = await arcgis.CountAsync(url, ct);
        var table = new DataTable();
        foreach (var column in columns) table.Columns.Add(column.Name, column.Type);
        table.Columns.Add("Wkb", typeof(byte[]));

        var writer = new WKBWriter();
        var read = 0;
        await foreach (var feature in arcgis.ReadAsync(url, idField, fields, ct))
        {
            read++;
            if (feature.Geometry is null || feature.Geometry.IsEmpty)
            {
                log.LogWarning("{Layer}: record {Id} has no shape and was skipped", name, feature.Attributes[idField]);
                continue;
            }
            var row = table.NewRow();
            foreach (var column in columns) row[column.Name] = column.Value(feature) ?? DBNull.Value;
            row["Wkb"] = writer.Write(feature.Geometry);
            table.Rows.Add(row);
        }

        // A short read must fail the sync rather than quietly publish partial data.
        if (read != expected)
            throw new InvalidOperationException($"{name}: read {read} records but the service reports {expected}.");
        log.LogInformation("{Layer}: {Read} records", name, read);
        return (new Layer(name, url), table);
    }

    private static Column[] LineColumns(
        string id, string kind, string edition, string? zone = null, string? year = null, string? rate = null) =>
    [
        new("SourceId", typeof(int), f => Int(f, id)),
        new("Kind", typeof(string), _ => kind),
        new("Edition", typeof(string), _ => edition),
        new("SourceBeach", typeof(string), f => Str(f, "Beach") ?? ""),
        new("Zone", typeof(string), f => zone is null ? null : SourceValues.Zone(Str(f, zone))),
        new("DataYear", typeof(int), f => year is null ? null : SourceValues.Year(Str(f, year))),
        new("RateFtPerYr", typeof(decimal), f => rate is null ? null : SourceValues.Rate(Str(f, rate))),
    ];

    private static async Task StageAsync(SqlConnection connection, SqlTransaction tx, DataTable table, CancellationToken ct)
    {
        var columns = table.Columns.Cast<DataColumn>().Select(c => $"[{c.ColumnName}] {SqlType(c.DataType)} NULL");
        await connection.ExecuteAsync($"CREATE TABLE #stage ({string.Join(", ", columns)})", transaction: tx);
        using var bulk = new SqlBulkCopy(connection, SqlBulkCopyOptions.Default, tx)
        {
            DestinationTableName = "#stage",
            BulkCopyTimeout = 600,
        };
        await bulk.WriteToServerAsync(table, ct);
    }

    private static string SqlType(Type type) =>
        type == typeof(int) ? "int"
        : type == typeof(double) ? "float"
        : type == typeof(decimal) ? "decimal(9,4)"
        : type == typeof(byte[]) ? "varbinary(max)"
        : "nvarchar(300)";

    private static string InsertSql(string layer)
    {
        const string geom = "geometry::STGeomFromWKB(Wkb, 2273).MakeValid()";
        return layer switch
        {
            // LinesInEffect and HasPrevious are filled in by AssignBeachesAsync.
            "Beach areas" => $"INSERT dbo.BeachArea (Id, Name, LinesInEffect, HasPrevious, Geom) SELECT Id, Name, '', 0, {geom} FROM #stage",
            "Parcels" => $"INSERT dbo.Parcel (Id, Pin, AltPin, County, BeachName, Geom) SELECT Id, Pin, AltPin, County, BeachName, {geom} FROM #stage",
            "Nourishment projects" => $"INSERT dbo.NourishmentProject (Id, Area, ProjectYear, Permit, Sponsor, SandSource, LengthFt, SandCubicYards, TotalCost, Geom) SELECT Id, Area, ProjectYear, Permit, Sponsor, SandSource, LengthFt, SandCubicYards, TotalCost, {geom} FROM #stage",
            "Public access points" => $"INSERT dbo.AccessPoint (Id, Name, ParkingSpaces, AccessibleAccess, Restrooms, Geom) SELECT Id, Name, ParkingSpaces, AccessibleAccess, Restrooms, {geom} FROM #stage",
            _ => $"INSERT dbo.JurisdictionLine (SourceId, Kind, Edition, SourceBeach, Zone, DataYear, RateFtPerYr, Geom) SELECT SourceId, Kind, Edition, SourceBeach, Zone, DataYear, RateFtPerYr, {geom} FROM #stage",
        };
    }

    /// <summary>
    /// The layers spell beach names differently ("Pokoy", "Pockoy", "Botany Bay/Pockoy"), so
    /// records are matched to a beach by location rather than by name.
    /// </summary>
    private static async Task AssignBeachesAsync(SqlConnection connection, SqlTransaction tx)
    {
        foreach (var beach in await connection.QueryAsync<(int Id, string Name)>(
                     "SELECT Id, Name FROM dbo.BeachArea", transaction: tx))
        {
            await connection.ExecuteAsync(
                "UPDATE dbo.BeachArea SET LinesInEffect = @effect, HasPrevious = @previous WHERE Id = @Id",
                new
                {
                    beach.Id,
                    effect = SourceValues.LinesInEffect(beach.Name),
                    previous = SourceValues.IsPhaseOne(beach.Name),
                }, tx);
        }

        // Parcels carry the State's own beach name, which wins where it matches.
        await connection.ExecuteAsync(
            "UPDATE p SET BeachId = b.Id FROM dbo.Parcel p JOIN dbo.BeachArea b ON b.Name = p.BeachName",
            transaction: tx);

        foreach (var table in new[] { "Parcel", "JurisdictionLine", "AccessPoint" })
        {
            await connection.ExecuteAsync(
                $"""
                 UPDATE t SET BeachId = b.Id
                 FROM dbo.{table} t
                 CROSS APPLY (
                     SELECT TOP 1 a.Id FROM dbo.BeachArea a
                     WHERE a.Geom.STDistance(t.Geom) <= 1000
                     ORDER BY a.Geom.STIntersection(t.Geom).STLength() DESC, a.Geom.STDistance(t.Geom)
                 ) b
                 WHERE t.BeachId IS NULL
                 """, transaction: tx, commandTimeout: 600);
        }

        // Projects are drawn just offshore of the beach polygons. A project belongs to every beach that
        // it runs along for at least 2,000 feet, or for half its length if it is shorter than that.
        await connection.ExecuteAsync(
            """
            INSERT dbo.NourishmentBeach (ProjectId, BeachId)
            SELECT n.Id, a.Id FROM dbo.NourishmentProject n
            JOIN dbo.BeachArea a ON a.Geom.STDistance(n.Geom) <= 1000
            CROSS APPLY (SELECT a.Geom.STBuffer(1000).STIntersection(n.Geom).STLength() Shared) o
            WHERE o.Shared >= 2000 OR o.Shared >= n.Geom.STLength() / 2
            """, transaction: tx, commandTimeout: 600);

        await connection.ExecuteAsync(
            """
            DELETE l FROM dbo.JurisdictionLine l
            LEFT JOIN dbo.BeachArea b ON b.Id = l.BeachId
            WHERE l.Edition = 'previous' AND ISNULL(b.HasPrevious, 0) = 0
            """, transaction: tx);
    }

    private static string? Str(IFeature f, string name) =>
        SourceValues.Text(Convert.ToString(f.Attributes[name], CultureInfo.InvariantCulture));

    private static int Int(IFeature f, string name) => Convert.ToInt32(f.Attributes[name], CultureInfo.InvariantCulture);

    /// <summary>Zero means "not recorded" in these columns, so it is stored as null.</summary>
    private static double? Positive(IFeature f, string name) =>
        f.Attributes[name] is { } value && Convert.ToDouble(value, CultureInfo.InvariantCulture) is > 0 and var number
            ? number : null;

    private static string TitleCase(string? value) =>
        CultureInfo.InvariantCulture.TextInfo.ToTitleCase((value ?? "").ToLowerInvariant());
}
