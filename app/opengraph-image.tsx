import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";
import { siteUrl } from "@/lib/seo";

export const alt = `${profile.name} — ${profile.role}`;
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
          justifyContent: "center",
          padding: "0 96px",
          background: "#ffffff",
          borderBottom: "28px solid #0b6b45",
          color: "#101613",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, color: "#0b6b45" }}>
          {profile.availability}
        </div>
        <div style={{ display: "flex", fontSize: 72, fontWeight: 700, marginTop: 24 }}>
          {profile.name}
        </div>
        <div style={{ display: "flex", fontSize: 36, color: "#4a5650", marginTop: 16 }}>
          {profile.role} — {profile.location}
        </div>
        <div style={{ display: "flex", fontSize: 24, color: "#0b6b45", marginTop: 40 }}>
          {siteUrl.replace("https://", "")}
        </div>
      </div>
    ),
    size,
  );
}