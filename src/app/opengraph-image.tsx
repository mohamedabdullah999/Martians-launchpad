import { ImageResponse } from "next/og";
import { martians } from "@/config/brand";

export const alt = `${martians.name}: tech solutions and the talent behind them`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        background: "#0b0d12",
        color: "#ffffff",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 16,
          fontSize: 36,
          fontWeight: 700,
        }}
      >
        <div
          style={{
            display: "flex",
            width: 52,
            height: 52,
            borderRadius: 26,
            background: "#2a2fbf",
          }}
        />
        {martians.name}
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: 104,
          fontWeight: 800,
          lineHeight: 1.02,
          letterSpacing: -4,
        }}
      >
        <span>We build technology,</span>
        <span style={{ color: "#ff5a1f" }}>and the talent behind it</span>
      </div>
      <div style={{ display: "flex", fontSize: 30, color: "#a7aebd" }}>
        Services · Solutions · Partners · Media
      </div>
    </div>,
    size,
  );
}
