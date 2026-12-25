import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy & Affiliate Disclosure",
  description:
    "Privacy policy, local browser storage details, and affiliate link disclosures for SkidSpecs.com."
};

export default function PrivacyPage() {
  return (
    <main className="page-shell detail-main">
      <div className="breadcrumb">
        <Link href="/">COUNTER</Link>
        <span>/</span>
        <span className="current">PRIVACY &amp; DISCLOSURES</span>
      </div>

      <div className="detail-heading">
        <div>
          <div className="section-kicker">LEGAL / COMPLIANCE</div>
          <h1>Privacy Policy &amp; Disclosures</h1>
          <p className="lede">
            How SkidSpecs handles browser storage, outbound retailer links, and
            affiliate tracking.
          </p>
        </div>
        <div className="detail-badge">EFFECTIVE DECEMBER 2026</div>
      </div>

      <section className="panel">
        <div className="panel-head">
          <h2>Affiliate disclosure</h2>
          <span>amazon · ebay · partners</span>
        </div>
        <p>
          <strong>As an Amazon Associate I earn from qualifying purchases.</strong>{" "}
          SkidSpecs also participates in the eBay Partner Network and other
          direct equipment-parts affiliate programs. When you click an outbound
          retailer link (such as Search Amazon or Search eBay) and make a
          qualifying purchase, SkidSpecs may earn a commission at no extra cost
          to you.
        </p>
        <p>
          Retailer pricing, stock, shipping, and fitment guarantees are
          controlled by the merchant and manufacturer. Always verify your exact
          machine PIN/serial number, engine tag, and removed part before
          ordering.
        </p>
      </section>

      <section className="panel">
        <div className="panel-head">
          <h2>Cookies &amp; third-party tracking</h2>
          <span>outbound links</span>
        </div>
        <p>
          SkidSpecs does not require user accounts and does not sell personal
          information. However, when you click an affiliate link to a third-party
          retailer (such as Amazon or eBay), that retailer may place cookies or
          use similar tracking technologies in accordance with their own privacy
          policy to attribute qualifying purchases.
        </p>
      </section>

      <section className="panel">
        <div className="panel-head">
          <h2>Local browser storage</h2>
          <span>stays on your device</span>
        </div>
        <p>
          Features like <strong>Recent Lookups</strong> (
          <code className="mono">skidspecs_recent_v1</code>) and{" "}
          <strong>Fleet Garage</strong> (
          <code className="mono">skidspecs_fleet_v1</code>) save data solely in
          your browser&apos;s <code className="mono">localStorage</code>. This
          information is never uploaded to SkidSpecs servers and can be cleared
          at any time from your browser settings or the in-page Clear button.
        </p>
      </section>

      <section className="panel">
        <div className="panel-head">
          <h2>Contact</h2>
          <span>questions or corrections</span>
        </div>
        <p>
          For privacy questions, affiliate inquiries, or catalog fitment
          corrections, email{" "}
          <a className="text-link" href="mailto:parts@skidspecs.com">
            parts@skidspecs.com
          </a>
          .
        </p>
      </section>
    </main>
  );
}
