// Builds the copies that are hosted as plain files, with no server or database.
// First start both services with AllowExport=true and RateLimit__PerMinute=10000000, then:
//   node deploy/build-hosted.mjs <output folder> <beach service address> <county service address>
import { execFileSync } from "node:child_process";
import { cp, mkdir, writeFile } from "node:fs/promises";
import { basename, resolve } from "node:path";

const [outArg, beachService, countyService] = process.argv.slice(2);
const out = resolve(outArg);
const root = resolve(import.meta.dirname, "..");
const SITE = process.env.SITE_PATH ?? "/sc-coastal-gis/";
const beach = `${root}/beach-lines-app/client`;
const counties = `${root}/coastal-counties-app/client`;

// The packages ship every icon and language. The hosted pages are in English and use these icons.
const ICONS = /^(chevron|exclamation|file|home|launch|loader|magnifying|minus|plus|print|question|refresh|reset|warning|x)[A-Za-z0-9-]*\.json$/;
const OTHER_LANGUAGE = /^(messages\.)(?!en\.json$).+\.json$/;
const LANGUAGE_FILE = /^(?!en\.json$)[a-z]{2,3}(-[A-Za-z]{2,4})?\.json$/;
function wanted(path) {
  const name = basename(path);
  if (/\/icon\/.+/.test(path)) return ICONS.test(name);
  if (/\/(t9n|nls)\/.+/.test(path)) return !OTHER_LANGUAGE.test(name) && !LANGUAGE_FILE.test(name);
  return true;
}

await mkdir(out, { recursive: true });
execFileSync("npm", ["run", "assets"], { cwd: beach, stdio: "inherit" });
await cp(`${beach}/public/assets`, `${out}/assets`, { recursive: true, filter: wanted });

for (const [client, name] of [[beach, "beach-lines"], [counties, "coastal-counties"]]) {
  execFileSync("npx", ["tsc", "--noEmit"], { cwd: client, stdio: "inherit" });
  execFileSync("npx", ["vite", "build", "--logLevel", "warn"], {
    cwd: client, stdio: "inherit",
    env: { ...process.env, VITE_STATIC: "true", VITE_ASSETS: `${SITE}assets/`, BASE_PATH: `${SITE}${name}/`, OUT_DIR: `${out}/${name}` },
  });
}
await cp(`${root}/deploy/landing-page.html`, `${out}/index.html`);
await writeFile(`${out}/.nojekyll`, "");

if (countyService) {
  await mkdir(`${out}/coastal-counties/data`, { recursive: true });
  for (const [path, file] of [["dashboard", "dashboard.json"], ["counties.geojson", "counties.geojson"], ["coastal-counties.csv", "coastal-counties.csv"]]) {
    const response = await fetch(`${countyService}/api/${path}`);
    if (!response.ok) throw new Error(`${path} answered with status ${response.status}`);
    await writeFile(`${out}/coastal-counties/data/${file}`, Buffer.from(await response.arrayBuffer()));
  }
}
if (beachService)
  execFileSync("node", [`${beach}/scripts/export-saved.mjs`, beachService, `${out}/beach-lines/data`], { stdio: "inherit" });
