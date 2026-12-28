using Dapper;

namespace CoastalCounties.Api.Data;

/// <summary>Keeps daily totals only: nothing about who asked or what they asked for.</summary>
public sealed class UsageCounter(Database db, ILogger<UsageCounter> log)
{
    public async Task CountAsync(string name)
    {
        try
        {
            await using var c = await db.OpenAsync();
            await c.ExecuteAsync(
                """
                MERGE dbo.UsageDaily WITH (HOLDLOCK) AS t
                USING (SELECT CAST(SYSUTCDATETIME() AS date) AS Day, @name AS Event) AS s
                ON t.Day = s.Day AND t.Event = s.Event
                WHEN MATCHED THEN UPDATE SET Total += 1
                WHEN NOT MATCHED THEN INSERT (Day, Event, Total) VALUES (s.Day, s.Event, 1);
                """, new { name });
        }
        catch (Exception ex)
        {
            // Counting must never stop someone getting their answer.
            log.LogWarning(ex, "Could not record usage");
        }
    }
}
