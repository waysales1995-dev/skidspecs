"use client";

import Link from "next/link";
import { AffiliateDisclosure } from "./AffiliateDisclosure";

interface SpecActionsProps {
  query: string;
  slug?: string;
  sourceUrl?: string;
}

export function SpecActions({ query, slug, sourceUrl }: SpecActionsProps) {
  const params = new URLSearchParams();
  params.set("q", query);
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
          className="btn-primary"
        >
          SEARCH AMAZON ↗
        </a>
        <a
          href={ebayHref}
          target="_blank"
          rel="sponsored nofollow noopener noreferrer"
          className="btn-secondary"
        >
          SEARCH EBAY ↗
        </a>
        {sourceUrl && (
          <Link
            href={sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost"
          >
            OEM SOURCE ↗
          </Link>
        )}
      </div>
      <AffiliateDisclosure />
    </div>
  );
}
