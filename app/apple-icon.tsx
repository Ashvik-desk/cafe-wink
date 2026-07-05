import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "radial-gradient(120% 120% at 50% 20%, #0d5744 0%, #072b21 100%)",
      }}
    >
      <div
        style={{
          fontSize: 110,
          fontStyle: "italic",
          fontFamily: "Georgia, serif",
          color: "#d8bd86",
          marginTop: -10,
        }}
      >
        W
      </div>
    </div>,
    size
  );
}
