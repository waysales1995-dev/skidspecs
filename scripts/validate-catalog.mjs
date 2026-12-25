import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

const root = resolve(process.cwd(), "src/data");
async function load(file) { return JSON.parse(await readFile(resolve(root, file), "utf8")); }
const [machines, filters, engines, couplers] = await Promise.all([load("machines.json"), load("filters.json"), load("engines.json"), load("couplers.json")]);
const failures = [];
const slugs = new Map([["machines", machines], ["filters", filters], ["engines", engines], ["couplers", couplers]]);
for (const [type, rows] of slugs) {
  const seen = new Set();
  for (const row of rows) { if (!row.slug) failures.push(`${type}: missing slug`); else if (seen.has(row.slug)) failures.push(`${type}: duplicate slug ${row.slug}`); else seen.add(row.slug); }
}
const machineSlugs = new Set(machines.map((item) => item.slug));
const filterSlugs = new Set(filters.map((item) => item.slug));
const engineSlugs = new Set(engines.map((item) => item.slug));
const couplerSlugs = new Set(couplers.map((item) => item.slug));
for (const filter of filters) {
  if (!filter.partNumber || filter.partNumber.trim() === "") failures.push(`filter ${filter.slug}: missing OEM/reference part number (use explicit lookup-required marker)`);
  if (!Array.isArray(filter.crossReferences)) failures.push(`filter ${filter.slug}: crossReferences must be an array`);
  for (const slug of filter.compatibleMachineSlugs ?? []) if (!machineSlugs.has(slug)) failures.push(`filter ${filter.slug}: broken machine link ${slug}`);
  for (const ref of filter.crossReferences ?? []) if (!ref.fromPartNumber || !ref.toPartNumber) failures.push(`filter ${filter.slug}: incomplete cross-reference`);
}
for (const machine of machines) {
  if (machine.engineSlug && !engineSlugs.has(machine.engineSlug)) failures.push(`machine ${machine.slug}: broken engine link ${machine.engineSlug}`);
  for (const slug of machine.filterSlugs ?? []) if (!filterSlugs.has(slug)) failures.push(`machine ${machine.slug}: broken filter link ${slug}`);
  for (const slug of machine.couplerSlugs ?? []) if (!couplerSlugs.has(slug)) failures.push(`machine ${machine.slug}: broken coupler link ${slug}`);
}
for (const engine of engines) for (const slug of engine.machineSlugs ?? []) if (!machineSlugs.has(slug)) failures.push(`engine ${engine.slug}: broken machine link ${slug}`);
if (failures.length) { console.error("Catalog validation failed:"); for (const failure of failures) console.error(` - ${failure}`); process.exit(1); }
console.log(`Catalog validated: ${machines.length} machines, ${filters.length} filters, ${engines.length} engines, ${couplers.length} couplers. No duplicate slugs or dangling references.`);
console.log("Fitment integrity: no filter crosses or machine-engine relations are treated as verified unless present and linked in the JSON.");
