namespace CoastalCounties.Api.Dashboard;

/// <summary>A published figure and its 90 percent margin of error, where there is one.</summary>
public readonly record struct Estimate(double Value, double? Margin)
{
    /// <summary>Adds estimates, combining margins the way the Census Bureau's handbook sets out.</summary>
    public static Estimate Sum(params ReadOnlySpan<Estimate> parts)
    {
        double value = 0, squares = 0;
        foreach (var part in parts)
        {
            value += part.Value;
            squares += Square(part.Margin ?? 0);
        }
        return new(value, Math.Sqrt(squares));
    }

    /// <summary>The share of a whole, in percent, with the Census Bureau's margin for a proportion.</summary>
    public static Estimate? Percent(Estimate part, Estimate whole)
    {
        if (whole.Value <= 0) return null;
        var share = part.Value / whole.Value;
        var partMargin = Square(part.Margin ?? 0);
        var wholeMargin = Square(share) * Square(whole.Margin ?? 0);
        // The handbook switches to the ratio formula when the difference would be negative.
        var under = partMargin >= wholeMargin ? partMargin - wholeMargin : partMargin + wholeMargin;
        return new(share * 100, Math.Sqrt(under) / whole.Value * 100);
    }

    /// <summary>True when the difference is larger than its margin at the 90 percent level.</summary>
    public static bool Differs(Estimate a, Estimate b) =>
        Math.Abs(a.Value - b.Value) > Math.Sqrt(Square(a.Margin ?? 0) + Square(b.Margin ?? 0));

    private static double Square(double x) => x * x;
}
