"use client";

import { useMemo, useState } from "react";

export function FluidCapacityEstimator() {
  const [liters, setLiters] = useState("");
  const [quarts, setQuarts] = useState("");
  const converted = useMemo(() => { const l = Number.parseFloat(liters); const q = Number.parseFloat(quarts); if (liters && Number.isFinite(l) && l >= 0) return { liters: l, quarts: l * 1.05668821, gallons: l * 0.264172052 }; if (quarts && Number.isFinite(q) && q >= 0) return { liters: q / 1.05668821, quarts: q, gallons: q / 4 }; return null; }, [liters, quarts]);
  return <section className="tool-panel"><div className="tool-title"><span className="tool-icon">L↔Q</span><div><div className="section-kicker">UNIT CONVERSION</div><h3>Fluid capacity converter</h3></div></div><p>Conversion only. Enter the service-manual capacity separately; this does not infer what a machine or compartment holds.</p><div className="input-grid"><label>LITERS<input type="number" min="0" step="any" value={liters} onChange={(event) => { setLiters(event.target.value); setQuarts(""); }} placeholder="e.g. 8.5"/></label><label>US QUARTS<input type="number" min="0" step="any" value={quarts} onChange={(event) => { setQuarts(event.target.value); setLiters(""); }} placeholder="e.g. 9"/></label></div>{converted && <div className="capacity-result"><div><span>Liters</span><strong>{converted.liters.toFixed(2)}</strong></div><div><span>US quarts</span><strong>{converted.quarts.toFixed(2)}</strong></div><div><span>US gallons</span><strong>{converted.gallons.toFixed(2)}</strong></div></div>}<div className="tool-footnote">Check the manual for compartment capacity and fill procedure before adding fluid.</div></section>;
}
