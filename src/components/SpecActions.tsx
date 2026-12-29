"use client";

import Link from "next/link";
import { AffiliateDisclosure } from "./AffiliateDisclosure";

interface SpecActionsProps {
  query?: string;
  title?: string;
  slug?: string;
  partNumber?: string;
  sourceUrl?: string;
}

export function SpecActions({
  query,
  title,
  slug,
  partNumber,
  sourceUrl
}: SpecActionsProps) {
  const searchQuery = (query || partNumber || title || "").trim();
  const params = new URLSearchParams();
  if (searchQuery) params.set("q", searchQuery);
  if (slug) params.set("slug", slug);

  const amazonHref = `/api/out?${params.toString()}&vendor=amazon`;
  const ebayHref = `/api/out?${params.toString()}&vendor=ebay`;

  return (
    <div className="spec-actions">
      <div className="action-row">
        <a
          href={amazonHref}
          target="_blank"
          rel="sponsored nofollow noopener noreferrer"
          className="button button--amber"
        >
          SEARCH AMAZON ↗
        </a>
        <a
          href={ebayHref}
          target="_blank"
          rel="sponsored nofollow noopener noreferrer"
          className="button button--outline"
        >
          SEARCH EBAY ↗
        </a>
        {sourceUrl && (
          <Link
            href={sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="button button--outline"
          >
            OEM SOURCE ↗
          </Link>
        )}
      </div>
      <AffiliateDisclosure />
    </div>
  );
}

export function ReportFitmentLink({ machine }: { machine: string }) {
  const subject = encodeURIComponent(`Fitment correction: ${machine}`);
  const mailto = `mailto:parts@skidspecs.com?subject=${subject}`;
  return (
    <a className="text-link" href={mailto}>
      Report fitment correction for {machine} ↗
    </a>
  );
}
