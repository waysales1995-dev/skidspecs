"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { machines, machineFilters } from "@/lib/catalog";

const KEY = "skidspecs_fleet_v1";
export function FleetGarageManager({ currentSlug }: { currentSlug?: string }) {
  const [saved, setSaved] = useState<string[]>([]);
  const [message, setMessage] = useState("");
  useEffect(() => { try { setSaved(JSON.parse(localStorage.getItem(KEY) || "[]")); } catch { setSaved([]); } }, []);
  const persist = (next: string[]) => { setSaved(next); try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* storage may be disabled */ } };
  const add = (slug: string) => { const next = saved.includes(slug) ? saved.filter((item) => item !== slug) : [...saved, slug]; persist(next); };
  const fleet = saved.map((slug) => machines.find((machine) => machine.slug === slug)).filter((machine): machine is (typeof machines)[number] => Boolean(machine));
  const orderList = useMemo(() => fleet.flatMap((machine) => { const related = machineFilters(machine); return related.length ? related.map((filter) => `${machine.make} ${machine.model} | ${filter.brand} ${filter.partNumber} | ${filter.filterType}`) : [`${machine.make} ${machine.model} | Filter kit: SERIAL LOOKUP REQUIRED`]; }), [fleet]);
  const copyList = async () => { const text = orderList.length ? `SKIDSPECS FLEET ORDER CHECKLIST\n${orderList.join("\n")}\n\nConfirm machine serial and cross-reference before purchase.` : "SKIDSPECS FLEET ORDER CHECKLIST\nNo machines in garage yet."; try { await navigator.clipboard.writeText(text); setMessage("Order checklist copied"); } catch { setMessage(text); } setTimeout(() => setMessage(""), 2500); };
  if (currentSlug) { const isSaved = saved.includes(currentSlug); return <button className={`button ${isSaved ? "button--dark" : "button--outline"}`} type="button" onClick={() => add(currentSlug)} aria-pressed={isSaved}>{isSaved ? "✓ SAVED IN FLEET GARAGE" : "+ SAVE TO FLEET GARAGE"}</button>; }
  return <section className="garage-manager"><div className="section-kicker">FLEET GARAGE · THIS DEVICE</div><h2>Build an order list across machines.</h2><p>Stored in this browser only. Part numbers stay blank until serial-specific fitment is verified.</p><div className="garage-picks">{machines.map((machine) => <button key={machine.slug} type="button" className={saved.includes(machine.slug) ? "garage-pick is-selected" : "garage-pick"} onClick={() => add(machine.slug)} aria-pressed={saved.includes(machine.slug)}>{saved.includes(machine.slug) ? "✓ " : "+ "}{machine.make} {machine.model}<span>{machine.machineType}</span></button>)}</div>{fleet.length > 0 && <div className="garage-summary"><div><strong>{fleet.length} machine{fleet.length === 1 ? "" : "s"} in fleet</strong>{fleet.map((machine) => <Link href={`/machines/${machine.slug}`} key={machine.slug}>{machine.make} {machine.model} ↗</Link>)}</div><button className="button button--amber" type="button" onClick={copyList}>COPY SERVICE / ORDER LIST</button></div>}{message && <div className="inline-notice" role="status">{message}</div>}</section>;
}
