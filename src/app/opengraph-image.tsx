import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = profile.seoTitle;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: "#0B0D10", color: "#E8EDF2" }}>
        <div style={{ display: "flex", fontSize: 26, letterSpacing: 6, color: "#76A9FA" }}>AI/ML ENGINEER</div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 66, lineHeight: 1.15 }}>
          <span>{profile.headline[0]}</span>
          <span style={{ color: "#929BA7" }}>{profile.headline[1]}</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px solid #252B33", paddingTop: 28, fontSize: 28 }}>
          <span>{profile.name}</span>
          <span style={{ color: "#929BA7" }}>{profile.location}</span>
        </div>
      </div>
    ),
    size,
  );
}
