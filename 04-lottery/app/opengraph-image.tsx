import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Lotbook — lottery and betting reference, not live pending legal approval.";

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
          background: "#F8FAFC",
          color: "#0F172A",
          padding: "72px",
        }}
      >
        <div style={{ fontSize: 28, letterSpacing: 4, textTransform: "uppercase", color: "#1E3A8A" }}>
          Lotbook
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ fontSize: 64, lineHeight: 1.05, fontWeight: 700, maxWidth: 980 }}>
            Lottery and betting. Not live.
          </div>
          <div style={{ fontSize: 28, maxWidth: 860, color: "#475569" }}>
            Still finding legal approvals. No tickets and no wagers.
          </div>
        </div>
      </div>
    ),
    size,
  );
}
