using System.Reflection;
using Dapper;
using Microsoft.Data.SqlClient;

namespace CoastalCounties.Api.Data;

/// <summary>Opens SQL Server connections and creates the tables on first run.</summary>
public sealed class Database(IConfiguration config)
{
    private readonly string _connectionString =
        config.GetConnectionString("CoastalCounties")
        ?? throw new InvalidOperationException("ConnectionStrings:CoastalCounties is not set.");

    public async Task<SqlConnection> OpenAsync(CancellationToken ct = default)
    {
        var connection = new SqlConnection(_connectionString);
        await connection.OpenAsync(ct);
        return connection;
    }

    public async Task EnsureCreatedAsync(CancellationToken ct = default)
    {
        var builder = new SqlConnectionStringBuilder(_connectionString);
        var name = builder.InitialCatalog;

        // A hosted database already exists; only a fresh local server needs this step.
        if (config.GetValue("CreateDatabase", false))
        {
            builder.InitialCatalog = "master";
            await using var master = new SqlConnection(builder.ConnectionString);
            await master.OpenAsync(ct);
            var quoted = "[" + name.Replace("]", "]]") + "]";
            await master.ExecuteAsync($"IF DB_ID(@name) IS NULL CREATE DATABASE {quoted}", new { name });
        }

        await using var stream = Assembly.GetExecutingAssembly()
            .GetManifestResourceStream("CoastalCounties.Api.Data.schema.sql")!;
        using var reader = new StreamReader(stream);
        await using var connection = await OpenAsync(ct);
        await connection.ExecuteAsync(await reader.ReadToEndAsync(ct));
    }
}
