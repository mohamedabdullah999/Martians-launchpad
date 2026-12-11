import { ImageResponse } from "next/og";
import { launchpad as brand } from "@/config/brand";

export const alt = `${brand.name}: ${brand.slogan}`;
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
          fontSize: 32,
          fontWeight: 700,
        }}
      >
        <div
          style={{
            display: "flex",
            width: 48,
            height: 48,
            borderRadius: 14,
            background: "#2a2fbf",
          }}
        />
        {brand.name}
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: 120,
          fontWeight: 800,
          lineHeight: 1,
          letterSpacing: -4,
        }}
      >
        <span>From Learn</span>
        <span style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <span
            style={{
              display: "flex",
              width: 140,
              height: 10,
              borderRadius: 10,
              background: "linear-gradient(90deg, #2a2fbf, #ff5a1f)",
            }}
          />
          to <span style={{ color: "#ff5a1f" }}>Earn</span>
        </span>
      </div>
      <div style={{ display: "flex", fontSize: 30, color: "#a7aebd" }}>
        Learn practical skills · Get job-ready · Intern on real projects
      </div>
    </div>,
    size,
  );
}
