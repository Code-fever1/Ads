import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Toolfolio: free online calculators and tools";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#062a33",
          color: "#ffffff",
          padding: "72px",
        }}
      >
        <div style={{ fontSize: 34, letterSpacing: 6, textTransform: "uppercase", color: "#efb262" }}>
          Toolfolio
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 76, lineHeight: 1.08, fontWeight: 700, maxWidth: 940 }}>
            Free online calculators and tools
          </div>
          <div style={{ fontSize: 32, color: "#cfe3e8", maxWidth: 940 }}>
            Pay, tax, loans, currency and file tools. No sign-up.
          </div>
        </div>
      </div>
    ),
    size,
  );
}
