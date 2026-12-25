import { ImageResponse } from "next/og";

export const alt = "Rachael Ngotho — UI/UX & Product Designer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";

// Share card for links on LinkedIn, X and WhatsApp, built from the site palette.
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          padding: 40,
          background: "#EDEAE4",
        }}
      >
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: 64,
            borderRadius: 28,
            background: "#1e1e1c",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ width: 14, height: 14, borderRadius: 7, background: "#C4714A" }} />
            <div style={{ color: "#a8a8a8", fontSize: 28, letterSpacing: 2 }}>RACHAEL NGOTHO</div>
          </div>
          <div style={{ color: "white", fontSize: 64, fontWeight: 600, lineHeight: 1.1, maxWidth: 900 }}>
            Designing thoughtful digital experiences that solve real problems.
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <div style={{ width: 4, height: 36, borderRadius: 2, background: "#C4714A" }} />
            <div style={{ color: "#e8c4ad", fontSize: 30 }}>UI/UX & Product Designer</div>
          </div>
        </div>
      </div>
    ),
    size
  );
}
