import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { machines, machineCouplers, machineFilters } from "@/lib/catalog";
import { FleetGarageManager } from "@/components/FleetGarageManager";
import {
  FilterSectionDiagram,
  SerialPlateDiagram
} from "@/components/EquipmentDiagrams";
import { FluidCapacityEstimator } from "@/components/FluidCapacityEstimator";
import { SpecActions, ReportFitmentLink } from "@/components/SpecActions";
import { AffiliateDisclosure } from "@/components/AffiliateDisclosure";

export function generateStaticParams() {
  return machines.map((machine) => ({ slug: machine.slug }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const machine = machines.find((record) => record.slug === slug);
  return {
    title: machine
      ? `${machine.make} ${machine.model} Machine Specs & Service Reference`
      : "Machine not found",
    description: machine
      ? `${machine.make} ${machine.model} compact equipment reference: engine and filter checks, serial/PIN notes, hydraulic couplers and service-reference links.`
      : undefined,
    alternates: { canonical: `/machines/${slug}` }
  };
}

export default async function MachinePage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const machine = machines.find((record) => record.slug === slug);
  if (!machine) notFound();

  const attachedFilters = machineFilters(machine);
  const attachedCouplers = machineCouplers(machine);
  const fact = (value: string | null | undefined) => value || "Verify on unit";

  return (
    <main className="page-shell detail-main">
      <div className="breadcrumb">
        <Link href="/">COUNTER</Link>
        <span>/</span>
        <Link href="/machines">MACHINES</Link>
        <span>/</span>
        <span className="current">
          {machine.make.toUpperCase()} {machine.model.toUpperCase()}
        </span>
      </div>

      <div className="detail-heading">
        <div>
          <div className="section-kicker">
            MACHINE SPEC HUB / {machine.machineType.toUpperCase()}
          </div>
          <h1>
            {machine.make} {machine.model}
          </h1>
          <p className="lede">
            Serial-first reference for maintenance, filter fitment and hydraulic
            interface checks. Record exact model year and serial/PIN before
            ordering parts.
          </p>
        </div>
        <div className="detail-badge">FITMENT: CONFIRM BY SERIAL / PIN</div>
      </div>

      <div className="fact-strip">
        <div className="fact-cell">
          <span>Machine type</span>
          <strong>{machine.machineType}</strong>
        </div>
        <div className="fact-cell">
          <span>Model year / range</span>
          <strong>{fact(machine.years)}</strong>
        </div>
        <div className="fact-cell">
          <span>Engine</span>
          <strong>{fact(machine.engineModel)}</strong>
        </div>
        <div className="fact-cell">
          <span>Serial breaks</span>
          <strong>
            {machine.serialBreaks.length
              ? `${machine.serialBreaks.length} DOCUMENTED`
              : "CHECK OEM"}
          </strong>
        </div>
      </div>

      <SpecActions
        query={`${machine.make} ${machine.model} filter kit`}
        title={`${machine.make} ${machine.model} machine spec hub`}
        sourceUrl={machine.sources[0]}
      />

      <FleetGarageManager currentSlug={machine.slug} />

      <div className="detail-columns">
        <div>
          <section className="panel">
            <div className="panel-head">
              <h2>Machine identification</h2>
              <span>serial first</span>
            </div>
            <div className="verify-banner">
              <strong>
                Check the full serial / product identification number
              </strong>
              <p>{machine.fitmentNote}</p>
            </div>
            <table className="spec-table">
              <thead>
                <tr>
                  <th>Field</th>
                  <th>Value</th>
                  <th>Counter note</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Make / model</td>
                  <td className="mono">
                    {machine.make} {machine.model}
                  </td>
                  <td>Match model suffix and exact series.</td>
                </tr>
                <tr>
                  <td>Machine type</td>
                  <td>{machine.machineType}</td>
                  <td>Subtype shown as requested in starter catalog.</td>
                </tr>
                <tr>
                  <td>Year / serial range</td>
                  <td className="empty">{fact(machine.years)}</td>
                  <td>Use OEM lookup/PIN; ranges may be part-specific.</td>
                </tr>
                <tr>
                  <td>Engine model</td>
                  <td className="empty">{fact(machine.engineModel)}</td>
                  <td>
                    Read engine plate; do not infer from the machine family.
                  </td>
                </tr>
                <tr>
                  <td>Rated operating capacity</td>
                  <td className="empty">
                    {fact(machine.ratedOperatingCapacity)}
                  </td>
                  <td>Model configuration and test standard can differ.</td>
                </tr>
                <tr>
                  <td>Operating weight</td>
                  <td className="empty">{fact(machine.operatingWeight)}</td>
                  <td>Options, tracks/tires and attachments change weight.</td>
                </tr>
                {machine.additionalSpecs.map((spec) => (
                  <tr key={spec.label}>
                    <td>{spec.label}</td>
                    <td className="mono">{spec.value}</td>
                    <td>
                      <a
                        className="text-link"
                        target="_blank"
                        rel="noopener noreferrer"
                        href={spec.sourceUrl}
                      >
                        Source ↗
                      </a>
                      {spec.context ? ` · ${spec.context}` : ""}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p>
              <ReportFitmentLink machine={`${machine.make} ${machine.model}`} />
            </p>
          </section>

          <section className="panel">
            <div className="panel-head">
              <h2>Filter service kit</h2>
              <span>exact application needed</span>
            </div>
            {attachedFilters.length ? (
              <table className="spec-table">
                <thead>
                  <tr>
                    <th>Filter</th>
                    <th>Reference</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {attachedFilters.map((filter) => (
                    <tr key={filter.slug}>
                      <td>{filter.filterType}</td>
                      <td>
                        <Link
                          href={`/filters/${filter.slug}`}
                          className="part-number"
                        >
                          {filter.partNumber}
                        </Link>
                      </td>
                      <td>
                        {filter.crossReferences.length
                          ? "Cross references listed"
                          : "Verify on unit"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <>
                <div className="verify-banner">
                  <strong>No verified filter fitment in the seed catalog.</strong>
                  <p>
                    Remove the existing element and record the full brand/part
                    label. Confirm engine, PIN/serial break and exact service
                    interval in the OEM parts portal or manual; no part number
                    is guessed here.
                  </p>
                </div>
                <div className="service-checklist">
                  <strong className="section-kicker">
                    AT SERVICE / RECORD THESE ITEMS
                  </strong>
                  <table className="spec-table">
                    <tbody>
                      <tr>
                        <td>Engine oil filter</td>
                        <td className="empty">
                          Serial / engine lookup required
                        </td>
                      </tr>
                      <tr>
                        <td>Fuel / water separator</td>
                        <td className="empty">Verify on unit</td>
                      </tr>
                      <tr>
                        <td>Hydraulic / charge filter</td>
                        <td className="empty">Verify on unit</td>
                      </tr>
                      <tr>
                        <td>Cab / air filters</td>
                        <td className="empty">Verify options and interval</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </>
            )}
            {attachedFilters.map((filter) => (
              <p key={filter.slug} className="fitment-note">
                {filter.fitmentNote}
              </p>
            ))}
            <div className="spec-actions">
              <a
                className="button button--amber"
                href={`/api/out?q=${encodeURIComponent(
                  `${machine.make} ${machine.model} filter kit`
                )}&vendor=amazon`}
                rel="sponsored nofollow noopener noreferrer"
              >
                SEARCH AMAZON PARTS ↗
              </a>
              <a
                className="button button--outline"
                href={`/api/out?q=${encodeURIComponent(
                  `${machine.make} ${machine.model} filter kit`
                )}&vendor=ebay`}
                rel="sponsored nofollow noopener noreferrer"
              >
                SEARCH EBAY PARTS ↗
              </a>
              <AffiliateDisclosure />
            </div>
          </section>

          <section className="panel">
            <div className="panel-head">
              <h2>Fluid specifications</h2>
              <span>use operator / service manual</span>
            </div>
            {machine.fluidSpecs.length ? (
              <table className="spec-table">
                <thead>
                  <tr>
                    <th>System</th>
                    <th>Fluid</th>
                    <th>Capacity</th>
                    <th>Interval</th>
                  </tr>
                </thead>
                <tbody>
                  {machine.fluidSpecs.map((fluid) => (
                    <tr key={`${fluid.system}-${fluid.fluid}`}>
                      <td>{fluid.system}</td>
                      <td>{fluid.fluid}</td>
                      <td>
                        {fluid.capacityLiters == null
                          ? "Verify on unit"
                          : `${fluid.capacityLiters} L`}
                      </td>
                      <td>
                        {fluid.intervalHours == null
                          ? "Verify on unit"
                          : `${fluid.intervalHours} h`}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <>
                <div className="fitment-note">
                  No fluid type, capacity or service interval is sourced for
                  this exact machine serial. Do not fill from a generic
                  model-family estimate.
                </div>
                <FluidCapacityEstimator />
              </>
            )}
          </section>
        </div>

        <aside>
          <section className="panel">
            <div className="panel-head">
              <h2>Serial break table</h2>
              <span>parts can change at break</span>
            </div>
            {machine.serialBreaks.length ? (
              <table className="spec-table">
                <thead>
                  <tr>
                    <th>From</th>
                    <th>To</th>
                    <th>Affected</th>
                  </tr>
                </thead>
                <tbody>
                  {machine.serialBreaks.map((item, index) => (
                    <tr key={index}>
                      <td className="serial-number">{item.from ?? "—"}</td>
                      <td className="serial-number">{item.to ?? "—"}</td>
                      <td>{item.affectedParts.join(", ")}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="serial-unknown">
                No source-backed serial breaks loaded. Check the OEM catalog
                with the complete PIN.
              </div>
            )}
          </section>

          <section className="panel">
            <div className="panel-head">
              <h2>Hydraulic couplers</h2>
              <span>confirm both ends</span>
            </div>
            {attachedCouplers.length ? (
              attachedCouplers.map((coupler) => (
                <p className="data-chip" key={coupler.slug}>
                  <span>{coupler.standard}</span>
                  <strong>{coupler.bodySize} · thread: verify on unit</strong>
                </p>
              ))
            ) : (
              <p className="empty">
                No coupler fitment recorded. Measure series and thread; visually
                similar couplers may not mate.
              </p>
            )}
            <Link href="/couplers" className="text-link">
              Open ISO 16028 finder ↗
            </Link>
          </section>

          <section className="panel">
            <div className="panel-head">
              <h2>Engine reference</h2>
              <span>confirm plate</span>
            </div>
            {machine.engineSlug ? (
              <Link className="text-link" href={`/engines/${machine.engineSlug}`}>
                {machine.engineModel} ↗
              </Link>
            ) : (
              <div className="serial-unknown">Engine model: verify on unit</div>
            )}
          </section>

          <section className="panel diagram-panel">
            <SerialPlateDiagram compact />
          </section>

          <section className="panel diagram-panel">
            <FilterSectionDiagram compact />
          </section>

          <section className="panel">
            <div className="panel-head">
              <h2>Source record</h2>
              <span>evidence</span>
            </div>
            {machine.sources.length ? (
              <ul className="source-list">
                {machine.sources.map((url) => (
                  <li key={url}>
                    <a target="_blank" rel="noopener noreferrer" href={url}>
                      {url}
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="empty">
                No direct manufacturer source URL attached yet. This record is a
                directory stub; do not treat unknown specifications as verified.
              </p>
            )}
            <p>
              <ReportFitmentLink machine={`${machine.make} ${machine.model}`} />
            </p>
          </section>
        </aside>
      </div>
    </main>
  );
}
