# South Carolina Coastal Counties

A working example, not deployed production software. Built by CHIRESEARCH TECHNOLOGIES, LLC.
It is an independent site, not a State website.

Compare South Carolina's eight coastal counties on 14 indicators of people, homes and coastal
hazards. Choose a county on the map or from the list to see its profile beside the state's figures,
then print the profile or download every figure as a CSV file.

## Parts

| Part | Built with |
|---|---|
| `client/` | TypeScript, React, ArcGIS Maps SDK for JavaScript 5.2, Calcite 5.2, ECharts |
| `server/CoastalCounties.Api` | C#, ASP.NET Core on .NET 10 |
| Database | SQL Server (`Data/schema.sql`, created on first start) |
| Source data | Census Bureau American Community Survey and FEMA National Risk Index, read through public ArcGIS REST services |

`Sync/Catalog.cs` lists every indicator and the exact published fields behind it. Each refresh
replaces the copy in one transaction. It stops if a place is missing or if two census layers cover
different years.

## Run it

Needs .NET 10, Node 22 and SQL Server 2022.

```
cd client && npm ci && npm run build
cd ../server/CoastalCounties.Api
export ConnectionStrings__CoastalCounties="Server=...;Database=CoastalCounties;..."
export CreateDatabase=true      # only for a new local server
dotnet run
```

The first start copies the figures, which takes a few seconds. For a server, use
`dotnet publish -c Release` after building the client; the client is included in the output.
Never put the connection string in a file in this folder.

## Test it

```
dotnet test server/CoastalCounties.Tests
cd client && npm test
npm run test:browser            # needs the service running; CHROMIUM_PATH and APP_URL are optional
```

The browser tests include axe checks for WCAG 2.1 A and AA at desktop and 320-pixel width.
Automated checks don't cover everything in WCAG; a manual screen-reader review is still to do.

## Known limits

- The census layers hold the years stated in each layer. The Census Bureau may have newer figures.
- Dollar figures have no earlier comparison because that would need an inflation adjustment.
- The base map needs an ArcGIS account in the firm's name before public use.
