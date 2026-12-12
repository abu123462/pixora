import { ImageResponse } from "next/og";

export const alt = "Pixora — Design and engineering studio in Lisbon";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  const cells = Array.from({ length: 22 * 12 }, (_, i) => i);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: "#07060d",
          color: "#ece9f7",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: 0,
            top: 0,
            width: 640,
            height: 630,
            display: "flex",
            flexWrap: "wrap",
            gap: 6,
            padding: 20,
          }}
        >
          {cells.map((i) => {
            const col = i % 22;
            const row = Math.floor(i / 22);
            const d = Math.hypot(col - 14, row - 5) / 14;
            const a = Math.max(0.04, (1 - d) * (0.4 + ((i * 7919) % 100) / 160));
            const mix = col / 22;
            const r = Math.round(139 + (46 - 139) * mix);
            const g = Math.round(108 + (139 - 108) * mix);
            return (
              <div
                key={i}
                style={{ width: 22, height: 22, borderRadius: 3, background: `rgba(${r},${g},255,${a.toFixed(2)})` }}
              />
            );
          })}
        </div>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, width: "100%" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 40, fontWeight: 700 }}>
            <div style={{ width: 28, height: 28, borderRadius: 5, background: "#8b6cff" }} />
            pixora
          </div>
          <div style={{ display: "flex", flexDirection: "column", maxWidth: 760 }}>
            <div style={{ fontSize: 84, fontWeight: 700, lineHeight: 0.95, letterSpacing: -3 }}>
              Brands and products, resolved to the last pixel.
            </div>
            <div style={{ fontSize: 28, color: "#a19cba", marginTop: 28 }}>
              Design and engineering studio in Lisbon
            </div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
