"use client";

import { useState } from "react";
import { AffiliateDisclosure } from "@/components/AffiliateDisclosure";

export function SpecActions({ title, partNumber }: { title: string; partNumber?: string }) {
  const [copied, setCopied] = useState(false);
  const share = async () => { const data = { title, text: partNumber ? `${title} — ${partNumber}` : title, url: window.location.href }; try { if (navigator.share) await navigator.share(data); else { await navigator.clipboard.writeText(data.url); setCopied(true); setTimeout(() => setCopied(false), 2000); } } catch { /* user dismissed native share */ } };
  return <div className="spec-actions"><button type="button" className="button button--outline" onClick={() => window.print()}>PRINT SPEC / STICKER</button><button type="button" className="button button--outline" onClick={share}>{copied ? "LINK COPIED" : "SHARE / COPY LINK"}</button>{partNumber && partNumber !== "LOOKUP REQUIRED" && <><a className="button button--amber" href={`/api/out?q=${encodeURIComponent(partNumber)}&vendor=amazon`} rel="sponsored nofollow noopener noreferrer">SEARCH AMAZON ↗</a><a className="button button--outline" href={`/api/out?q=${encodeURIComponent(partNumber)}&vendor=ebay`} rel="sponsored nofollow noopener noreferrer">SEARCH EBAY ↗</a><AffiliateDisclosure/></>}</div>;
}

export function ReportFitmentLink({ machine, part }: { machine: string; part?: string }) {
  const subject = encodeURIComponent(`Fitment check: ${machine}`);
  const body = encodeURIComponent(`Please review this SkidSpecs catalog entry for a possible fitment mismatch.\nMachine: ${machine}\nPart: ${part ?? "not listed"}\n\nAdd serial/PIN range and source reference if available.`);
  return <a className="text-link" href={`mailto:parts@skidspecs.com?subject=${subject}&body=${body}`}>Report possible mismatch ↗</a>;
}
