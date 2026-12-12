import { ImageResponse } from "next/og";
export const alt = "ESM Helpline Polur";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#183D2B", color: "#F7F8F2", borderBottom: "16px solid #D5B66A" }}>
        <div style={{ fontSize: 72, fontWeight: 700 }}>ESM Helpline Polur</div>
        <div style={{ fontSize: 36, marginTop: 24, color: "#F8F8F4" }}>Supporting Army, Navy, Air Force &amp; CAPF Veterans.</div>
      </div>
    ),
    size,
  );
}
