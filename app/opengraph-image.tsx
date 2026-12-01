import { ImageResponse } from "next/og";

export const alt = "Alor Carita — KKN-PPM UGM 2026 · Kabola, Alor, NTT";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #0A3D62 0%, #126666 100%)",
          color: "#FFFAF6",
        }}
      >
        <div style={{ fontSize: 128, fontWeight: 700, letterSpacing: -2 }}>Alor Carita</div>
        <div style={{ width: 120, height: 6, background: "#2BB5B5", margin: "32px 0" }} />
        <div style={{ fontSize: 44 }}>KKN-PPM UGM 2026 · Kabola, Alor, NTT</div>
      </div>
    ),
    size,
  );
}
