using CoastalCounties.Api.Data;
using Dapper;

namespace CoastalCounties.Api.Sync;

/// <summary>Refreshes the copy of the source data when it is missing or out of date.</summary>
public sealed class SyncWorker(IServiceScopeFactory scopes, Database db, IConfiguration config, ILogger<SyncWorker> log)
    : BackgroundService
{
    protected override async Task ExecuteAsync(CancellationToken ct)
    {
        var maxAge = TimeSpan.FromDays(config.GetValue("Sync:MaxAgeDays", 7));
        using var timer = new PeriodicTimer(TimeSpan.FromHours(6));
        do
        {
            try
            {
                if (await AgeAsync(ct) is { } age && age < maxAge) continue;
                using var scope = scopes.CreateScope();
                await scope.ServiceProvider.GetRequiredService<SyncService>().RunAsync(ct);
            }
            catch (Exception ex) when (ex is not OperationCanceledException)
            {
                // The previous copy stays in place and its date stays visible to readers.
                log.LogError(ex, "Sync failed; it will be tried again");
            }
        }
        while (await timer.WaitForNextTickAsync(ct));
    }

    private async Task<TimeSpan?> AgeAsync(CancellationToken ct)
    {
        await using var c = await db.OpenAsync(ct);
        var oldest = await c.ExecuteScalarAsync<DateTime?>("SELECT MIN(RetrievedUtc) FROM dbo.DataSync");
        return oldest is null ? null : DateTime.UtcNow - oldest;
    }
}
