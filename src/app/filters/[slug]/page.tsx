import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { filters, filterMachines } from "@/lib/catalog";
import { breadcrumbJsonLd, productJsonLd } from "@/lib/seo";
import { SpecActions } from "@/components/SpecActions";
import { FilterSectionDiagram } from "@/components/EquipmentDiagrams";

export function generateStaticParams() {
  return filters.map((filter) => ({ slug: filter.slug }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const filter = filters.find((item) => item.slug === slug);
  return {
    title: filter
      ? `${filter.brand} ${filter.partNumber} Filter Spec Sheet`
      : "Filter not found",
    description: filter
      ? `${filter.filterType} reference sheet for ${filter.brand} ${filter.partNumber}. Confirm thread, dimensions, media and exact machine serial before ordering.`
      : undefined
  };
}

export default async function FilterPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const filter = filters.find((item) => item.slug === slug);
  if (!filter) notFound();

  const linkedMachines = filterMachines(filter);
  const productJson = productJsonLd(
    `${filter.brand} ${filter.partNumber}`,
    filter.partNumber,
    filter.fitmentNote,
    filter.brand
  );
  const crumbJson = breadcrumbJsonLd([
    { name: "SkidSpecs", path: "/" },
    { name: "Filters", path: "/filters" },
    { name: filter.partNumber, path: `/filters/${filter.slug}` }
  ]);

  return (
    <main className="page-shell detail-main">
      <div className="breadcrumb">
        <Link href="/">COUNTER</Link>
        <span>/</span>
        <Link href="/filters">FILTER DIRECTORY</Link>
        <span>/</span>
        <span className="current">{filter.partNumber}</span>
      </div>

      <div className="detail-heading">
        <div>
          <div className="section-kicker">
            FILTER SPEC SHEET / {filter.filterType.toUpperCase()}
          </div>
          <h1>
            {filter.brand} {filter.partNumber}
          </h1>
          <p className="lede">
            A filter-number record is not machine-specific fitment. Confirm
            thread, seal, dimensions and serial range against a primary source
            before buying.
          </p>
        </div>
        <div className="detail-badge">
          {filter.crossReferences.length
            ? "CROSS MATRIX AVAILABLE"
            : "CROSS REFERENCES NOT VERIFIED"}
        </div>
      </div>

      <div className="verify-banner">
        <strong>
          Fitment status:{" "}
          {filter.partNumber === "LOOKUP REQUIRED"
            ? "lookup required"
            : "confirm application"}
        </strong>
        <p>{filter.fitmentNote}</p>
      </div>

      <SpecActions
        query={`${filter.brand} ${filter.partNumber} filter`}
        slug={filter.slug}
        sourceUrl={filter.sources[0]}
      />

      <div className="detail-columns">
        <div>
          <section className="panel">
            <div className="panel-head">
              <h2>Filter identification</h2>
              <span>match the removed element</span>
            </div>
            {filter.partNumber === "LOOKUP REQUIRED" ? (
              <p className="part-number-large">NO VERIFIED NUMBER</p>
            ) : (
              <p className="part-number-large">{filter.partNumber}</p>
            )}
            <table className="spec-table">
              <thead>
                <tr>
                  <th>Spec field</th>
                  <th>Value</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Brand / part number</td>
                  <td className="mono">
                    {filter.brand} / {filter.partNumber}
                  </td>
                </tr>
                <tr>
                  <td>Filter type</td>
                  <td>{filter.filterType}</td>
                </tr>
                <tr>
                  <td>Thread</td>
                  <td className="empty">{filter.thread ?? "Verify on unit"}</td>
                </tr>
                <tr>
                  <td>Outside diameter</td>
                  <td className="empty">
                    {filter.outsideDiameterMm == null
                      ? "Verify on unit"
                      : `${filter.outsideDiameterMm} mm`}
                  </td>
                </tr>
                <tr>
                  <td>Overall length</td>
                  <td className="empty">
                    {filter.lengthMm == null
                      ? "Verify on unit"
                      : `${filter.lengthMm} mm`}
                  </td>
                </tr>
                <tr>
                  <td>Gasket OD</td>
                  <td className="empty">
                    {filter.gasketOdMm == null
                      ? "Verify on unit"
                      : `${filter.gasketOdMm} mm`}
                  </td>
                </tr>
                <tr>
                  <td>Micron rating</td>
                  <td className="empty">
                    {filter.micronRating == null
                      ? "Verify on unit"
                      : `${filter.micronRating} µm`}
                  </td>
                </tr>
              </tbody>
            </table>
            <div className="fitment-note">
              Do not use canister dimensions alone to select a replacement.
              Match bypass/anti-drainback requirements and application.
            </div>
          </section>

          <section className="panel">
            <div className="panel-head">
              <h2>Cross-reference matrix</h2>
              <span>verified data only</span>
            </div>
            {filter.crossReferences.length ? (
              <table className="filter-matrix">
                <thead>
                  <tr>
                    <th>Catalog family</th>
                    <th>Part number</th>
                    <th>Source / confidence</th>
                  </tr>
                </thead>
                <tbody>
                  {filter.crossReferences.map((ref) => (
                    <tr key={`${ref.toBrand}-${ref.toPartNumber}`}>
                      <td>{ref.toBrand}</td>
                      <td className="mono">{ref.toPartNumber}</td>
                      <td>
                        {ref.verified && ref.sourceUrl ? (
                          <a
                            className="text-link"
                            href={ref.sourceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Manufacturer record ↗
                          </a>
                        ) : (
                          <span className="verify-small">
                            Not verified — do not infer
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="verify-banner">
                <strong>No manufacturer cross is loaded.</strong>
                <p>
                  Do not substitute a Donaldson, Baldwin, Wix, NAPA, eBay or
                  Amazon result unless the cross is confirmed in a current
                  authoritative catalog.
                </p>
              </div>
            )}
          </section>

          <section className="panel">
            <div className="panel-head">
              <h2>Machine links</h2>
              <span>exact fitment only</span>
            </div>
            {linkedMachines.length ? (
              linkedMachines.map((machine) => (
                <p key={machine.slug}>
                  <Link
                    className="text-link"
                    href={`/machines/${machine.slug}`}
                  >
                    {machine.make} {machine.model} ↗
                  </Link>
                </p>
              ))
            ) : (
              <p className="empty">
                No machines linked to this part. No fitment is asserted.
              </p>
            )}
          </section>
        </div>

        <aside>
          <section className="panel diagram-panel">
            <FilterSectionDiagram />
          </section>
          <section className="panel">
            <div className="panel-head">
              <h2>Source &amp; identification</h2>
              <span>traceability</span>
            </div>
            {filter.sources.length ? (
              <ul className="source-list">
                {filter.sources.map((source) => (
                  <li key={source}>
                    <a href={source} target="_blank" rel="noopener noreferrer">
                      {source}
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="empty">
                No verified source URL attached. This is an intentional
                lookup-required record.
              </p>
            )}
            <p className="fitment-note">
              Pull the element and check the number, thread, seal, length, OD,
              bypass style and anti-drainback design. Take a clear photo of the
              label.
            </p>
          </section>
        </aside>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJson) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbJson) }}
      />
    </main>
  );
}

