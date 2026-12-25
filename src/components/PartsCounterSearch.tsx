"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { searchCatalog } from "@/lib/search";
import type { CatalogSearchResult } from "@/types/spec";

const RECENT_KEY = "skidspecs_recent_v1";
export function PartsCounterSearch({ initialQuery = "" }: { initialQuery?: string }) {
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);
  const [results, setResults] = useState<CatalogSearchResult[]>([]);
  const [recent, setRecent] = useState<string[]>([]);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => { try { setRecent(JSON.parse(localStorage.getItem(RECENT_KEY) || "[]").slice(0, 4)); } catch { setRecent([]); } }, []);
  useEffect(() => { setResults(searchCatalog(query)); setActive(0); }, [query]);
  const go = (value: string, result?: CatalogSearchResult) => {
    const next = [value.trim(), ...recent.filter((item) => item.toLowerCase() !== value.trim().toLowerCase())].slice(0, 4);
    setRecent(next);
    try { localStorage.setItem(RECENT_KEY, JSON.stringify(next)); } catch { /* local history is optional */ }
    if (result) router.push(result.href); else if (results[0]) router.push(results[0].href); else router.push(`/?q=${encodeURIComponent(value.trim())}`);
    setOpen(false);
  };
  return <section className="search-module" aria-label="Equipment parts counter search"><label htmlFor="parts-search">PART / MACHINE / ENGINE / COUPLER</label><div className="search-line"><span className="search-loupe" aria-hidden="true">⌕</span><input ref={inputRef} id="parts-search" type="search" autoComplete="off" placeholder="Try 6675517, Bobcat S650, ISO 16028" value={query} onFocus={() => setOpen(true)} onChange={(event) => { setQuery(event.target.value); setOpen(true); }} onKeyDown={(event) => { if (event.key === "ArrowDown") { event.preventDefault(); setActive((current) => Math.min(current + 1, results.length - 1)); } if (event.key === "ArrowUp") { event.preventDefault(); setActive((current) => Math.max(0, current - 1)); } if (event.key === "Enter") { event.preventDefault(); go(query, results[active]); } if (event.key === "Escape") setOpen(false); }} aria-expanded={open && results.length > 0} aria-controls="search-results" aria-autocomplete="list" role="combobox"/><kbd>ENTER ↵</kbd><button type="button" onClick={() => go(query)} aria-label="Search">SEARCH</button></div>{open && query.length >= 2 && <div className="search-results" id="search-results" role="listbox">{results.length ? results.map((result, index) => <Link key={`${result.kind}-${result.href}-${result.label}`} className={`search-result ${index === active ? "is-active" : ""}`} href={result.href} onMouseEnter={() => setActive(index)} onClick={() => go(query, result)} role="option" aria-selected={index === active}><span><strong>{result.label}</strong><small>{result.detail}</small></span><span className="result-kind">{result.kind.toUpperCase()} ↗</span></Link>) : <div className="empty-search"><strong>No exact match in this seed catalog.</strong><span>Try the machine model, engine ID or full part number. Confirm any unverified record before ordering.</span></div>}</div>}{!open && recent.length > 0 && <div className="recent-searches"><span>RECENT</span>{recent.map((item) => <button type="button" key={item} onClick={() => { setQuery(item); setOpen(true); inputRef.current?.focus(); }}>{item}<span>↗</span></button>)}<button className="clear-recent" type="button" onClick={() => { setRecent([]); localStorage.removeItem(RECENT_KEY); }}>CLEAR</button></div>}{query.length === 0 && <div className="search-helper">Exact part number first. Serial and configuration checks before cart.</div>}</section>;
}
