// Saves the running C# service's answers as files, for the copy that is hosted without a server.
// Usage: node scripts/export-saved.mjs <service address> <output folder>
import { mkdir, writeFile } from "node:fs/promises";

const [service, out] = process.argv.slice(2);
const GROUP = 250; // Matches src/saved.ts.

async function get(path) {
  const response = await fetch(`${service}/api${path}`);
  if (!response.ok) throw new Error(`${path} answered with status ${response.status}`);
  return response.json();
}
const save = (path, value) => writeFile(`${out}/${path}.json`, JSON.stringify(value));

async function each(items, work, workers = 8) {
  const queue = items.values();
  await Promise.all(Array.from({ length: workers }, async () => { for (const item of queue) await work(item); }));
}

await mkdir(`${out}/beaches`, { recursive: true });
await mkdir(`${out}/parcels`, { recursive: true });
await save("about", await get("/about"));
const beaches = await get("/beaches");
await save("beaches", beaches);
await each(beaches, async ({ id }) => save(`beaches/${id}`, await get(`/beaches/${id}/snapshot`)));

const parcels = await get("/parcels/all");
await save("parcel-numbers", parcels);
const groups = new Map();
await each(parcels, async ({ id }) => {
  const { beach, ...rest } = await get(`/parcels/${id}/snapshot`);
  const group = Math.floor(id / GROUP);
  groups.set(group, [...(groups.get(group) ?? []), { ...rest, beachId: beach.beach.id }]);
});
for (const [group, rows] of groups) await save(`parcels/${group}`, rows);
if (beaches.length === 0 || parcels.length === 0) throw new Error("The service returned no places.");
console.log(`Saved ${beaches.length} beaches and ${parcels.length} parcels.`);
