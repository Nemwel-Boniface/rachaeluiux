import { ImageResponse } from "next/og";
import { LEDE } from "@/data/eventsi";

export const alt = "Eventsi design story by Rachael Ngotho";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";

// Share card for the Eventsi case study, in the case study's own palette.
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          backgroundColor: "#181d19",
          backgroundImage: "radial-gradient(circle at 80% 0%, #2f4a38, rgba(47,74,56,0) 60%)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 14, height: 14, borderRadius: 7, background: "#d4f77d" }} />
          <div style={{ color: "#f8faf6", fontSize: 28, letterSpacing: 2 }}>RACHAEL NGOTHO · CASE STUDY</div>
        </div>
        <div
          style={{
            color: "#d4f77d",
            fontSize: 200,
            fontWeight: 800,
            lineHeight: 0.9,
            letterSpacing: -10,
          }}
        >
          Eventsi
        </div>
        <div style={{ color: "#f8faf6", fontSize: 36, lineHeight: 1.4, maxWidth: 900 }}>{LEDE}</div>
      </div>
    ),
    size
  );
}
