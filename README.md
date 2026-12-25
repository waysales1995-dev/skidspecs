# SkidSpecs

**Industrial parts and service reference for compact equipment.** This project is a Next.js 15 App Router site designed to help a mechanic identify the correct machine, OEM part, documented filter cross or ISO 16028 coupler details before ordering.

## Run locally

Requirements: Node.js 20.9+ and npm 10+.

```bash
npm ci
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`. A clean checkout needs no account or database; the catalog is static JSON and Fleet Garage stays in the browser's local storage.

Production checks and start:

```bash
npm run typecheck
npm run validate:catalog
npm run build
npm start
```

The catalog validator checks duplicate slugs, broken machine/filter/engine/coupler links, required part-number fields and incomplete cross-reference records. Unknown part identifiers must use the explicit `LOOKUP REQUIRED` marker rather than a plausible-looking placeholder.

## Site map

- `/` — parts-counter search, recent browser searches, model/make shortcuts, lookup lanes and source-confidence guide.
- `/machines` and `/machines/[slug]` — model directory and serial-first service/specification hub with print/share controls, Fleet Garage save, serial-break table, fluid data, filter record links and mismatch-report link.
- `/filters` and `/filters/[slug]` — filter records with dimensions, OEM/aftermarket cross-reference matrix, compatible machine links and source evidence.
- `/aftermarket/[slug]` — reverse lookup for a documented filter cross.
- `/cross/[slug]` — side-by-side cross comparison when a verified reference exists.
- `/engines` and `/engines/[slug]` — requested and source-identified engine families; machine links are only made where the machine's specific engine variant is supported.
- `/couplers` — ISO 16028 matcher and original flat-face illustration.
- `/garage` — local multi-machine garage and combined checklist.
- `/sources` — fitment evidence rules and current seed audit.

## Catalog structure

The shared interfaces live in `src/types/spec.ts`. Edit these typed JSON datasets to update machine/service content:

- `src/data/machines.json`
- `src/data/filters.json`
- `src/data/engines.json`
- `src/data/couplers.json`

Every non-null fitment claim should have an authority URL in `sources` or the individual `CrossReference.sourceUrl` / specification `sourceUrl`. Use empty arrays or `null` if a field has not been verified. A machine record can be specific to a cataloged serial/PIN range; show that range in its fitment note when known. Do not infer a host-machine filter by engine family alone, or a hydraulic thread from nominal body size.

`src/lib/catalog.ts` loads typed records and supplies relationship lookup helpers. `src/lib/search.ts` normalizes punctuation/spaces in part numbers, then ranks exact OEM/cross matches above model names. `src/lib/seo.ts` contains JSON-LD builders; `src/app/sitemap.ts` uses canonical links rooted at `https://skidspecs.com`. The original vector diagrams are in `src/components/EquipmentDiagrams.tsx`; no manufacturer/product imagery is used as an implied endorsement.

### Fitment status in this starter dataset

All ten requested machine families are present. The research-linked records include OEM filters and documented Donaldson/Baldwin/WIX numbers for several exact machine/catalog applications. **Not every OEM/cross reference has a universal machine fitment:** sources identify engine variant and serial/PIN constraints. Those cautions are surfaced on each spec page. Fields for which the source does not establish an exact number/cross are empty or say “Verify on unit.” In particular, the coupler directory deliberately does not claim universal face-diameter/thread mappings: use a component manufacturer's drawing and compare both mating halves.

## Affiliate/outbound links

`src/app/api/out/route.ts` receives a part/search string and redirects only to the fixed Amazon or eBay search domains. It does not accept an arbitrary destination URL. To attach publisher tracking, fill `.env.local` with the relevant values from `.env.example`; values are optional. Use `vendor=ebay` for eBay links, otherwise the endpoint opens an Amazon parts search. Retain `rel="sponsored nofollow noopener noreferrer"` and the affiliate disclosure if adding retailer buttons.

## Design and app shell

Tailwind CSS 3 is configured in `tailwind.config.ts` and PostCSS in `postcss.config.js`. The site uses a warm canvas, charcoal blueprint surfaces, amber/yellow shop-floor accents, system UI sans-serif and native monospaced/tabular numbers. Custom industrial hex/filter identity assets are at `src/app/icon.svg` and `src/app/apple-icon.tsx`.

## Sources

Every listed source URL is included beside the related machine, filter, engine or cross record. The directories reference manufacturer catalogues, service/parts documentation and published manufacturer application listings. Specs can still be superseded or limited to a market/serial break: verify the exact machine PIN, engine tag and removed filter with the current OEM catalog before placing an order.
