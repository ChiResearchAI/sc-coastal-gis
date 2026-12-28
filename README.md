# South Carolina coastal map examples

Two working examples by CHIRESEARCH TECHNOLOGIES, LLC. They are not State websites and not deployed
production software.

| App | What it does |
|---|---|
| [`beach-lines-app`](beach-lines-app/README.md) | Find a beach, parcel or address, see where the State's baseline and setback line fall, and print a snapshot report |
| [`coastal-counties-app`](coastal-counties-app/README.md) | Compare eight coastal counties on 14 indicators, and print a county profile |

Try the hosted copies: https://chiresearchai.github.io/sc-coastal-gis/

## Full version and hosted copy

The full version of each app is a React client, a C# service and a SQL Server database. Each app's
README says how to run it.

The hosted copy has no server or database. `deploy/build-hosted.mjs` takes the answers of each running
C# service, saves them as files, and builds the same client to read those files. The result is in
`index.html`, `assets/`, `beach-lines/` and `coastal-counties/`, which GitHub Pages serves as they are.
Beach boundaries, lines and parcels on the map still come live from the State's public map service.

| | Full version | Hosted copy |
|---|---|---|
| Findings and comparisons | Read from SQL Server | Read from saved files |
| Parcel number search | C# service | In the browser |
| Address search | C# service | In the browser, using the same U.S. Census geocoder |
| Printed reports and CSV | Yes | Yes |
