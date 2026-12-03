import { ImageResponse } from "next/og";

export const alt = "Imelda BATAMOUSSI — Scénariste · Autrice";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: 80,
          background: "linear-gradient(180deg, #151515 0%, #0B0B0B 100%)",
          color: "#F1EDE5",
        }}
      >
        <div style={{ width: 80, height: 3, background: "#762D36", marginBottom: 32, display: "flex" }} />
        <div style={{ fontSize: 84, letterSpacing: 8, display: "flex" }}>IMELDA BATAMOUSSI</div>
        <div style={{ fontSize: 28, letterSpacing: 8, color: "#929292", marginTop: 20, display: "flex" }}>
          SCÉNARISTE · AUTRICE
        </div>
      </div>
    ),
    size
  );
}
