using System.Text;
using System.Text.Json.Serialization;
using System.Threading.RateLimiting;
using CoastalCounties.Api.Dashboard;
using CoastalCounties.Api.Data;
using CoastalCounties.Api.Sync;
using NetTopologySuite.IO.Converters;

var builder = WebApplication.CreateBuilder(args);
var perMinute = builder.Configuration.GetValue("RateLimit:PerMinute", 120);
builder.Services.ConfigureHttpJsonOptions(o =>
{
    o.SerializerOptions.Converters.Add(new JsonStringEnumConverter());
    o.SerializerOptions.Converters.Add(new GeoJsonConverterFactory());
});
builder.Services.AddSingleton<Database>();
builder.Services.AddSingleton<UsageCounter>();
builder.Services.AddScoped<DashboardService>();
builder.Services.AddScoped<SyncService>();
builder.Services.AddHttpClient<ArcGisClient>(c => c.Timeout = TimeSpan.FromMinutes(2));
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
        "style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https://*.arcgis.com; " +
        "connect-src 'self' blob: data: https://*.arcgis.com; " +
        "font-src 'self' data: https://*.arcgis.com; object-src 'none'; base-uri 'self'; frame-ancestors 'none'";
    return next();
});
app.UseDefaultFiles();
app.UseStaticFiles();
app.UseRateLimiter();

var api = app.MapGroup("/api").RequireRateLimiting("per-visitor");

api.MapGet("/dashboard", async (DashboardService s, UsageCounter usage, CancellationToken ct) =>
{
    var view = await s.ReadAsync(ct);
    // The first copy takes a few seconds after a new install.
    if (view.Counties.Count == 0) return Results.Problem("The data is still loading.", statusCode: 503);
    await usage.CountAsync("dashboard");
    return Results.Ok(view);
});

api.MapGet("/counties.geojson", async (DashboardService s, CancellationToken ct) =>
    Results.Json(await s.ShapesAsync(ct), contentType: "application/geo+json"));

api.MapGet("/coastal-counties.csv", async (DashboardService s, UsageCounter usage, CancellationToken ct) =>
{
    await usage.CountAsync("csv download");
    return Results.File(Encoding.UTF8.GetBytes(DashboardService.Csv(await s.ReadAsync(ct))), "text/csv", "sc-coastal-counties.csv");
});

app.MapFallbackToFile("index.html");
app.Run();
