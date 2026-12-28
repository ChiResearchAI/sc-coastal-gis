using System.Globalization;

namespace BeachLines.Api.Sync;

/// <summary>Turns the State's published text values into typed ones, without guessing.</summary>
public static class SourceValues
{
    /// <summary>Beaches whose lines were re-established in the 2024-2028 review.</summary>
    private static readonly HashSet<string> PhaseOne = new(StringComparer.OrdinalIgnoreCase)
    {
        "Daufuskie Island", "Hilton Head Island", "Bay Point Island", "St Phillips Island",
        "Little Capers Island", "Pritchards Island", "Fripp Island", "Hunting Island", "Harbor Island",
    };

    public static bool IsPhaseOne(string beach) => PhaseOne.Contains(beach.Trim());

    public static string LinesInEffect(string beach) => IsPhaseOne(beach) ? "July 24, 2026" : "May 2018";

    /// <summary>Rates arrive as text. "N/A" and "&lt;null&gt;" mean the State published no rate.</summary>
    public static decimal? Rate(string? value) =>
        decimal.TryParse(value?.Trim(), NumberStyles.Float, CultureInfo.InvariantCulture, out var rate) ? rate : null;

    /// <summary>Accepts "2016", "2016_1" and 2016.0; zero means not recorded.</summary>
    public static int? Year(string? value)
    {
        var text = value?.Trim() ?? "";
        if (text.Length < 4 || !int.TryParse(text.AsSpan(0, 4), CultureInfo.InvariantCulture, out var year)) return null;
        return year is >= 1800 and <= 2100 ? year : null;
    }

    public static string? Zone(string? value) => value?.Trim().ToLowerInvariant() switch
    {
        null or "" => null,
        "standard" => "Standard",
        "stabilized inlet" => "Stabilized inlet",
        // The source layer spells this two ways.
        "unstabilized inlet" or "unstabiliized inlet" => "Unstabilized inlet",
        var other => other,
    };

    /// <summary>Some columns hold the literal text "&lt;Null&gt;" where there is no value.</summary>
    public static string? Text(string? value) =>
        string.IsNullOrWhiteSpace(value) || value.Trim().Equals("<null>", StringComparison.OrdinalIgnoreCase)
            ? null : value.Trim();
}
