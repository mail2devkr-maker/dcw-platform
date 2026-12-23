import { ImageResponse } from "next/og";

export const alt = "DCW designs and builds digital products, start to finish.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const worlds = [
  { name: "FastQue", bg: "#5d1049", ink: "#fff" },
  { name: "IRISH", bg: "#07362e", ink: "#fff" },
  { name: "LAM360", bg: "#1740b8", ink: "#fff" },
  { name: "ASHENGRID", bg: "#93300f", ink: "#fff" },
  { name: "Swarnanjali", bg: "#f1dfb6", ink: "#3d0a17" },
];

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#ffb423", color: "#1b1022" }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "56px 64px 48px" }}>
          <span style={{ fontSize: 56, fontWeight: 700, letterSpacing: "-0.04em" }}>DCW</span>
          <span style={{ fontSize: 80, fontWeight: 700, letterSpacing: "-0.045em", lineHeight: 1.04 }}>
            We design and build digital products, start to finish.
          </span>
        </div>
        <div style={{ display: "flex", height: 150 }}>
          {worlds.map((world) => (
            <div key={world.name} style={{ flex: 1, display: "flex", alignItems: "flex-end", padding: 24, fontSize: 30, fontWeight: 700, background: world.bg, color: world.ink }}>
              {world.name}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
