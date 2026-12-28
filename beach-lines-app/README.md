# South Carolina Beach Lines

A working example, not deployed production software. Built by CHIRESEARCH TECHNOLOGIES, LLC.
It is an independent site, not a State website.

Look up a beach, parcel or address and see where the State's baseline and setback line fall, the
long-term shoreline change rate, how that beach compares with the others, and its nourishment
history. Every place has a snapshot report that prints or saves as a PDF.

## Parts

| Part | Built with |
|---|---|
| `client/` | TypeScript, React, ArcGIS Maps SDK for JavaScript 5.2, Calcite 5.2, ECharts |
| `server/BeachLines.Api` | C#, ASP.NET Core on .NET 10 |
| Database | SQL Server with spatial indexes (`Data/schema.sql`, created on first start) |
| Source data | SCDES public ArcGIS REST services, copied weekly |

The map draws the State's layers live. Findings come from the SQL Server copy, stored in EPSG:2273
(South Carolina State Plane, international feet). Each refresh replaces the copy in one transaction
and stops if the record count differs from what the service reports.

## Run it

Needs .NET 10, Node 22 and SQL Server 2022.

```
cd client && npm ci && npm run build
cd ../server/BeachLines.Api
export ConnectionStrings__BeachLines="Server=...;Database=BeachLines;..."
export CreateDatabase=true      # only for a new local server
dotnet run
```

The first start copies the State's data, which takes about a minute. For a server, use
`dotnet publish -c Release` after building the client; the client is included in the output.

## Settings

| Setting | Meaning |
|---|---|
| `ConnectionStrings:BeachLines` | SQL Server connection. Never put it in a file in this folder. |
| `Sync:MaxAgeDays` | How old the copy may get before it is refreshed |
| `RateLimit:PerMinute` | Requests allowed per visitor each minute, 120 unless set |
| `AllowExport` | Turns on the parcel list that `client/scripts/export-saved.mjs` reads. Leave it off on a public service |
| `Geocoder:Url` | U.S. Census geocoder, which needs no key |

## Test it

```
dotnet test server/BeachLines.Tests
cd client && npm test
npm run test:browser            # needs the service running; CHROMIUM_PATH is optional
```

The browser tests include axe checks for WCAG 2.1 A and AA at desktop and 320-pixel width.
Automated checks don't cover everything in WCAG; a manual screen-reader review is still to do.

## Known limits

- Line positions are approximate, as the State says of its own viewer. This is not a survey.
- Beach-line dates come from the State's viewer text, not from a field in the data. Update
  `SourceValues.cs` and `client/src/map/layers.ts` when the State establishes the next set of lines.
- The State publishes no setback line for Folly Beach, so that beach has no rate.
- The Census geocoder places an address along its street, so the person chooses the parcel.
- The aerial imagery is the U.S. Geological Survey's public-domain layer. It gets soft at the closest zoom levels.
