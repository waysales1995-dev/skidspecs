import { couplers, engines, filters, machines, normalizePartNumber } from "@/lib/catalog";
import type { CatalogSearchResult } from "@/types/spec";

export function searchCatalog(rawQuery: string): CatalogSearchResult[] {
  const query = rawQuery.trim();
  if (query.length < 2) return [];
  const normalized = normalizePartNumber(query);
  const results: Array<CatalogSearchResult & { score: number }> = [];
  const add = (item: CatalogSearchResult, haystack: string, exact: boolean, weight: number) => {
    const compact = normalizePartNumber(haystack);
    const plain = haystack.toLowerCase();
    const q = query.toLowerCase();
    if (!plain.includes(q) && !(normalized.length >= 3 && compact.includes(normalized))) return;
    const score = (exact ? 1000 : 0) + (compact === normalized ? 600 : 0) + weight + (plain.startsWith(q) ? 60 : 0);
    results.push({ ...item, score });
  };
  machines.forEach((m) => add({ label: `${m.make} ${m.model}`, detail: `${m.machineType} · ${m.engineModel ?? "Verify on unit"}`, href: `/machines/${m.slug}`, kind: "machine", matchedText: `${m.make} ${m.model}` }, `${m.make} ${m.model} ${m.engineModel ?? ""}`, false, 250));
  engines.forEach((e) => add({ label: `${e.manufacturer} ${e.model}`, detail: "Engine reference", href: `/engines/${e.slug}`, kind: "engine", matchedText: e.model }, `${e.manufacturer} ${e.model}`, false, 220));
  filters.forEach((f) => {
    const knownPart = f.partNumber !== "LOOKUP REQUIRED";
    const crossParts = f.crossReferences.map((ref) => ref.toPartNumber).join(" ");
    const exact = knownPart && (normalizePartNumber(f.partNumber) === normalized || f.crossReferences.some((ref) => normalizePartNumber(ref.toPartNumber) === normalized));
    add({ label: knownPart ? f.partNumber : "Filter number lookup", detail: `${f.brand} · ${f.filterType} · ${f.fitmentNote}`, href: `/filters/${f.slug}`, kind: "filter", matchedText: `${f.partNumber} ${crossParts}` }, `${f.partNumber} ${crossParts} ${f.brand}`, exact, 300);
    f.crossReferences.forEach((ref) => add({ label: ref.toPartNumber, detail: `${ref.toBrand} cross for ${ref.fromBrand} ${ref.fromPartNumber}`, href: `/aftermarket/${ref.toPartNumber.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`, kind: "aftermarket", matchedText: ref.toPartNumber }, `${ref.toPartNumber} ${ref.fromPartNumber}`, normalizePartNumber(ref.toPartNumber) === normalized, 400));
  });
  couplers.forEach((c) => add({ label: `ISO 16028 ${c.bodySize}`, detail: c.note, href: "/couplers", kind: "coupler", matchedText: c.bodySize }, `${c.standard} ${c.bodySize} ${c.nominalInches}`, false, 100));
  return results.sort((a, b) => b.score - a.score || a.label.localeCompare(b.label)).slice(0, 8).map(({ score: _score, ...item }) => item);
}
