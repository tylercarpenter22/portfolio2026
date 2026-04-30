import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          background: "#ffffff",
          padding: "80px",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 18,
            color: "#1e3a8a",
            fontWeight: 700,
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            marginBottom: 24,
          }}
        >
          Cyber &amp; Software Engineer
        </div>
        <div
          style={{
            fontSize: 80,
            color: "#1a1f2e",
            fontWeight: 700,
            lineHeight: 1.05,
            marginBottom: 28,
          }}
        >
          Tyler Carpenter
        </div>
        <div
          style={{
            fontSize: 26,
            color: "#5a5f6b",
            maxWidth: 780,
            lineHeight: 1.5,
          }}
        >
          Building secure systems and full-stack software. Active Secret Security Clearance.
        </div>
        <div
          style={{
            position: "absolute",
            bottom: 64,
            left: 80,
            right: 80,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "2px solid #1e3a8a",
            paddingTop: 20,
          }}
        >
          <span style={{ fontSize: 18, color: "#1e3a8a", fontWeight: 600 }}>
            github.com/tylercarpenter22
          </span>
          <div
            style={{
              background: "#1e3a8a",
              color: "#ffffff",
              padding: "6px 14px",
              borderRadius: 6,
              fontSize: 14,
              fontWeight: 600,
            }}
          >
            Active Secret Clearance
          </div>
        </div>
      </div>
    ),
    size
  );
}
