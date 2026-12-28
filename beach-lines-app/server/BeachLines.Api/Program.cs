using System.Text.Json.Serialization;
using System.Threading.RateLimiting;
using BeachLines.Api.Data;
using BeachLines.Api.Geocoding;
using BeachLines.Api.Snapshots;
using BeachLines.Api.Sync;

var builder = WebApplication.CreateBuilder(args);
var perMinute = builder.Configuration.GetValue("RateLimit:PerMinute", 120);
builder.Services.ConfigureHttpJsonOptions(o =>
    o.SerializerOptions.Converters.Add(new JsonStringEnumConverter()));
builder.Services.AddSingleton<Database>();
builder.Services.AddSingleton<UsageCounter>();
builder.Services.AddScoped<SnapshotService>();
builder.Services.AddScoped<SyncService>();
builder.Services.AddHttpClient<ArcGisClient>(c => c.Timeout = TimeSpan.FromMinutes(2));
builder.Services.AddHttpClient<AddressLookup>(c => c.Timeout = TimeSpan.FromSeconds(15));
builder.Services.AddHostedService<SyncWorker>();
builder.Services.AddProblemDetails();
builder.Services.AddRateLimiter(o =>
{
    o.RejectionStatusCode = StatusCodes.Status429TooManyRequests;
    o.AddPolicy("per-visitor", context => RateLimitPartition.GetFixedWindowLimiter(
        context.Connection.RemoteIpAddress?.ToString() ?? "unknown",
        _ => new FixedWindowRateLimiterOptions { PermitLimit = perMinute, Window = TimeSpan.FromMinutes(1) }));
});

var app = builder.Build();
await app.Services.GetRequiredService<Database>().EnsureCreatedAsync();

app.UseExceptionHandler();
app.Use((context, next) =>
{
    var headers = context.Response.Headers;
    headers.XContentTypeOptions = "nosniff";
    headers.XFrameOptions = "DENY";
    headers["Referrer-Policy"] = "strict-origin-when-cross-origin";
    // The Esri SDK needs WebAssembly, blob workers and inline styles; scripts stay same-origin.
    headers.ContentSecurityPolicy =
        "default-src 'self'; script-src 'self' 'wasm-unsafe-eval'; worker-src 'self' blob:; " +
        "style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https://*.arcgis.com https://basemap.nationalmap.gov https://gis.des.sc.gov; " +
        "connect-src 'self' blob: data: https://*.arcgis.com https://basemap.nationalmap.gov https://gis.des.sc.gov; " +
        "font-src 'self' data: https://*.arcgis.com; object-src 'none'; base-uri 'self'; frame-ancestors 'none'";
    return next();
});
app.UseDefaultFiles();
app.UseStaticFiles();
app.UseRateLimiter();

var api = app.MapGroup("/api").RequireRateLimiting("per-visitor");

api.MapGet("/about", async (SnapshotService s, CancellationToken ct) => new
{
    Sources = await s.SourcesAsync(ct),
});

api.MapGet("/beaches", (SnapshotService s, CancellationToken ct) => s.BeachesAsync(ct));

api.MapGet("/beaches/{id:int}/snapshot", async (int id, SnapshotService s, UsageCounter usage, CancellationToken ct) =>
{
    if (await s.BeachAsync(id, ct) is not { } snapshot) return Results.NotFound();
    await usage.CountAsync("beach snapshot");
    return Results.Ok(snapshot);
});

api.MapGet("/parcels", async (string? q, SnapshotService s, CancellationToken ct) =>
    q is { Length: > 0 and <= 50 }
        ? Results.Ok(await s.SearchParcelsAsync(q, ct))
        : Results.BadRequest(new { error = "Enter a parcel number of up to 50 characters." }));

// The export of the saved copy reads this; it is off on a public service.
if (app.Configuration.GetValue("AllowExport", false))
    api.MapGet("/parcels/all", (SnapshotService s, CancellationToken ct) => s.AllParcelsAsync(ct));

api.MapGet("/parcels/{id:int}/snapshot", async (int id, SnapshotService s, UsageCounter usage, CancellationToken ct) =>
{
    if (await s.ParcelAsync(id, ct) is not { } snapshot) return Results.NotFound();
    await usage.CountAsync("parcel snapshot");
    return Results.Ok(snapshot);
});

api.MapGet("/addresses", async (string? q, AddressLookup lookup, ILogger<AddressLookup> log, CancellationToken ct) =>
{
    if (q is not { Length: >= 5 and <= 200 })
        return Results.BadRequest(new { error = "Enter a street address with a city or ZIP code." });
    try
    {
        return await lookup.FindAsync(q, ct) is { } result ? Results.Ok(result) : Results.NotFound();
    }
    catch (Exception ex) when (ex is HttpRequestException or TaskCanceledException && !ct.IsCancellationRequested)
    {
        log.LogWarning(ex, "Address lookup is unavailable");
        return Results.Problem("Address search is unavailable right now.", statusCode: 503);
    }
});

app.MapFallbackToFile("index.html");
app.Run();

/// <summary>Made public so the tests can start the app.</summary>
public partial class Program;
