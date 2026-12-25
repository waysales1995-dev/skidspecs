import type { Metadata, Viewport } from "next";
import Link from "next/link";
import "./globals.css";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "SkidSpecs — Compact Equipment Parts & Service Reference",
    template: "%s | SkidSpecs"
  },
  description:
    "Machine-side reference for compact equipment filters, service specs, parts cross-references, and ISO 16028 flat-face coupler identification.",
  applicationName: SITE_NAME,
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: "SkidSpecs — Compact Equipment Parts & Service Reference",
    description:
      "Find the right reference. Verify the machine serial. Order with confidence."
  },
  robots: { index: true, follow: true }
};

export const viewport: Viewport = {
  themeColor: "#F4F3EE",
  width: "device-width",
  initialScale: 1
};

function BrandMark() {
  return (
    <svg
      className="brand-mark"
      viewBox="0 0 40 40"
      role="img"
      aria-label="SkidSpecs hex filter mark"
    >
      <path d="M20 2L35.6 11v18L20 38 4.4 29V11Z" fill="#141618" />
      <path
        d="M14 9h12v4l-1.5 2v12L22 32h-4l-2.5-5V15L14 13Z"
        fill="#D97706"
        stroke="#F4F3EE"
        strokeWidth="1"
      />
      <path d="M16 16h8M17 19h6" stroke="#141618" strokeWidth="1.2" />
    </svg>
  );
}

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <div className="header-inner">
            <Link href="/" className="brand-lockup" aria-label="SkidSpecs home">
              <BrandMark />
              <span>
                <span className="brand-word">
                  SKID<b>SPECS</b>
                </span>
                <span className="brand-tag">Parts · Filters · Service</span>
              </span>
            </Link>
            <nav className="main-nav" aria-label="Main navigation">
              <Link href="/machines">MACHINES</Link>
              <Link href="/filters">FILTERS</Link>
              <Link href="/engines">ENGINES</Link>
              <Link href="/couplers">COUPLERS</Link>
              <Link href="/garage">FLEET GARAGE</Link>
            </nav>
            <div className="header-status">
              <span className="status-dot" />
              REFERENCE COUNTER
            </div>
          </div>
        </header>
        {children}
        <footer className="footer">
          <div className="footer-inner">
            <div>
              <div className="footer-brand">SKIDSPECS / FIELD REFERENCE</div>
              <p>
                Independent compact-equipment lookup. Use serial/PIN-specific
                OEM information to confirm every fitment before ordering. Values
                not tied to a reliable source remain unverified.
              </p>
            </div>
            <nav className="footer-links" aria-label="Footer">
              <Link href="/machines">Machines</Link>
              <Link href="/filters">Filters</Link>
              <Link href="/couplers">Couplers</Link>
              <Link href="/sources">Sources &amp; limitations</Link>
              <Link href="/privacy">Privacy &amp; disclosure</Link>
            </nav>
            <div className="footer-note">
              AS AN AMAZON ASSOCIATE I EARN FROM QUALIFYING PURCHASES. · CHECK
              YOUR SERIAL. MATCH THE PART. CONFIRM BEFORE CART.
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
