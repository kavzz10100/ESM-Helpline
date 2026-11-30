import { ImageResponse } from "next/og";
export const alt = "ESM Helpline";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#2B3A1C", color: "#F8F8F4", borderBottom: "16px solid #C28E26" }}>
        <div style={{ fontSize: 80, fontWeight: 700 }}>ESM Helpline</div>
        <div style={{ fontSize: 38, marginTop: 24, color: "#F8F8F4" }}>Your Welfare, Our Mission.</div>
      </div>
    ),
    size,
  );
}
