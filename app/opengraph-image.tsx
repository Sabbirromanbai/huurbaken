import { ImageResponse } from "next/og";

export const alt = "Huurbaken — Wij kopen uw huurwoning direct";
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
          padding: "80px",
          background: "#0B2545",
          color: "#F7F5F0",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            fontSize: 30,
            letterSpacing: "6px",
            color: "#F2A33C",
            textTransform: "uppercase",
          }}
        >
          <div
            style={{
              width: 18,
              height: 18,
              borderRadius: "50%",
              background: "#F2A33C",
            }}
          />
          Huurbaken
        </div>
        <div
          style={{
            marginTop: 36,
            fontSize: 64,
            lineHeight: 1.12,
            maxWidth: 900,
          }}
        >
          Wij kopen uw huurwoning direct — zonder makelaar, zonder gedoe.
        </div>
        <div style={{ marginTop: 32, fontSize: 28, color: "#F7F5F0", opacity: 0.75 }}>
          Binnen 48 uur een vrijblijvend bod · Huurders mogen blijven
        </div>
      </div>
    ),
    { ...size },
  );
}
