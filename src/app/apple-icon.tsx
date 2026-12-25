import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";
export default function AppleIcon() {
  return new ImageResponse(<div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#141618", color: "#D97706", fontFamily: "Arial", borderRadius: 34 }}><svg width="112" height="112" viewBox="0 0 64 64"><path d="M32 2 58 17v30L32 62 6 47V17Z" fill="#F4F3EE"/><path d="M23 15h18v7l-3 4v17l-3 7h-6l-3-7V26l-3-4Z" fill="#D97706" stroke="#141618" strokeWidth="2"/><path d="M26 29h12m-11 5h10m-9 5h8" stroke="#141618" strokeWidth="2"/></svg></div>, size);
}
