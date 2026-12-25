"use client";

import { useMemo, useState } from "react";
import { couplers } from "@/lib/catalog";

export function CouplerSizeMatcher() {
  const [value, setValue] = useState("");
  const [unit, setUnit] = useState<"mm" | "in">("mm");
  const [method, setMethod] = useState<"face" | "body">("face");
  const mm = Number.parseFloat(value) * (unit === "in" ? 25.4 : 1);
  const recommendation = useMemo(() => { if (!Number.isFinite(mm) || mm <= 0) return null; if (method === "body") return couplers.find((record) => Math.abs(record.nominalInches * 25.4 - mm) <= 2) ?? null; return couplers.find((record) => record.faceOdRangeMm && mm >= record.faceOdRangeMm[0] && mm <= record.faceOdRangeMm[1]) ?? null; }, [mm, method]);
  return <section className="tool-panel"><div className="tool-title"><span className="tool-icon">Ø</span><div><div className="section-kicker">FIELD MEASUREMENT</div><h3>Coupler size matcher</h3></div></div><p>Enter measured size for a reference only. The seeded catalog has no verified face-diameter ranges, so face measurement alone cannot identify a mating coupler.</p><div className="input-grid"><label>WHAT DID YOU MEASURE?<select value={method} onChange={(event) => setMethod(event.target.value as "face" | "body")}><option value="face">Flat face outside diameter</option><option value="body">Labeled nominal body size</option></select></label><label>MEASUREMENT<div className="measure-control"><input type="number" min="0" step="any" value={value} onChange={(event) => setValue(event.target.value)} placeholder="e.g. 25.4"/><select aria-label="Measurement units" value={unit} onChange={(event) => setUnit(event.target.value as "mm" | "in")}><option value="mm">mm</option><option value="in">in</option></select></div></label></div>{value && <div className={`matcher-result ${recommendation ? "" : "matcher-result--caution"}`} role="status"><strong>{recommendation ? `Candidate: ISO 16028 ${recommendation.bodySize}` : "No verified size match in the catalog"}</strong><span>{method === "face" ? "Measure the exposed sealing face (not the body OD). This database has no manufacturer-confirmed face OD bands; compare maker’s drawing and match both coupler halves before ordering." : "Nominal body-size label is not a port-thread specification. Match series, pressure rating, body, seal and thread against manufacturer data."}</span></div>}<div className="tool-footnote">Never infer NPT, BSPP, ORB or JIC thread from body size. Do not connect unknown or damaged couplers under pressure.</div></section>;
}
